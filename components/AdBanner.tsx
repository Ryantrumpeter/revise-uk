import React from "react";
import { View, StyleSheet, useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "@/constants/colors";
import { BannerAd, BannerAdSize, TestIds } from "react-native-google-mobile-ads";

const BANNER_AD_UNIT_ID = "ca-app-pub-1393056558406900/6332294691";

interface AdBannerProps {
  noPadBottom?: boolean;
}

export default function AdBanner({ noPadBottom }: AdBannerProps) {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const bottomPad = noPadBottom ? 8 : Math.max(insets.bottom, 8);

  return (
    <View
      style={[
        styles.adWrapper,
        {
          paddingBottom: bottomPad,
          backgroundColor: `${colors.background}F8`,
          borderTopColor: isDark ? colors.border : "#E8EDF5",
        },
      ]}
    >
      <BannerAd
        unitId={__DEV__ ? TestIds.ADAPTIVE_BANNER : BANNER_AD_UNIT_ID}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  adWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    alignItems: "center",
  },
});
