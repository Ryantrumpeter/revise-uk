import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  Platform,
  Dimensions,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  Easing,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

const { height } = Dimensions.get("window");

const FEATURES = [
  { icon: "flash-outline", label: "Practice questions by topic" },
  { icon: "bar-chart-outline", label: "Track your progress" },
  { icon: "trophy-outline", label: "Earn streaks & achievements" },
];

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];

  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.85);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);
  const featuresOpacity = useSharedValue(0);
  const btnsOpacity = useSharedValue(0);
  const btnsTranslateY = useSharedValue(24);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.quad) });
    logoScale.value = withSpring(1, { damping: 14, stiffness: 120 });
    textOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    textTranslateY.value = withDelay(300, withTiming(0, { duration: 500, easing: Easing.out(Easing.quad) }));
    featuresOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));
    btnsOpacity.value = withDelay(900, withTiming(1, { duration: 500 }));
    btnsTranslateY.value = withDelay(900, withTiming(0, { duration: 500, easing: Easing.out(Easing.quad) }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  const featuresStyle = useAnimatedStyle(() => ({
    opacity: featuresOpacity.value,
  }));

  const btnsStyle = useAnimatedStyle(() => ({
    opacity: btnsOpacity.value,
    transform: [{ translateY: btnsTranslateY.value }],
  }));

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {isDark && (
        <LinearGradient
          colors={["#132040", "#0A1628"]}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      )}

      <View style={[styles.content, { paddingTop: topPad + 40, paddingBottom: bottomPad + 24 }]}>
        <Animated.View style={[styles.logoSection, logoStyle]}>
          <View style={[styles.logoMark, { backgroundColor: colors.accent }]}>
            <Ionicons name="book" size={32} color="#FFFFFF" />
          </View>
        </Animated.View>

        <Animated.View style={[styles.textSection, textStyle]}>
          <Text style={[styles.title, { color: colors.text, fontFamily: "Outfit_800ExtraBold" }]}>
            Revise UK
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
            Exam Practice for your Chosen Career, Course or Qualification
          </Text>
        </Animated.View>

        <Animated.View style={[styles.featuresSection, featuresStyle]}>
          {FEATURES.map((f, i) => (
            <View
              key={i}
              style={[
                styles.featureRow,
                { backgroundColor: isDark ? colors.card : colors.card, borderColor: isDark ? colors.border : "#E8EDF5" },
              ]}
            >
              <View style={[styles.featureIcon, { backgroundColor: isDark ? `${colors.accent}22` : "#FEF5DC" }]}>
                <Ionicons name={f.icon as any} size={18} color={colors.accent} />
              </View>
              <Text style={[styles.featureLabel, { color: colors.text, fontFamily: "Outfit_500Medium" }]}>
                {f.label}
              </Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View style={[styles.btnsSection, btnsStyle]}>
          <TouchableOpacity
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.push("/(auth)/register");
            }}
            activeOpacity={0.9}
            style={styles.primaryBtn}
          >
            <LinearGradient
              colors={isDark ? [colors.accent, "#B8912C"] : ["#1A3A6B", "#2A5FA8"]}
              style={styles.primaryBtnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={[styles.primaryBtnText, { fontFamily: "Outfit_700Bold" }]}>
                Create Account
              </Text>
              <Ionicons name="arrow-forward" size={18} color="#FFF" />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push("/(auth)/login");
            }}
            activeOpacity={0.8}
            style={[styles.secondaryBtn, { borderColor: isDark ? colors.border : "#D0D8E8" }]}
          >
            <Text style={[styles.secondaryBtnText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
              I already have an account
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "space-between",
  },
  logoSection: {
    alignItems: "center",
    paddingTop: 20,
  },
  logoMark: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  textSection: {
    alignItems: "center",
  },
  title: {
    fontSize: 38,
    letterSpacing: -1,
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
  featuresSection: {
    gap: 10,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  featureLabel: {
    fontSize: 15,
  },
  btnsSection: {
    gap: 12,
  },
  primaryBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryBtnGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 18,
  },
  primaryBtnText: {
    color: "#FFF",
    fontSize: 16,
  },
  secondaryBtn: {
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryBtnText: {
    fontSize: 15,
  },
});
