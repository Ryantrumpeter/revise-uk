import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { apiRequest } from "@/lib/query-client";
import { useAuth } from "@/context/AuthContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import {
  requestNotificationPermission,
  scheduleReminders,
} from "@/lib/notifications";

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];
  const { refreshUser } = useAuth();
  const { setDyslexicFont } = useAccessibility();

  const [step, setStep] = useState<"accessibility" | "notifications">("accessibility");
  const [isLoading, setIsLoading] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleAccessibilityChoice = async (isDyslexic: boolean) => {
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      await apiRequest("POST", "/api/accessibility/dyslexic", { isDyslexic });
      if (isDyslexic) {
        setDyslexicFont(true);
      }
      await refreshUser();
      setStep("notifications");
    } catch {
      setStep("notifications");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnableNotifications = async () => {
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const granted = await requestNotificationPermission();
      if (granted) {
        await scheduleReminders();
        router.replace("/");
      } else {
        Alert.alert(
          "Notifications Blocked",
          "You can enable notifications later in your device settings or in your profile.",
          [{ text: "OK", onPress: () => router.replace("/") }]
        );
      }
    } catch {
      router.replace("/");
    }
    setIsLoading(false);
  };

  const handleSkipNotifications = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace("/");
  };

  if (step === "notifications") {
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

        <View
          style={[
            styles.content,
            { paddingTop: topPad + 40, paddingBottom: bottomPad + 24 },
          ]}
        >
          <View style={styles.topSection}>
            <View style={[styles.iconCircle, { backgroundColor: isDark ? "#1E3A5F" : "#EBF2FF" }]}>
              <Ionicons name="notifications" size={40} color="#D4A843" />
            </View>

            <Text style={[styles.title, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
              Stay Motivated
            </Text>

            <Text style={[styles.description, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Get daily motivational reminders to keep your revision on track and smash your exams.
            </Text>

            <View style={styles.featureList}>
              <View style={styles.featureRow}>
                <View style={[styles.featureDot, { backgroundColor: "#D4A843" }]} />
                <Text style={[styles.featureText, { color: colors.text, fontFamily: "Outfit_400Regular" }]}>
                  Morning motivation at 8am
                </Text>
              </View>
              <View style={styles.featureRow}>
                <View style={[styles.featureDot, { backgroundColor: "#D4A843" }]} />
                <Text style={[styles.featureText, { color: colors.text, fontFamily: "Outfit_400Regular" }]}>
                  Evening reminder at 6pm
                </Text>
              </View>
              <View style={styles.featureRow}>
                <View style={[styles.featureDot, { backgroundColor: "#D4A843" }]} />
                <Text style={[styles.featureText, { color: colors.text, fontFamily: "Outfit_400Regular" }]}>
                  Inspirational messages to keep you going
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.buttonSection}>
            <TouchableOpacity
              onPress={handleEnableNotifications}
              activeOpacity={0.9}
              style={styles.yesBtn}
              disabled={isLoading}
            >
              <LinearGradient
                colors={["#D4A843", "#B8922F"]}
                style={styles.btnGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <>
                    <Ionicons name="notifications" size={20} color="#FFF" />
                    <Text style={[styles.btnText, { fontFamily: "Outfit_700Bold" }]}>
                      Enable Reminders
                    </Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSkipNotifications}
              activeOpacity={0.7}
              style={[styles.noBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA", borderColor: isDark ? colors.border : "#E0E8F0" }]}
              disabled={isLoading}
            >
              <Text style={[styles.noBtnText, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                Maybe later
              </Text>
            </TouchableOpacity>

            <Text style={[styles.note, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              You can change this anytime in your profile settings.
            </Text>
          </View>
        </View>
      </View>
    );
  }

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

      <View
        style={[
          styles.content,
          { paddingTop: topPad + 40, paddingBottom: bottomPad + 24 },
        ]}
      >
        <View style={styles.topSection}>
          <View style={[styles.iconCircle, { backgroundColor: isDark ? "#1E3A5F" : "#EBF2FF" }]}>
            <Ionicons name="accessibility" size={40} color={colors.accent} />
          </View>

          <Text style={[styles.title, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
            Accessibility
          </Text>

          <Text style={[styles.description, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
            We want to make sure everyone has the best revision experience. Do you have dyslexia or find standard fonts difficult to read?
          </Text>

          <View style={styles.featureList}>
            <View style={styles.featureRow}>
              <View style={[styles.featureDot, { backgroundColor: "#2CB67D" }]} />
              <Text style={[styles.featureText, { color: colors.text, fontFamily: "Outfit_400Regular" }]}>
                OpenDyslexic font for easier reading
              </Text>
            </View>
            <View style={styles.featureRow}>
              <View style={[styles.featureDot, { backgroundColor: "#2CB67D" }]} />
              <Text style={[styles.featureText, { color: colors.text, fontFamily: "Outfit_400Regular" }]}>
                Larger text size throughout the app
              </Text>
            </View>
            <View style={styles.featureRow}>
              <View style={[styles.featureDot, { backgroundColor: "#2CB67D" }]} />
              <Text style={[styles.featureText, { color: colors.text, fontFamily: "Outfit_400Regular" }]}>
                Audio support for all exam questions
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonSection}>
          <TouchableOpacity
            onPress={() => handleAccessibilityChoice(true)}
            activeOpacity={0.9}
            style={styles.yesBtn}
            disabled={isLoading}
          >
            <LinearGradient
              colors={["#2CB67D", "#22926A"]}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <>
                  <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                  <Text style={[styles.btnText, { fontFamily: "Outfit_700Bold" }]}>
                    Yes, enable dyslexia support
                  </Text>
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAccessibilityChoice(false)}
            activeOpacity={0.7}
            style={[styles.noBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA", borderColor: isDark ? colors.border : "#E0E8F0" }]}
            disabled={isLoading}
          >
            <Text style={[styles.noBtnText, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
              No thanks, continue
            </Text>
          </TouchableOpacity>

          <Text style={[styles.note, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
            You can change this anytime in your profile settings.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "space-between",
  },
  topSection: {
    alignItems: "center",
    gap: 16,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    letterSpacing: -0.5,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    maxWidth: 320,
  },
  featureList: {
    marginTop: 12,
    gap: 12,
    alignSelf: "stretch",
    paddingHorizontal: 8,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  featureDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  featureText: {
    fontSize: 15,
    flex: 1,
  },
  buttonSection: {
    gap: 12,
    alignItems: "center",
  },
  yesBtn: {
    width: "100%",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  btnGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 8,
  },
  btnText: {
    color: "#FFF",
    fontSize: 16,
  },
  noBtn: {
    width: "100%",
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 18,
    alignItems: "center",
  },
  noBtnText: {
    fontSize: 16,
  },
  note: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 4,
  },
});
