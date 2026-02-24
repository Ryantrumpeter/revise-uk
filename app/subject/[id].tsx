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

function TopicRow({
  title,
  questionCount,
  color,
  index,
  isDark,
}: {
  title: string;
  questionCount: number;
  color: string;
  index: number;
  isDark: boolean;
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
        <View style={[styles.topicDot, { backgroundColor: `${color}33` }]}>
          <View style={[styles.topicDotInner, { backgroundColor: color }]} />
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
          { paddingTop: topPad + 12, paddingBottom: bottomPad + 100 },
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
              {subject.description}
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
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.ctaWrapper,
          {
            paddingBottom: bottomPad + 16,
            backgroundColor: isDark
              ? `${colors.background}F0`
              : `${colors.background}F0`,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
          activeOpacity={0.92}
        >
          <LinearGradient
            colors={[subject.color, `${subject.color}CC`]}
            style={styles.ctaGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="flash" size={20} color="#FFFFFF" />
            <Text
              style={[styles.ctaText, { fontFamily: "Outfit_700Bold" }]}
            >
              Start Practice
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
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
  topicDot: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  topicDotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  topicText: { flex: 1 },
  topicTitle: { fontSize: 15, marginBottom: 2 },
  topicCount: { fontSize: 12 },
  ctaWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  ctaButton: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  ctaGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  ctaText: { fontSize: 16, color: "#FFFFFF", letterSpacing: 0.2 },
});
