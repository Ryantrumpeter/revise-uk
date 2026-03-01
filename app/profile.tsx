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
  ActivityIndicator,
  Image,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { SUBJECTS } from "@/constants/subjects";
import { LinearGradient } from "expo-linear-gradient";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getQueryFn, apiRequest, queryClient } from "@/lib/query-client";
import { useAuth } from "@/context/AuthContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import {
  areRemindersEnabled,
  scheduleReminders,
  cancelReminders,
  requestNotificationPermission,
} from "@/lib/notifications";

interface ProfileUser {
  id: number;
  name: string;
  email: string;
  is_premium: boolean;
  premium_expires_at: string | null;
  profile_image: string | null;
  created_at: string;
}

interface ExamResultItem {
  id: number;
  subject_id: string;
  topic_id: string;
  bank_index: number | null;
  score: number;
  total: number;
  completed_at: string;
}

interface ProfileData {
  user: ProfileUser;
  stats: { currentStreak: number; totalQuestions: number; accuracy: number };
  examsTaken: number;
  bestScore: number;
  recentExams: ExamResultItem[];
}

function getTopicTitle(subjectId: string, topicId: string): string {
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  if (!subject) return topicId;
  const topic = subject.topics.find((t) => t.id === topicId);
  return topic?.title || topicId;
}

function getSubjectName(subjectId: string): string {
  return SUBJECTS.find((s) => s.id === subjectId)?.name || subjectId;
}

function getSubjectColor(subjectId: string): string {
  return SUBJECTS.find((s) => s.id === subjectId)?.color || "#D4A843";
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function timeSince(dateStr: string): string {
  const created = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - created.getTime();
  const days = Math.floor(diffMs / 86400000);
  if (days < 1) return "Today";
  if (days === 1) return "1 day";
  if (days < 30) return `${days} days`;
  const months = Math.floor(days / 30);
  if (months === 1) return "1 month";
  if (months < 12) return `${months} months`;
  const years = Math.floor(months / 12);
  return years === 1 ? "1 year" : `${years} years`;
}

function StatBox({
  icon,
  value,
  label,
  color,
  isDark,
}: {
  icon: string;
  value: string;
  label: string;
  color: string;
  isDark: boolean;
}) {
  const colors = Colors[isDark ? "dark" : "light"];
  return (
    <View
      style={[
        styles.statBox,
        {
          backgroundColor: isDark ? colors.card : "#FFFFFF",
          borderColor: isDark ? colors.border : "#E8EDF5",
        },
      ]}
    >
      <View style={[styles.statIconWrap, { backgroundColor: `${color}18` }]}>
        <Ionicons name={icon as any} size={18} color={color} />
      </View>
      <Text
        style={[
          styles.statValue,
          { color: colors.text, fontFamily: "Outfit_700Bold" },
        ]}
      >
        {value}
      </Text>
      <Text
        style={[
          styles.statLabel,
          { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];
  const { user: authUser, logout, refreshUser } = useAuth();
  const { isDyslexicFont, setDyslexicFont } = useAccessibility();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  React.useEffect(() => {
    areRemindersEnabled().then(setNotificationsEnabled);
  }, []);

  const { data: profile, isLoading } = useQuery<ProfileData>({
    queryKey: ["/api/profile"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    staleTime: 10000,
  });

  const restoreMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/premium/restore");
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
      if (data.restored) {
        Alert.alert("Restored", "Your premium membership has been restored.");
      } else {
        Alert.alert(
          "No Purchase Found",
          "No active premium membership was found for this account."
        );
      }
    },
    onError: () => {
      Alert.alert("Error", "Failed to restore purchases. Please try again.");
    },
  });

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/welcome");
        },
      },
    ]);
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [uploadingImage, setUploadingImage] = useState(false);

  const imageMutation = useMutation({
    mutationFn: async (imageBase64: string | null) => {
      const res = await apiRequest("POST", "/api/profile/image", { image: imageBase64 });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
    },
    onError: () => {
      Alert.alert("Error", "Failed to update profile picture. Please try again.");
    },
    onSettled: () => {
      setUploadingImage(false);
    },
  });

  const handlePickImage = async () => {
    if (!profile) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const hasImage = !!profile.user.profile_image;

    if (Platform.OS === "web") {
      await pickFromLibrary();
      return;
    }

    Alert.alert("Profile Picture", "Update your profile picture", 
      hasImage
        ? [
            { text: "Choose Photo", onPress: () => pickFromLibrary() },
            { text: "Remove Photo", style: "destructive", onPress: () => {
              setUploadingImage(true);
              imageMutation.mutate(null);
            }},
            { text: "Cancel", style: "cancel" },
          ]
        : [
            { text: "Choose Photo", onPress: () => pickFromLibrary() },
            { text: "Cancel", style: "cancel" },
          ]
    );
  };

  const pickFromLibrary = async () => {
    if (Platform.OS !== "web") {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Required", "Please allow access to your photo library to set a profile picture.");
        return;
      }
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });
    if (!result.canceled && result.assets[0]?.base64) {
      setUploadingImage(true);
      const base64 = `data:image/jpeg;base64,${result.assets[0].base64}`;
      imageMutation.mutate(base64);
    }
  };

  const isPremium = profile?.user.is_premium ?? false;
  const premiumExpiry = profile?.user.premium_expires_at;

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
          testID="profile-back-btn"
        >
          <Ionicons name="chevron-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text
          style={[
            styles.headerTitle,
            { color: colors.text, fontFamily: "Outfit_700Bold" },
          ]}
        >
          Profile
        </Text>
        <View style={{ width: 38 }} />
      </View>

      {isLoading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      ) : !profile ? (
        <View style={styles.loadingWrap}>
          <Text
            style={[
              styles.errorText,
              { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
            ]}
          >
            Unable to load profile
          </Text>
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottomPad + 100 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.avatarSection}>
            <TouchableOpacity
              onPress={handlePickImage}
              activeOpacity={0.8}
              disabled={uploadingImage}
              style={[
                styles.avatarCircle,
                {
                  backgroundColor: isDark ? colors.card : "#FFFFFF",
                  borderColor: isPremium ? "#D4A843" : (isDark ? colors.border : "#E8EDF5"),
                  borderWidth: isPremium ? 2 : 1,
                },
              ]}
            >
              {uploadingImage ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : profile.user.profile_image ? (
                <Image
                  source={{ uri: profile.user.profile_image }}
                  style={styles.avatarImage}
                />
              ) : (
                <Text
                  style={[
                    styles.avatarText,
                    { color: colors.accent, fontFamily: "Outfit_700Bold" },
                  ]}
                >
                  {profile.user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)}
                </Text>
              )}
              <View style={[styles.cameraBtn, { backgroundColor: colors.accent }]}>
                <Ionicons name="camera" size={12} color="#FFFFFF" />
              </View>
              {isPremium && (
                <View style={styles.premiumBadgeAvatar}>
                  <Ionicons name="shield-checkmark" size={14} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
            <Text
              style={[
                styles.userName,
                { color: colors.text, fontFamily: "Outfit_700Bold" },
              ]}
            >
              {profile.user.name}
            </Text>
            <Text
              style={[
                styles.userEmail,
                { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
              ]}
            >
              {profile.user.email}
            </Text>
            <Text
              style={[
                styles.memberSince,
                { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
              ]}
            >
              Member for {timeSince(profile.user.created_at)}
            </Text>
          </View>

          <View
            style={[
              styles.premiumCard,
              {
                backgroundColor: isPremium
                  ? isDark
                    ? "#2A2010"
                    : "#FEF5DC"
                  : isDark
                  ? colors.card
                  : "#FFFFFF",
                borderColor: isPremium ? "#D4A843" : isDark ? colors.border : "#E8EDF5",
              },
            ]}
          >
            {isPremium ? (
              <LinearGradient
                colors={isDark ? ["#2A201088", "#D4A84311"] : ["#FEF5DC", "#FDF0C8"]}
                style={[StyleSheet.absoluteFill, { borderRadius: 16 }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
            ) : null}
            <View style={styles.premiumTop}>
              <View
                style={[
                  styles.premiumIconWrap,
                  {
                    backgroundColor: isPremium ? "#D4A84333" : `${colors.accent}18`,
                  },
                ]}
              >
                <Ionicons
                  name={isPremium ? "star" : "star-outline"}
                  size={22}
                  color={isPremium ? "#D4A843" : colors.textSecondary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.premiumTitle,
                    {
                      color: isPremium ? "#D4A843" : colors.text,
                      fontFamily: "Outfit_700Bold",
                    },
                  ]}
                >
                  {isPremium ? "Premium Member" : "Free Plan"}
                </Text>
                <Text
                  style={[
                    styles.premiumSub,
                    {
                      color: isPremium
                        ? isDark
                          ? "#E8C06A"
                          : "#8B6914"
                        : colors.textSecondary,
                      fontFamily: "Outfit_400Regular",
                    },
                  ]}
                >
                  {isPremium && premiumExpiry
                    ? `Expires ${formatDate(premiumExpiry)}`
                    : "Upgrade to remove ads and unlock all features"}
                </Text>
              </View>
            </View>

            {!isPremium && (
              <TouchableOpacity
                style={styles.upgradeBtn}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  router.push("/premium");
                }}
                activeOpacity={0.8}
                testID="upgrade-btn"
              >
                <LinearGradient
                  colors={["#D4A843", "#C49A3A"]}
                  style={[StyleSheet.absoluteFill, { borderRadius: 12 }]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                />
                <Ionicons name="star" size={16} color="#FFFFFF" />
                <Text style={styles.upgradeBtnText}>Upgrade to Premium</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[
                styles.restoreBtn,
                {
                  borderColor: isDark ? colors.border : "#E0E8F0",
                },
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                restoreMutation.mutate();
              }}
              disabled={restoreMutation.isPending}
              activeOpacity={0.7}
              testID="restore-purchases-btn"
            >
              {restoreMutation.isPending ? (
                <ActivityIndicator size="small" color={colors.textSecondary} />
              ) : (
                <>
                  <Ionicons
                    name="refresh-outline"
                    size={16}
                    color={colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.restoreBtnText,
                      {
                        color: colors.textSecondary,
                        fontFamily: "Outfit_500Medium",
                      },
                    ]}
                  >
                    Restore Purchases
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {isPremium && (
            <TouchableOpacity
              style={[
                styles.appIconCard,
                {
                  backgroundColor: isDark ? colors.card : "#FFFFFF",
                  borderColor: isDark ? colors.border : "#E8EDF5",
                },
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                Alert.alert(
                  "Gold App Icon",
                  "The exclusive gold app icon will be available when the app is downloaded from the App Store or Google Play.",
                  [{ text: "Got It" }]
                );
              }}
              activeOpacity={0.7}
            >
              <Image
                source={require("@/assets/images/icon-gold.png")}
                style={styles.appIconPreview}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.appIconTitle,
                    { color: "#D4A843", fontFamily: "Outfit_700Bold" },
                  ]}
                >
                  Gold App Icon
                </Text>
                <Text
                  style={[
                    styles.appIconSub,
                    { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                  ]}
                >
                  Exclusive premium app icon
                </Text>
              </View>
              <View style={[styles.appIconBadge, { backgroundColor: "#D4A84322" }]}>
                <Ionicons name="star" size={14} color="#D4A843" />
              </View>
            </TouchableOpacity>
          )}

          <View style={[styles.accessibilitySection, { backgroundColor: isDark ? colors.card : "#FFFFFF", borderColor: isDark ? colors.border : "#E0E8F0" }]}>
            <View style={styles.accessibilityHeader}>
              <Ionicons name="accessibility" size={18} color={colors.accent} />
              <Text style={[styles.accessibilityTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                Accessibility
              </Text>
            </View>
            <TouchableOpacity
              style={styles.accessibilityRow}
              onPress={async () => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                const newVal = !isDyslexicFont;
                setDyslexicFont(newVal);
                try {
                  await apiRequest("POST", "/api/accessibility/dyslexic", { isDyslexic: newVal });
                  await refreshUser();
                } catch {}
              }}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.accessibilityLabel, { color: colors.text, fontFamily: "Outfit_500Medium" }]}>
                  Dyslexia-friendly mode
                </Text>
                <Text style={[styles.accessibilityDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                  OpenDyslexic font + larger text
                </Text>
              </View>
              <View style={[styles.toggle, { backgroundColor: isDyslexicFont ? "#2CB67D" : isDark ? "#2A3548" : "#D1D5DB" }]}>
                <View style={[styles.toggleKnob, { transform: [{ translateX: isDyslexicFont ? 18 : 2 }] }]} />
              </View>
            </TouchableOpacity>
            <View style={[styles.accessibilityDivider, { backgroundColor: isDark ? colors.border : "#EEF2F8" }]} />
            <TouchableOpacity
              style={styles.accessibilityRow}
              onPress={async () => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                if (notificationsEnabled) {
                  await cancelReminders();
                  setNotificationsEnabled(false);
                } else {
                  const granted = await requestNotificationPermission();
                  if (granted) {
                    await scheduleReminders();
                    setNotificationsEnabled(true);
                  } else {
                    Alert.alert("Notifications Disabled", "Please enable notifications in your device settings to receive daily reminders.");
                  }
                }
              }}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.accessibilityLabel, { color: colors.text, fontFamily: "Outfit_500Medium" }]}>
                  Daily reminders
                </Text>
                <Text style={[styles.accessibilityDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                  Motivational reminders at 8am & 6pm
                </Text>
              </View>
              <View style={[styles.toggle, { backgroundColor: notificationsEnabled ? "#D4A843" : isDark ? "#2A3548" : "#D1D5DB" }]}>
                <View style={[styles.toggleKnob, { transform: [{ translateX: notificationsEnabled ? 18 : 2 }] }]} />
              </View>
            </TouchableOpacity>
          </View>

          <Text
            style={[
              styles.sectionTitle,
              { color: colors.text, fontFamily: "Outfit_700Bold" },
            ]}
          >
            Your Stats
          </Text>
          <View style={styles.statsGrid}>
            <StatBox
              icon="document-text-outline"
              value={`${profile.examsTaken}`}
              label="Exams Taken"
              color="#2A6FDB"
              isDark={isDark}
            />
            <StatBox
              icon="help-circle-outline"
              value={`${profile.stats.totalQuestions}`}
              label="Questions"
              color="#2CB67D"
              isDark={isDark}
            />
            <StatBox
              icon="trending-up-outline"
              value={`${profile.stats.accuracy}%`}
              label="Accuracy"
              color="#E67E22"
              isDark={isDark}
            />
            <StatBox
              icon="trophy-outline"
              value={`${profile.bestScore}%`}
              label="Best Score"
              color="#D4A843"
              isDark={isDark}
            />
            <StatBox
              icon="flame-outline"
              value={`${profile.stats.currentStreak}`}
              label="Day Streak"
              color="#E54D4D"
              isDark={isDark}
            />
            <StatBox
              icon="time-outline"
              value={timeSince(profile.user.created_at)}
              label="Member"
              color="#8B5CF6"
              isDark={isDark}
            />
          </View>

          {profile.recentExams.length > 0 && (
            <>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.text, fontFamily: "Outfit_700Bold" },
                ]}
              >
                Recent Exams
              </Text>
              {profile.recentExams.map((exam) => {
                const pct = Math.round((exam.score / exam.total) * 100);
                const subjectColor = getSubjectColor(exam.subject_id);
                return (
                  <View
                    key={exam.id}
                    style={[
                      styles.examRow,
                      {
                        backgroundColor: isDark ? colors.card : "#FFFFFF",
                        borderColor: isDark ? colors.border : "#E8EDF5",
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.examDot,
                        { backgroundColor: subjectColor },
                      ]}
                    />
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          styles.examTitle,
                          {
                            color: colors.text,
                            fontFamily: "Outfit_500Medium",
                          },
                        ]}
                        numberOfLines={1}
                      >
                        {getTopicTitle(exam.subject_id, exam.topic_id)}
                      </Text>
                      <Text
                        style={[
                          styles.examSub,
                          {
                            color: colors.textSecondary,
                            fontFamily: "Outfit_400Regular",
                          },
                        ]}
                      >
                        {getSubjectName(exam.subject_id)}
                        {exam.bank_index !== null
                          ? ` · Bank ${exam.bank_index + 1}`
                          : ""}
                        {" · "}
                        {formatDate(exam.completed_at)}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.examScoreBadge,
                        {
                          backgroundColor:
                            pct === 100
                              ? "#D4A84322"
                              : pct >= 70
                              ? "#2CB67D22"
                              : "#E54D4D22",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.examScoreText,
                          {
                            color:
                              pct === 100
                                ? "#D4A843"
                                : pct >= 70
                                ? "#2CB67D"
                                : "#E54D4D",
                            fontFamily: "Outfit_700Bold",
                          },
                        ]}
                      >
                        {pct}%
                      </Text>
                    </View>
                  </View>
                );
              })}
            </>
          )}

          <View
            style={[
              styles.legalSection,
              {
                backgroundColor: isDark ? colors.card : "#F0F4FA",
                borderColor: isDark ? colors.border : "#E8EDF5",
              },
            ]}
          >
            <Text
              style={[
                styles.legalSectionTitle,
                { color: colors.textSecondary, fontFamily: "Outfit_600SemiBold" },
              ]}
            >
              Legal
            </Text>
            <TouchableOpacity
              style={styles.legalRow}
              onPress={() => router.push("/privacy-policy")}
              activeOpacity={0.7}
              testID="privacy-policy-btn"
            >
              <Ionicons name="shield-checkmark-outline" size={20} color="#D4A843" />
              <Text
                style={[
                  styles.legalRowText,
                  { color: colors.text, fontFamily: "Outfit_500Medium" },
                ]}
              >
                Privacy Policy
              </Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
            <View style={[styles.legalDivider, { backgroundColor: isDark ? colors.border : "#E8EDF5" }]} />
            <TouchableOpacity
              style={styles.legalRow}
              onPress={() => router.push("/terms")}
              activeOpacity={0.7}
              testID="terms-btn"
            >
              <Ionicons name="document-text-outline" size={20} color="#D4A843" />
              <Text
                style={[
                  styles.legalRowText,
                  { color: colors.text, fontFamily: "Outfit_500Medium" },
                ]}
              >
                Terms of Service
              </Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[
              styles.logoutBtn,
              {
                backgroundColor: isDark ? "#2A1520" : "#FEE8E8",
                borderColor: isDark ? "#4A2030" : "#FCCFCF",
              },
            ]}
            onPress={handleLogout}
            activeOpacity={0.7}
            testID="logout-btn"
          >
            <Ionicons name="log-out-outline" size={20} color="#E54D4D" />
            <Text
              style={[
                styles.logoutText,
                { fontFamily: "Outfit_600SemiBold" },
              ]}
            >
              Sign Out
            </Text>
          </TouchableOpacity>

          <Text
            style={[
              styles.versionText,
              { color: colors.textSecondary },
            ]}
          >
            Revise UK v1.0.0
          </Text>
        </ScrollView>
      )}

      {!isPremium && (
        <View
          style={[
            styles.adWrapper,
            {
              paddingBottom: bottomPad + 8,
              backgroundColor: `${colors.background}F8`,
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
            <Ionicons
              name="megaphone-outline"
              size={16}
              color={colors.textSecondary}
            />
            <Text
              style={[
                styles.adText,
                { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
              ]}
            >
              Advertisement
            </Text>
          </View>
        </View>
      )}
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
  loadingWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  errorText: { fontSize: 15 },
  scrollContent: { paddingHorizontal: 20 },
  appIconCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 24,
    gap: 14,
  },
  appIconPreview: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  appIconTitle: { fontSize: 15, marginBottom: 2 },
  appIconSub: { fontSize: 12 },
  appIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarSection: { alignItems: "center", marginBottom: 24, marginTop: 8 },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: { fontSize: 28 },
  avatarImage: {
    width: 78,
    height: 78,
    borderRadius: 39,
  },
  cameraBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  premiumBadgeAvatar: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#D4A843",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  userName: { fontSize: 22, marginBottom: 4 },
  userEmail: { fontSize: 14, marginBottom: 4 },
  memberSince: { fontSize: 12 },
  premiumCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 24,
    overflow: "hidden",
  },
  premiumTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  premiumIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  premiumTitle: { fontSize: 16, marginBottom: 2 },
  premiumSub: { fontSize: 12 },
  upgradeBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 46,
    borderRadius: 12,
    marginBottom: 10,
    overflow: "hidden",
  },
  upgradeBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "Outfit_600SemiBold",
  },
  restoreBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
  },
  restoreBtnText: { fontSize: 13 },
  sectionTitle: { fontSize: 18, marginBottom: 14 },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 24,
  },
  statBox: {
    width: "31%" as any,
    flexGrow: 1,
    flexBasis: "30%",
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
    gap: 6,
  },
  statIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: { fontSize: 18 },
  statLabel: { fontSize: 11, textAlign: "center" },
  examRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
    gap: 12,
  },
  examDot: { width: 8, height: 8, borderRadius: 4 },
  examTitle: { fontSize: 14, marginBottom: 2 },
  examSub: { fontSize: 11 },
  examScoreBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  examScoreText: { fontSize: 14 },
  accessibilitySection: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginTop: 20,
    gap: 12,
  },
  accessibilityDivider: {
    height: 1,
    marginVertical: 2,
  },
  accessibilityHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  accessibilityTitle: {
    fontSize: 15,
  },
  accessibilityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  accessibilityLabel: {
    fontSize: 14,
  },
  accessibilityDesc: {
    fontSize: 12,
  },
  toggle: {
    width: 44,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
  },
  toggleKnob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  legalSection: {
    marginTop: 20,
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  legalSectionTitle: {
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  legalRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  legalRowText: {
    flex: 1,
    fontSize: 15,
  },
  legalDivider: {
    height: 1,
    marginVertical: 2,
  },
  versionText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 16,
    marginBottom: 8,
  },
  logoutText: { fontSize: 15, color: "#E54D4D" },
  adWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  adBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 60,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
  },
  adText: { fontSize: 13 },
});
