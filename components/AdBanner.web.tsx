import React from "react";
import { View, Text, StyleSheet, useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";

interface AdBannerProps {
  noPadBottom?: boolean;
}

export default function AdBanner({ noPadBottom }: AdBannerProps) {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const bottomPad = noPadBottom ? 8 : Math.max(insets.bottom, 34);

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
      <View
        style={[
          styles.placeholderBanner,
          {
            backgroundColor: isDark ? colors.card : "#F0F4FA",
            borderColor: isDark ? colors.border : "#E0E8F0",
          },
        ]}
      >
        <Ionicons name="megaphone-outline" size={16} color={colors.textSecondary} />
        <Text style={[styles.adText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
          Advertisement
        </Text>
      </View>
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
  placeholderBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 60,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    width: "100%",
  },
  adText: { fontSize: 13 },
});
