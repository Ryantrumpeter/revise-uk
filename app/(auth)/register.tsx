import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  useColorScheme,
  Platform,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { useAuth } from "@/context/AuthContext";

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError("");
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await register(name.trim(), email.trim(), password);
      router.replace("/onboarding");
    } catch (err: any) {
      const msg = err?.message || "Registration failed. Please try again.";
      setError(msg.replace(/^\d+:\s*/, ""));
    } finally {
      setIsLoading(false);
    }
  };

  const inputBg = isDark ? colors.card : "#F0F4FA";
  const borderColor = isDark ? colors.border : "#E0E8F0";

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
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: topPad + 16, paddingBottom: bottomPad + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={[styles.backBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA" }]}
            onPress={() => router.replace("/(auth)/welcome")}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.headerSection}>
            <View style={[styles.logoMark, { backgroundColor: colors.accent }]}>
              <Ionicons name="book" size={22} color="#FFF" />
            </View>
            <Text style={[styles.title, { color: colors.text, fontFamily: "Outfit_800ExtraBold" }]}>
              Create account
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Start your revision journey today
            </Text>
          </View>

          <View style={styles.form}>
            {error ? (
              <View style={[styles.errorBox, { backgroundColor: "#FEE2E2", borderColor: "#FCA5A5" }]}>
                <Ionicons name="alert-circle-outline" size={16} color="#DC2626" />
                <Text style={[styles.errorText, { fontFamily: "Outfit_500Medium" }]}>{error}</Text>
              </View>
            ) : null}

            <View>
              <Text style={[styles.label, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                Full Name
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: inputBg, borderColor, color: colors.text, fontFamily: "Outfit_400Regular" }]}
                placeholder="Your full name"
                placeholderTextColor={colors.textSecondary}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>

            <View>
              <Text style={[styles.label, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                Email
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: inputBg, borderColor, color: colors.text, fontFamily: "Outfit_400Regular" }]}
                placeholder="your@email.com"
                placeholderTextColor={colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                autoCorrect={false}
                returnKeyType="next"
              />
            </View>

            <View>
              <Text style={[styles.label, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                Password
              </Text>
              <View style={[styles.passwordRow, { backgroundColor: inputBg, borderColor }]}>
                <TextInput
                  style={[styles.passwordInput, { color: colors.text, fontFamily: "Outfit_400Regular" }]}
                  placeholder="Minimum 6 characters"
                  placeholderTextColor={colors.textSecondary}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  returnKeyType="done"
                  onSubmitEditing={handleRegister}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color={colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleRegister}
              activeOpacity={0.9}
              style={[styles.submitBtn, isLoading && { opacity: 0.7 }]}
              disabled={isLoading}
            >
              <LinearGradient
                colors={isDark ? [colors.accent, "#B8912C"] : ["#1A3A6B", "#2A5FA8"]}
                style={styles.submitGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={[styles.submitText, { fontFamily: "Outfit_700Bold" }]}>Create Account</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <Text style={[styles.terms, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              By creating an account you agree to our Terms of Service and Privacy Policy.
            </Text>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Already have an account?
            </Text>
            <TouchableOpacity onPress={() => router.replace("/(auth)/login")}>
              <Text style={[styles.footerLink, { color: colors.accent, fontFamily: "Outfit_600SemiBold" }]}>
                Sign in
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, flexGrow: 1 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  headerSection: {
    marginBottom: 32,
    gap: 8,
  },
  logoMark: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  title: { fontSize: 30, letterSpacing: -0.5 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  form: { gap: 20, marginBottom: 24 },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  errorText: { color: "#DC2626", fontSize: 14, flex: 1 },
  label: { fontSize: 13, marginBottom: 8, letterSpacing: 0.2 },
  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    height: 52,
  },
  passwordInput: { flex: 1, fontSize: 16 },
  eyeBtn: { padding: 4 },
  submitBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
    marginTop: 4,
  },
  submitGradient: {
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: { color: "#FFF", fontSize: 16 },
  terms: {
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    marginTop: -4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: "auto",
    paddingTop: 16,
  },
  footerText: { fontSize: 14 },
  footerLink: { fontSize: 14 },
});
