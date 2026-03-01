import mobileAds, {
  InterstitialAd as InterstitialAdClass,
  TestIds as AdTestIds,
  AdEventType as AdEventTypeEnum,
} from "react-native-google-mobile-ads";

const INTERSTITIAL_AD_UNIT_ID = "ca-app-pub-1393056558406900/1526690578";

const InterstitialAd = InterstitialAdClass;
const TestIds = AdTestIds;
const AdEventType = AdEventTypeEnum;

let interstitial: any = null;
let isLoaded = false;

function createAd() {
  if (!InterstitialAd) return;
  const unitId = __DEV__ ? TestIds.INTERSTITIAL : INTERSTITIAL_AD_UNIT_ID;
  interstitial = InterstitialAd.createForAdRequest(unitId, {
    requestNonPersonalizedAdsOnly: true,
  });

  interstitial.addAdEventListener(AdEventType.LOADED, () => {
    isLoaded = true;
  });

  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    isLoaded = false;
    createAd();
  });

  interstitial.addAdEventListener(AdEventType.ERROR, () => {
    isLoaded = false;
    setTimeout(() => createAd(), 30000);
  });

  interstitial.load();
}

export function initInterstitialAd() {
  try {
    mobileAds().initialize();
  } catch {}
  createAd();
}

export function showInterstitialAd(): boolean {
  if (!interstitial || !isLoaded) return false;
  interstitial.show();
  return true;
}
