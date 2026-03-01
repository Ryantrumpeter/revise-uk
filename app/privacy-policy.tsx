import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useColorScheme,
  Platform,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { LinearGradient } from "expo-linear-gradient";

export default function PrivacyPolicyScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={isDark ? ["#0F1E36", "#0A1628"] : ["#F8FAFD", "#EFF3F9"]}
        style={[styles.header, { paddingTop: topPad + 12 }]}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text
          style={[
            styles.headerTitle,
            { color: colors.text, fontFamily: "Outfit_700Bold" },
          ]}
        >
          Privacy Policy
        </Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.updated, { color: colors.textSecondary }]}>
          Last updated: 1 March 2025
        </Text>

        <Text style={[styles.body, { color: colors.text }]}>
          Revise UK ("we", "our", "us") operates the Revise UK mobile application. This page informs you of our policies regarding the collection, use, and disclosure of personal information when you use our app.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Information We Collect
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          When you create an account, we collect:
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Your name</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Your email address</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} An encrypted version of your password</Text>

        <Text style={[styles.body, { color: colors.text, marginTop: 12 }]}>
          When you use the app, we also collect:
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Exam results and scores to track your progress</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Your accessibility preferences (such as dyslexia-friendly font settings)</Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          How We Use Your Information
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          We use the information we collect to:
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Provide and maintain the app</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Track your exam progress and statistics</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Personalise your experience (accessibility settings)</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Send you motivational reminders (only if you opt in)</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Respond to contact form enquiries</Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Data Storage and Security
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          Your data is stored securely on our servers. Passwords are encrypted using industry-standard hashing (bcrypt). We do not store your password in plain text.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Notifications
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          We may send local push notifications with motivational reminders. These are entirely optional and can be enabled or disabled at any time in your profile settings or your device settings.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Third-Party Services
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          We use the following third-party services:
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Resend - for sending contact form emails</Text>
        <Text style={[styles.body, { color: colors.text, marginTop: 12 }]}>
          We do not sell, trade, or share your personal information with third parties for marketing purposes.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Children's Privacy
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          Our app is designed for learners of all ages preparing for professional exams. We do not knowingly collect personal information from children under 13 without parental consent. If you believe we have collected information from a child under 13, please contact us.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Data Retention
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          We retain your personal data for as long as your account is active. You may request deletion of your account and associated data at any time by contacting us.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Your Rights
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          You have the right to:
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Access the personal data we hold about you</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Request correction of inaccurate data</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Request deletion of your account and data</Text>
        <Text style={[styles.bullet, { color: colors.text }]}>{"\u2022"} Opt out of notifications at any time</Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Changes to This Policy
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy within the app and updating the "Last updated" date.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          Contact Us
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          If you have any questions about this privacy policy, please contact us at ryantrumpeter@icloud.com
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 20 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 16 },
  updated: { fontSize: 13, marginBottom: 16 },
  sectionTitle: { fontSize: 18, marginTop: 24, marginBottom: 8 },
  body: { fontSize: 14, lineHeight: 22, marginBottom: 8 },
  bullet: { fontSize: 14, lineHeight: 22, paddingLeft: 16, marginBottom: 4 },
});
