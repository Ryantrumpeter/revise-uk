export function initPurchases() {}

export async function purchaseSubscription(_plan: "monthly" | "yearly"): Promise<boolean> {
  return false;
}

export async function purchaseBank(_topicId: string, _bankIndex: number): Promise<boolean> {
  return false;
}

export async function restorePurchases(): Promise<{ restored: boolean; isPremium: boolean; unlockedBanks: string[] }> {
  return { restored: false, isPremium: false, unlockedBanks: [] };
}

export async function checkPremiumStatus(): Promise<{ isPremium: boolean; unlockedBanks: string[] }> {
  return { isPremium: false, unlockedBanks: [] };
}

export function getBankProductId(topicId: string, bankIndex: number): string {
  const idMap: Record<string, string> = {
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
  const base = idMap[topicId] || `reviseuk_${topicId.replace(/-/g, "_")}`;
  return `${base}_bank${bankIndex + 1}`;
}
