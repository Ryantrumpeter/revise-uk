import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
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
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { SUBJECTS, type Subject } from "@/constants/subjects";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useQuery } from "@tanstack/react-query";
import { getQueryFn } from "@/lib/query-client";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48 - 12) / 2;

function SubjectCard({
  subject,
  index,
  isDark,
}: {
  subject: Subject;
  index: number;
  isDark: boolean;
}) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withDelay(
      300 + index * 60,
      withTiming(1, { duration: 400, easing: Easing.out(Easing.quad) })
    );
    translateY.value = withDelay(
      300 + index * 60,
      withTiming(0, { duration: 400, easing: Easing.out(Easing.quad) })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  const colors = Colors[isDark ? "dark" : "light"];

  const handlePress = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 }, () => {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/subject/${subject.id}`);
  };

  const totalQuestions = subject.topics.reduce(
    (sum, t) => sum + t.questionCount,
    0
  );

  return (
    <Animated.View style={[animatedStyle, { width: CARD_WIDTH }]}>
      <TouchableOpacity
        style={[
          styles.subjectCard,
          {
            backgroundColor: isDark ? colors.card : colors.card,
            borderColor: isDark ? colors.border : "#E8EDF5",
          },
        ]}
        onPress={handlePress}
        activeOpacity={0.85}
      >
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: isDark
                ? `${subject.color}22`
                : subject.lightColor,
            },
          ]}
        >
          {subject.iconSet === "ion" ? (
            <Ionicons name={subject.icon as any} size={24} color={subject.color} />
          ) : (
            <MaterialCommunityIcons
              name={subject.icon as any}
              size={24}
              color={subject.color}
            />
          )}
        </View>
        <Text
          style={[
            styles.subjectName,
            { color: colors.text, fontFamily: "Outfit_600SemiBold" },
          ]}
          numberOfLines={1}
        >
          {subject.name}
        </Text>
        {totalQuestions > 0 && (
          <Text
            style={[
              styles.subjectTopics,
              { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
            ]}
          >
            {subject.topics.length} {subject.topics.length === 1 ? "Qualification" : "Qualifications"}{"\n"}{totalQuestions} questions
          </Text>
        )}
        <View
          style={[
            styles.cardChevron,
            {
              backgroundColor: isDark
                ? `${subject.color}22`
                : subject.lightColor,
            },
          ]}
        >
          <Ionicons name="chevron-forward" size={12} color={subject.color} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

interface UserStats {
  currentStreak: number;
  totalQuestions: number;
  accuracy: number;
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];

  const { data: stats } = useQuery<UserStats>({
    queryKey: ["/api/stats"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    staleTime: 30000,
  });

  const [searchQuery, setSearchQuery] = useState("");

  const filteredSubjects = useMemo(() => {
    if (!searchQuery.trim()) return SUBJECTS;
    const q = searchQuery.toLowerCase().trim();
    return SUBJECTS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.topics.some(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.id.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    const results: { subject: Subject; topic: typeof SUBJECTS[0]["topics"][0] }[] = [];
    for (const s of SUBJECTS) {
      for (const t of s.topics) {
        if (t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)) {
          results.push({ subject: s, topic: t });
        }
      }
    }
    return results;
  }, [searchQuery]);

  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-16);
  const streakOpacity = useSharedValue(0);
  const streakTranslateY = useSharedValue(16);
  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.quad) });
    headerTranslateY.value = withTiming(0, { duration: 500, easing: Easing.out(Easing.quad) });
    streakOpacity.value = withDelay(150, withTiming(1, { duration: 400 }));
    streakTranslateY.value = withDelay(150, withTiming(0, { duration: 400, easing: Easing.out(Easing.quad) }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const streakStyle = useAnimatedStyle(() => ({
    opacity: streakOpacity.value,
    transform: [{ translateY: streakTranslateY.value }],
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

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: topPad + 16, paddingBottom: bottomPad + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.header, headerStyle]}>
          <View style={styles.brandRow}>
            <View style={[styles.logoMark, { backgroundColor: colors.accent }]}>
              <Ionicons name="book" size={16} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.appName,
                  { color: colors.text, fontFamily: "Outfit_800ExtraBold" },
                ]}
              >
                Revise UK
              </Text>
              <Text
                style={[
                  styles.appTagline,
                  { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                ]}
              >
                Exam Practice for your Chosen Career
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.profileBtn,
                {
                  backgroundColor: isDark ? colors.card : "#FFFFFF",
                  borderColor: isDark ? colors.border : "#E8EDF5",
                },
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push("/profile");
              }}
              activeOpacity={0.7}
              testID="profile-btn"
            >
              <Ionicons name="person-outline" size={18} color={colors.accent} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.streakCard,
            {
              backgroundColor: isDark ? colors.card : colors.card,
              borderColor: isDark ? colors.border : "#E8EDF5",
            },
            streakStyle,
          ]}
        >
          <LinearGradient
            colors={
              isDark
                ? ["#1A3A6B22", "#D4A84311"]
                : ["#EBF2FF", "#FEF5DC"]
            }
            style={[StyleSheet.absoluteFill, { borderRadius: 16 }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.streakLeft}>
            <View
              style={[
                styles.streakIconWrap,
                {
                  backgroundColor: isDark ? "#D4A84333" : "#FEF5DC",
                },
              ]}
            >
              <Ionicons name="flame" size={22} color={colors.accent} />
            </View>
            <View>
              <Text
                style={[
                  styles.streakLabel,
                  { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                ]}
              >
                Current Streak
              </Text>
              <Text
                style={[
                  styles.streakValue,
                  { color: colors.text, fontFamily: "Outfit_700Bold" },
                ]}
              >
                {stats?.currentStreak ?? 0} day{(stats?.currentStreak ?? 0) !== 1 ? "s" : ""}
              </Text>
            </View>
          </View>
          <View style={styles.streakRight}>
            <View style={styles.streakStat}>
              <Text
                style={[
                  styles.streakStatNum,
                  { color: colors.text, fontFamily: "Outfit_700Bold" },
                ]}
              >
                {stats?.totalQuestions ?? 0}
              </Text>
              <Text
                style={[
                  styles.streakStatLabel,
                  { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                ]}
              >
                Questions
              </Text>
            </View>
            <View
              style={[
                styles.streakDivider,
                { backgroundColor: isDark ? colors.border : "#E8EDF5" },
              ]}
            />
            <View style={styles.streakStat}>
              <Text
                style={[
                  styles.streakStatNum,
                  { color: colors.text, fontFamily: "Outfit_700Bold" },
                ]}
              >
                {stats?.accuracy ?? 0}%
              </Text>
              <Text
                style={[
                  styles.streakStatLabel,
                  { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                ]}
              >
                Accuracy
              </Text>
            </View>
          </View>
        </Animated.View>

        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: isDark ? colors.card : "#F0F4FA",
              borderColor: isDark ? colors.border : "#E0E8F0",
            },
          ]}
        >
          <Ionicons name="search" size={18} color={colors.textSecondary} />
          <TextInput
            style={[
              styles.searchInput,
              { color: colors.text, fontFamily: "Outfit_400Regular" },
            ]}
            placeholder="Search qualifications..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        {searchResults.length > 0 && (
          <View style={styles.searchResultsSection}>
            <Text
              style={[
                styles.searchResultsLabel,
                { color: colors.textSecondary, fontFamily: "Outfit_500Medium" },
              ]}
            >
              Matching Qualifications
            </Text>
            {searchResults.map(({ subject, topic }) => (
              <TouchableOpacity
                key={`${subject.id}-${topic.id}`}
                style={[
                  styles.searchResultRow,
                  {
                    backgroundColor: isDark ? colors.card : "#FFFFFF",
                    borderColor: isDark ? colors.border : "#E8EDF5",
                  },
                ]}
                activeOpacity={0.7}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push(`/practice/${subject.id}/${topic.id}`);
                }}
              >
                <View style={[styles.searchResultIcon, { backgroundColor: `${subject.color}22` }]}>
                  <Ionicons name={topic.icon as any} size={18} color={subject.color} />
                </View>
                <View style={styles.searchResultText}>
                  <Text
                    style={[styles.searchResultTitle, { color: colors.text, fontFamily: "Outfit_500Medium" }]}
                    numberOfLines={2}
                  >
                    {topic.title}
                  </Text>
                  <Text
                    style={[styles.searchResultSub, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
                  >
                    {subject.name} · {topic.questionCount} questions
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.text, fontFamily: "Outfit_700Bold" },
            ]}
          >
            Choose a Subject
          </Text>
        </View>

        <View style={styles.subjectsGrid}>
          {filteredSubjects.map((subject, index) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              index={index}
              isDark={isDark}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.suggestBtn,
            {
              backgroundColor: isDark ? colors.card : "#FFFFFF",
              borderColor: isDark ? colors.border : "#E0E8F0",
            },
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/suggest");
          }}
          activeOpacity={0.7}
          testID="suggest-subject-btn"
        >
          <View style={[styles.suggestIconWrap, { backgroundColor: "#D4A84318" }]}>
            <Ionicons name="bulb-outline" size={20} color="#D4A843" />
          </View>
          <View style={styles.suggestTextWrap}>
            <Text style={[styles.suggestTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
              Suggest a Subject
            </Text>
            <Text style={[styles.suggestSub, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Request a new qualification
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.suggestBtn,
            {
              backgroundColor: isDark ? colors.card : "#FFFFFF",
              borderColor: isDark ? colors.border : "#E0E8F0",
            },
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/contact");
          }}
          activeOpacity={0.7}
          testID="contact-us-btn"
        >
          <View style={[styles.suggestIconWrap, { backgroundColor: "#2A6FDB18" }]}>
            <Ionicons name="mail-outline" size={20} color="#2A6FDB" />
          </View>
          <View style={styles.suggestTextWrap}>
            <Text style={[styles.suggestTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
              Contact Us
            </Text>
            <Text style={[styles.suggestSub, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Get in touch with our team
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      </ScrollView>

      <View
        style={[
          styles.adWrapper,
          {
            paddingBottom: bottomPad + 8,
            backgroundColor: isDark
              ? `${colors.background}F8`
              : `${colors.background}F8`,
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
  scrollContent: { paddingHorizontal: 20 },
  header: { marginBottom: 20 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  logoMark: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  profileBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  appName: { fontSize: 26, lineHeight: 30, letterSpacing: -0.5 },
  appTagline: { fontSize: 12, letterSpacing: 0.3, marginTop: 1 },
  streakCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
    overflow: "hidden",
  },
  streakLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  streakIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  streakLabel: { fontSize: 11, letterSpacing: 0.3, marginBottom: 2 },
  streakValue: { fontSize: 18 },
  streakRight: { flexDirection: "row", alignItems: "center", gap: 16 },
  streakStat: { alignItems: "center" },
  streakStatNum: { fontSize: 18 },
  streakStatLabel: { fontSize: 11, marginTop: 1 },
  streakDivider: { width: 1, height: 28 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    height: "100%",
  },
  searchResultsSection: {
    marginBottom: 20,
    gap: 8,
  },
  searchResultsLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  searchResultRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  searchResultIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  searchResultText: {
    flex: 1,
  },
  searchResultTitle: {
    fontSize: 14,
    marginBottom: 2,
  },
  searchResultSub: {
    fontSize: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18 },
  subjectsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 20 },
  suggestBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  suggestIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  suggestTextWrap: { flex: 1 },
  suggestTitle: { fontSize: 15, marginBottom: 2 },
  suggestSub: { fontSize: 12 },
  subjectCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    position: "relative",
    minHeight: 110,
    justifyContent: "flex-start",
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  subjectName: { fontSize: 14, marginBottom: 3 },
  subjectTopics: { fontSize: 11 },
  cardChevron: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 24,
    height: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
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
