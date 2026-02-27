import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
  Platform,
  Alert,
  Modal,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

const FEATURES = [
  { icon: "ban-outline", title: "Remove All Ads", desc: "Enjoy an ad-free experience across the entire app" },
  { icon: "infinite-outline", title: "Unlimited Practice", desc: "Access all question banks without restrictions" },
  { icon: "analytics-outline", title: "Detailed Analytics", desc: "Track your progress with advanced performance insights" },
  { icon: "flash-outline", title: "Priority Support", desc: "Get faster responses from our support team" },
];

export default function PremiumScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [showComingSoon, setShowComingSoon] = useState(false);

  const handlePurchase = (plan: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowComingSoon(true);
  };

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

      <View style={[styles.headerBar, { paddingTop: topPad + 8 }]}>
        <TouchableOpacity
          style={[
            styles.backBtn,
            { backgroundColor: isDark ? colors.card : "#FFFFFF" },
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.back();
          }}
          testID="premium-back-btn"
        >
          <Ionicons name="chevron-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text
          style={[
            styles.headerTitle,
            { color: colors.text, fontFamily: "Outfit_700Bold" },
          ]}
        >
          Go Premium
        </Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomPad + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroSection}>
          <View style={styles.heroIconWrap}>
            <LinearGradient
              colors={["#D4A843", "#C49A3A"]}
              style={[StyleSheet.absoluteFill, { borderRadius: 24 }]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <Ionicons name="star" size={32} color="#FFFFFF" />
          </View>
          <Text
            style={[
              styles.heroTitle,
              { color: colors.text, fontFamily: "Outfit_800ExtraBold" },
            ]}
          >
            Revise UK Premium
          </Text>
          <Text
            style={[
              styles.heroSub,
              { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
            ]}
          >
            Unlock the full potential of your exam preparation
          </Text>
        </View>

        <View style={styles.featuresSection}>
          {FEATURES.map((f, i) => (
            <View
              key={i}
              style={[
                styles.featureRow,
                {
                  backgroundColor: isDark ? colors.card : "#FFFFFF",
                  borderColor: isDark ? colors.border : "#E8EDF5",
                },
              ]}
            >
              <View
                style={[
                  styles.featureIconWrap,
                  { backgroundColor: "#D4A84318" },
                ]}
              >
                <Ionicons name={f.icon as any} size={20} color="#D4A843" />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.featureTitle,
                    { color: colors.text, fontFamily: "Outfit_600SemiBold" },
                  ]}
                >
                  {f.title}
                </Text>
                <Text
                  style={[
                    styles.featureDesc,
                    {
                      color: colors.textSecondary,
                      fontFamily: "Outfit_400Regular",
                    },
                  ]}
                >
                  {f.desc}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <Text
          style={[
            styles.plansLabel,
            { color: colors.text, fontFamily: "Outfit_700Bold" },
          ]}
        >
          Choose a Plan
        </Text>

        <TouchableOpacity
          style={[
            styles.planCard,
            styles.planCardFeatured,
            {
              borderColor: "#D4A843",
            },
          ]}
          onPress={() => handlePurchase("yearly")}
          activeOpacity={0.8}
          testID="plan-yearly"
        >
          <LinearGradient
            colors={isDark ? ["#2A2010", "#1A1508"] : ["#FEF5DC", "#FDF0C8"]}
            style={[StyleSheet.absoluteFill, { borderRadius: 16 }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.planBestValue}>
            <Text style={styles.planBestValueText}>Best Value</Text>
          </View>
          <View style={styles.planInfo}>
            <Text
              style={[
                styles.planName,
                { color: "#D4A843", fontFamily: "Outfit_700Bold" },
              ]}
            >
              12 Months
            </Text>
            <Text
              style={[
                styles.planPrice,
                { color: colors.text, fontFamily: "Outfit_800ExtraBold" },
              ]}
            >
              £19.99
            </Text>
            <Text
              style={[
                styles.planPer,
                { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
              ]}
            >
              £1.67/month · Save 58%
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.planCard,
            {
              backgroundColor: isDark ? colors.card : "#FFFFFF",
              borderColor: isDark ? colors.border : "#E8EDF5",
            },
          ]}
          onPress={() => handlePurchase("monthly")}
          activeOpacity={0.8}
          testID="plan-monthly"
        >
          <View style={styles.planInfo}>
            <Text
              style={[
                styles.planName,
                { color: colors.textSecondary, fontFamily: "Outfit_700Bold" },
              ]}
            >
              1 Month
            </Text>
            <Text
              style={[
                styles.planPrice,
                { color: colors.text, fontFamily: "Outfit_800ExtraBold" },
              ]}
            >
              £3.99
            </Text>
            <Text
              style={[
                styles.planPer,
                { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
              ]}
            >
              per month
            </Text>
          </View>
        </TouchableOpacity>

        <Text
          style={[
            styles.legalText,
            { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
          ]}
        >
          Subscriptions will be charged through your App Store or Google Play
          account. They renew automatically unless cancelled at least 24 hours
          before the end of the current period.
        </Text>
      </ScrollView>

      <Modal
        visible={showComingSoon}
        transparent
        animationType="fade"
        onRequestClose={() => setShowComingSoon(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: isDark ? colors.card : "#FFFFFF",
                borderColor: isDark ? colors.border : "#E8EDF5",
              },
            ]}
          >
            <View style={[styles.modalIconWrap, { backgroundColor: "#D4A84318" }]}>
              <Ionicons name="time-outline" size={28} color="#D4A843" />
            </View>
            <Text
              style={[
                styles.modalTitle,
                { color: colors.text, fontFamily: "Outfit_700Bold" },
              ]}
            >
              Coming Soon
            </Text>
            <Text
              style={[
                styles.modalDesc,
                { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
              ]}
            >
              In-app purchases will be available once the app is published to the App Store and Google Play.
            </Text>
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={() => setShowComingSoon(false)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#D4A843", "#C49A3A"]}
                style={[StyleSheet.absoluteFill, { borderRadius: 12 }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
              <Text style={styles.modalBtnText}>Got It</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 18 },
  scrollContent: { paddingHorizontal: 20 },
  heroSection: { alignItems: "center", marginBottom: 28, marginTop: 8 },
  heroIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    overflow: "hidden",
  },
  heroTitle: { fontSize: 26, marginBottom: 8, textAlign: "center" },
  heroSub: { fontSize: 14, textAlign: "center", maxWidth: 280 },
  featuresSection: { gap: 10, marginBottom: 28 },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  featureIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  featureTitle: { fontSize: 14, marginBottom: 2 },
  featureDesc: { fontSize: 12 },
  plansLabel: { fontSize: 18, marginBottom: 14 },
  planCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 12,
    overflow: "hidden",
    position: "relative",
  },
  planCardFeatured: {
    borderWidth: 2,
  },
  planBestValue: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#D4A843",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderBottomLeftRadius: 10,
  },
  planBestValueText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontFamily: "Outfit_600SemiBold",
  },
  planInfo: { alignItems: "center" },
  planName: { fontSize: 14, marginBottom: 4 },
  planPrice: { fontSize: 32, marginBottom: 4 },
  planPer: { fontSize: 13 },
  legalText: {
    fontSize: 11,
    textAlign: "center",
    marginTop: 16,
    lineHeight: 16,
    paddingHorizontal: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  modalCard: {
    width: "100%",
    maxWidth: 340,
    borderRadius: 20,
    borderWidth: 1,
    padding: 28,
    alignItems: "center",
  },
  modalIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  modalTitle: { fontSize: 20, marginBottom: 8 },
  modalDesc: { fontSize: 14, textAlign: "center", lineHeight: 20, marginBottom: 20 },
  modalBtn: {
    width: "100%",
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  modalBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "Outfit_600SemiBold",
  },
});
