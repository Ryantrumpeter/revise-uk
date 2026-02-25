import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
  Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { SUBJECTS } from "@/constants/subjects";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { useQuery } from "@tanstack/react-query";
import { getQueryFn } from "@/lib/query-client";

interface RecentScore {
  subject_id: string;
  topic_id: string;
  bank_index: number | null;
  score: number;
  total: number;
  percentage: number;
  completed_at: string;
}

function ScoreBadge({ percentage, isDark }: { percentage: number; isDark: boolean }) {
  const colors = Colors[isDark ? "dark" : "light"];
  const isPerfect = percentage === 100;
  const badgeColor = isPerfect ? colors.accent : "#2CB67D";
  const size = 36;

  return (
    <View style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      borderWidth: 2.5,
      borderColor: badgeColor,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isPerfect ? `${badgeColor}20` : "transparent",
    }}>
      <Text style={{
        fontSize: 11,
        fontFamily: "Outfit_700Bold",
        color: badgeColor,
      }}>
        {percentage}%
      </Text>
    </View>
  );
}

function TopicRow({
  title,
  questionCount,
  color,
  index,
  isDark,
  subjectId,
  topicId,
  icon,
  recentPercentage,
}: {
  title: string;
  questionCount: number;
  color: string;
  index: number;
  isDark: boolean;
  subjectId: string;
  topicId: string;
  icon: string;
  recentPercentage: number | null;
}) {
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(-16);

  useEffect(() => {
    opacity.value = withDelay(
      index * 60,
      withTiming(1, { duration: 350, easing: Easing.out(Easing.quad) })
    );
    translateX.value = withDelay(
      index * 60,
      withTiming(0, { duration: 350, easing: Easing.out(Easing.quad) })
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  const colors = Colors[isDark ? "dark" : "light"];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/practice/${subjectId}/${topicId}`);
  };

  return (
    <Animated.View style={style}>
      <TouchableOpacity
        style={[
          styles.topicRow,
          {
            backgroundColor: isDark ? colors.card : colors.card,
            borderColor: isDark ? colors.border : "#E8EDF5",
          },
        ]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <View style={[styles.topicIcon, { backgroundColor: `${color}22` }]}>
          <Ionicons name={icon as any} size={18} color={color} />
        </View>
        <View style={styles.topicText}>
          <Text
            style={[
              styles.topicTitle,
              { color: colors.text, fontFamily: "Outfit_500Medium" },
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.topicCount,
              { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
            ]}
          >
            {questionCount} questions
          </Text>
        </View>
        {recentPercentage !== null && (
          <ScoreBadge percentage={recentPercentage} isDark={isDark} />
        )}
        <Ionicons
          name="chevron-forward"
          size={16}
          color={colors.textSecondary}
        />
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function SubjectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];
  const insets = useSafeAreaInsets();

  const subject = SUBJECTS.find((s) => s.id === id);

  const { data: scores } = useQuery<RecentScore[]>({
    queryKey: ["/api/scores"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    staleTime: 10000,
  });

  const topicScoreMap = React.useMemo(() => {
    const map: Record<string, { pct: number; date: string }> = {};
    if (!scores || !id) return {} as Record<string, number>;
    for (const s of scores) {
      if (s.subject_id !== id) continue;
      const key = s.topic_id;
      const pct = Number(s.percentage);
      if (!map[key] || new Date(s.completed_at) > new Date(map[key].date)) {
        map[key] = { pct, date: s.completed_at };
      }
    }
    const result: Record<string, number> = {};
    for (const [k, v] of Object.entries(map)) {
      result[k] = v.pct;
    }
    return result;
  }, [scores, id]);

  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-12);

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 400 });
    headerTranslateY.value = withTiming(0, {
      duration: 400,
      easing: Easing.out(Easing.quad),
    });
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const totalQuestions = subject?.topics.reduce(
    (sum, t) => sum + t.questionCount,
    0
  ) ?? 0;

  if (!subject) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Subject not found</Text>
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

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: topPad + 12, paddingBottom: bottomPad + 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={headerStyle}>
          <TouchableOpacity
            style={[
              styles.backBtn,
              { backgroundColor: isDark ? colors.card : "#F0F4FA" },
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.back();
            }}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.heroSection}>
            <View
              style={[
                styles.heroIcon,
                { backgroundColor: `${subject.color}22` },
              ]}
            >
              {subject.iconSet === "ion" ? (
                <Ionicons
                  name={subject.icon as any}
                  size={36}
                  color={subject.color}
                />
              ) : (
                <MaterialCommunityIcons
                  name={subject.icon as any}
                  size={36}
                  color={subject.color}
                />
              )}
            </View>

            <Text
              style={[
                styles.subjectTitle,
                { color: colors.text, fontFamily: "Outfit_800ExtraBold" },
              ]}
            >
              {subject.name}
            </Text>
            <Text
              style={[
                styles.subjectDesc,
                {
                  color: colors.textSecondary,
                  fontFamily: "Outfit_400Regular",
                },
              ]}
            >
              Essential practice for {subject.name} exams. Simply choose the qualification you are taking and start revising.
            </Text>

            <View style={styles.statsRow}>
              <View
                style={[
                  styles.statChip,
                  {
                    backgroundColor: isDark
                      ? colors.card
                      : colors.card,
                    borderColor: isDark ? colors.border : "#E8EDF5",
                  },
                ]}
              >
                <Ionicons
                  name="albums-outline"
                  size={14}
                  color={subject.color}
                />
                <Text
                  style={[
                    styles.statText,
                    { color: colors.text, fontFamily: "Outfit_500Medium" },
                  ]}
                >
                  {subject.topics.length} qualifications
                </Text>
              </View>
              <View
                style={[
                  styles.statChip,
                  {
                    backgroundColor: isDark ? colors.card : colors.card,
                    borderColor: isDark ? colors.border : "#E8EDF5",
                  },
                ]}
              >
                <Ionicons
                  name="help-circle-outline"
                  size={14}
                  color={subject.color}
                />
                <Text
                  style={[
                    styles.statText,
                    { color: colors.text, fontFamily: "Outfit_500Medium" },
                  ]}
                >
                  {totalQuestions} questions
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>

        <View style={styles.topicsSection}>
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.text, fontFamily: "Outfit_700Bold" },
            ]}
          >
            Qualifications
          </Text>
          <View style={styles.topicsList}>
            {subject.topics.map((topic, index) => (
              <TopicRow
                key={topic.id}
                title={topic.title}
                questionCount={topic.questionCount}
                color={subject.color}
                index={index}
                isDark={isDark}
                subjectId={subject.id}
                topicId={topic.id}
                icon={topic.icon}
                recentPercentage={topicScoreMap[topic.id] ?? null}
              />
            ))}
          </View>
        </View>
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
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  heroSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  subjectTitle: {
    fontSize: 30,
    letterSpacing: -0.5,
    marginBottom: 8,
    textAlign: "center",
  },
  subjectDesc: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  statText: { fontSize: 13 },
  topicsSection: { gap: 12 },
  sectionTitle: { fontSize: 18, marginBottom: 4 },
  topicsList: { gap: 10 },
  topicRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    gap: 14,
  },
  topicIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  topicText: { flex: 1 },
  topicTitle: { fontSize: 15, marginBottom: 2 },
  topicCount: { fontSize: 12 },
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
