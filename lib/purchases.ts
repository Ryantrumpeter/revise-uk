import Purchases, { LOG_LEVEL, PurchasesPackage } from "react-native-purchases";
import { Alert } from "react-native";

const API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_API_KEY || "";

const TOPIC_TO_PRODUCT: Record<string, string> = {
  "hscon": "reviseuk_hscon",
  "operatives": "reviseuk_operatives",
  "efaw": "reviseuk_efaw",
  "epfa": "reviseuk_epfa",
  "faw": "reviseuk_faw",
  "pfa": "reviseuk_pfa",
  "manual-handling": "reviseuk_manual_handling",
  "coshh": "reviseuk_coshh",
  "risk-assessment": "reviseuk_risk_assessment",
  "retrofit": "reviseuk_retrofit",
  "pool-lifeguard": "reviseuk_pool_lifeguard",
};

export function getBankProductId(topicId: string, bankIndex: number): string {
  const base = TOPIC_TO_PRODUCT[topicId] || `reviseuk_${topicId.replace(/-/g, "_")}`;
  return `${base}_bank${bankIndex + 1}`;
}

export function initPurchases() {
  if (!API_KEY) return;
  try {
    Purchases.configure({ apiKey: API_KEY });
    if (__DEV__) {
      Purchases.setLogLevel(LOG_LEVEL.DEBUG);
    }
  } catch {}
}

export async function purchaseSubscription(plan: "monthly" | "yearly"): Promise<boolean> {
  try {
    const offerings = await Purchases.getOfferings();
    const current = offerings.current;
    if (!current) {
      Alert.alert("Error", "No offerings available. Please try again later.");
      return false;
    }

    let pkg: PurchasesPackage | null = null;
    if (plan === "monthly") {
      pkg = current.monthly || null;
    } else {
      pkg = current.annual || null;
    }

    if (!pkg) {
      Alert.alert("Error", "This plan is not currently available.");
      return false;
    }

    const { customerInfo } = await Purchases.purchasePackage(pkg);
    const isPremium = customerInfo.entitlements.active["premium"] !== undefined;
    return isPremium;
  } catch (e: any) {
    if (!e.userCancelled) {
      Alert.alert("Purchase Failed", e.message || "Something went wrong. Please try again.");
    }
    return false;
  }
}

export async function purchaseBank(topicId: string, bankIndex: number): Promise<boolean> {
  try {
    const productId = getBankProductId(topicId, bankIndex);
    const { customerInfo } = await Purchases.purchaseStoreProduct({
      identifier: productId,
    } as any);
    return customerInfo.nonSubscriptionTransactions.some(
      (t) => t.productIdentifier === productId
    );
  } catch (e: any) {
    if (!e.userCancelled) {
      try {
        const productId = getBankProductId(topicId, bankIndex);
        const products = await Purchases.getProducts([productId]);
        if (products.length > 0) {
          const { customerInfo } = await Purchases.purchaseStoreProduct(products[0]);
          return customerInfo.nonSubscriptionTransactions.some(
            (t) => t.productIdentifier === productId
          );
        }
        Alert.alert("Error", "This product is not available. Please try again later.");
      } catch (e2: any) {
        if (!e2.userCancelled) {
          Alert.alert("Purchase Failed", e2.message || "Something went wrong. Please try again.");
        }
      }
    }
    return false;
  }
}

export async function restorePurchases(): Promise<{ restored: boolean; isPremium: boolean; unlockedBanks: string[] }> {
  try {
    const customerInfo = await Purchases.restorePurchases();
    const isPremium = customerInfo.entitlements.active["premium"] !== undefined;
    const unlockedBanks = customerInfo.nonSubscriptionTransactions
      .map((t) => t.productIdentifier)
      .filter((id) => id.startsWith("reviseuk_") && id.includes("_bank"));
    return {
      restored: isPremium || unlockedBanks.length > 0,
      isPremium,
      unlockedBanks,
    };
  } catch (e: any) {
    Alert.alert("Error", "Failed to restore purchases. Please try again.");
    return { restored: false, isPremium: false, unlockedBanks: [] };
  }
}

export async function checkPremiumStatus(): Promise<{ isPremium: boolean; unlockedBanks: string[] }> {
  try {
    const customerInfo = await Purchases.getCustomerInfo();
    const isPremium = customerInfo.entitlements.active["premium"] !== undefined;
    const unlockedBanks = customerInfo.nonSubscriptionTransactions
      .map((t) => t.productIdentifier)
      .filter((id) => id.startsWith("reviseuk_") && id.includes("_bank"));
    return { isPremium, unlockedBanks };
  } catch {
    return { isPremium: false, unlockedBanks: [] };
  }
}
