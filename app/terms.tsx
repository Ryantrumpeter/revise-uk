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

export default function TermsScreen() {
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
          Terms of Service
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
          Please read these Terms of Service ("Terms") carefully before using the Revise UK mobile application ("the App") operated by Revise UK ("we", "our", "us").
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          1. Acceptance of Terms
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          By downloading, installing, or using the App, you agree to be bound by these Terms. If you do not agree to these Terms, do not use the App.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          2. Description of Service
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          Revise UK is an exam revision application that provides practice questions for career-specific qualifications including Construction, CITB/CSCS, First Aid, Health and Safety, and Water Safety. The App is intended as a study aid and does not guarantee exam success.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          3. User Accounts
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          To use the App, you must create an account with a valid email address. You are responsible for maintaining the confidentiality of your account credentials. You agree to provide accurate and complete information when creating your account.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          4. Free and Premium Content
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          The App offers both free and premium content. Free users have access to question banks 1 and 2 for each qualification, with a limit of 5 exams per day. Premium subscribers gain access to all question banks and unlimited daily exams. Subscription prices and terms are displayed within the App at the time of purchase.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          5. Subscriptions and Payments
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          Premium subscriptions are billed through the Apple App Store or Google Play Store. Subscriptions automatically renew unless cancelled at least 24 hours before the end of the current billing period. You can manage and cancel subscriptions through your device's app store settings.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          6. Intellectual Property
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          All content within the App, including questions, text, graphics, and software, is the property of Revise UK and is protected by copyright and intellectual property laws. You may not reproduce, distribute, or create derivative works from any content without our written permission.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          7. Disclaimer
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          The App is provided "as is" without warranties of any kind. While we strive to ensure questions are accurate and up to date, we do not guarantee that using the App will result in passing any exam or obtaining any qualification. The App is a revision aid and should be used alongside other study materials and official guidance.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          8. Limitation of Liability
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          To the fullest extent permitted by law, Revise UK shall not be liable for any indirect, incidental, special, or consequential damages arising from the use or inability to use the App.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          9. Termination
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          We reserve the right to suspend or terminate your account at our discretion if you violate these Terms or engage in behaviour that may harm other users or the service.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          10. Changes to Terms
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          We may update these Terms from time to time. Continued use of the App after changes constitutes acceptance of the revised Terms.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          11. Governing Law
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          These Terms are governed by and construed in accordance with the laws of England and Wales.
        </Text>

        <Text style={[styles.sectionTitle, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
          12. Contact Us
        </Text>
        <Text style={[styles.body, { color: colors.text }]}>
          If you have any questions about these Terms, please contact us at ryantrumpeter@icloud.com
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
});
