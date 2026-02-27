import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  useColorScheme,
  Platform,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { apiRequest, getQueryFn } from "@/lib/query-client";
import { useQuery } from "@tanstack/react-query";

interface UserData {
  id: number;
  name: string;
  email: string;
}

export default function SuggestScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const { data: user } = useQuery<UserData>({
    queryKey: ["/api/auth/me"],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !suggestion.trim()) {
      Alert.alert("Missing Information", "Please fill in all fields before submitting.");
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSubmitting(true);
    try {
      await apiRequest("POST", "/api/suggestions", {
        name: name.trim(),
        email: email.trim(),
        suggestion: suggestion.trim(),
      });
      setSubmitted(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      Alert.alert("Error", "Failed to submit your suggestion. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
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
        <View style={[styles.successContent, { paddingTop: topPad + 20 }]}>
          <View style={styles.successCenter}>
            <View style={[styles.successIcon, { backgroundColor: "#2CB67D22" }]}>
              <Ionicons name="checkmark-circle" size={48} color="#2CB67D" />
            </View>
            <Text style={[styles.successTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
              Thank You!
            </Text>
            <Text style={[styles.successSub, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Your subject suggestion has been submitted successfully. We'll review it and may add it in a future update.
            </Text>
            <TouchableOpacity
              style={[styles.successBtn, { backgroundColor: "#D4A843" }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.back();
              }}
              activeOpacity={0.8}
            >
              <Text style={[styles.successBtnText, { fontFamily: "Outfit_600SemiBold" }]}>
                Back to Home
              </Text>
            </TouchableOpacity>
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
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + 12, paddingBottom: bottomPad + 80 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.back();
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
              Suggest a Subject
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Have a qualification you'd like us to add? Let us know and we'll look into it.
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                Full Name
              </Text>
              <View
                style={[
                  styles.inputWrap,
                  {
                    backgroundColor: isDark ? colors.card : "#FFFFFF",
                    borderColor: isDark ? colors.border : "#E0E8F0",
                  },
                ]}
              >
                <Ionicons name="person-outline" size={18} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text, fontFamily: "Outfit_400Regular" }]}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your full name"
                  placeholderTextColor={colors.textSecondary}
                  autoCapitalize="words"
                  testID="suggest-name"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                Email Address
              </Text>
              <View
                style={[
                  styles.inputWrap,
                  {
                    backgroundColor: isDark ? colors.card : "#FFFFFF",
                    borderColor: isDark ? colors.border : "#E0E8F0",
                  },
                ]}
              >
                <Ionicons name="mail-outline" size={18} color={colors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: colors.text, fontFamily: "Outfit_400Regular" }]}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="your@email.com"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  testID="suggest-email"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                Suggested Qualification
              </Text>
              <View
                style={[
                  styles.textAreaWrap,
                  {
                    backgroundColor: isDark ? colors.card : "#FFFFFF",
                    borderColor: isDark ? colors.border : "#E0E8F0",
                  },
                ]}
              >
                <TextInput
                  style={[styles.textArea, { color: colors.text, fontFamily: "Outfit_400Regular" }]}
                  value={suggestion}
                  onChangeText={setSuggestion}
                  placeholder="e.g. Level 2 Food Safety in Catering"
                  placeholderTextColor={colors.textSecondary}
                  multiline
                  numberOfLines={5}
                  textAlignVertical="top"
                  testID="suggest-text"
                />
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.submitBtn,
              {
                backgroundColor: "#D4A843",
                opacity: submitting ? 0.6 : 1,
              },
            ]}
            onPress={handleSubmit}
            activeOpacity={0.8}
            disabled={submitting}
            testID="suggest-submit"
          >
            <Ionicons name="send" size={18} color="#FFFFFF" />
            <Text style={[styles.submitBtnText, { fontFamily: "Outfit_600SemiBold" }]}>
              {submitting ? "Submitting..." : "Submit Suggestion"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <View
        style={[
          styles.adWrapper,
          {
            paddingBottom: bottomPad + 8,
            backgroundColor: isDark ? `${colors.background}F8` : `${colors.background}F8`,
            borderTopColor: isDark ? colors.border : "#E8EDF5",
          },
        ]}
      >
        <View
          style={[
            styles.adBanner,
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  header: { marginBottom: 28 },
  title: { fontSize: 28, letterSpacing: -0.5, marginBottom: 8 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  form: { gap: 20, marginBottom: 28 },
  field: { gap: 8 },
  label: { fontSize: 13, textTransform: "uppercase", letterSpacing: 0.8 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
  },
  input: { flex: 1, fontSize: 15, height: "100%" },
  textAreaWrap: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    minHeight: 140,
  },
  textArea: {
    fontSize: 15,
    lineHeight: 22,
    flex: 1,
  },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: 52,
    borderRadius: 14,
  },
  submitBtnText: { fontSize: 16, color: "#FFFFFF" },
  successContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  successCenter: { alignItems: "center", gap: 16 },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  successTitle: { fontSize: 28, letterSpacing: -0.5 },
  successSub: { fontSize: 15, lineHeight: 22, textAlign: "center" },
  successBtn: {
    paddingHorizontal: 32,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  successBtnText: { fontSize: 15, color: "#FFFFFF" },
  adWrapper: {
    paddingHorizontal: 20,
    paddingTop: 8,
    borderTopWidth: 1,
  },
  adBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
  },
  adText: { fontSize: 13 },
});
