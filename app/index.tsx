import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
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
            {subject.topics.length} topics · {totalQuestions} questions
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

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];

  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-16);
  const streakOpacity = useSharedValue(0);
  const streakTranslateY = useSharedValue(16);
  const ctaOpacity = useSharedValue(0);
  const ctaTranslateY = useSharedValue(20);
  const ctaScale = useSharedValue(1);

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.quad) });
    headerTranslateY.value = withTiming(0, { duration: 500, easing: Easing.out(Easing.quad) });
    streakOpacity.value = withDelay(150, withTiming(1, { duration: 400 }));
    streakTranslateY.value = withDelay(150, withTiming(0, { duration: 400, easing: Easing.out(Easing.quad) }));
    ctaOpacity.value = withDelay(600 + SUBJECTS.length * 60, withTiming(1, { duration: 400 }));
    ctaTranslateY.value = withDelay(600 + SUBJECTS.length * 60, withTiming(0, { duration: 400, easing: Easing.out(Easing.quad) }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const streakStyle = useAnimatedStyle(() => ({
    opacity: streakOpacity.value,
    transform: [{ translateY: streakTranslateY.value }],
  }));

  const ctaStyle = useAnimatedStyle(() => ({
    opacity: ctaOpacity.value,
    transform: [{ translateY: ctaTranslateY.value }, { scale: ctaScale.value }],
  }));

  const handleCTAPress = () => {
    ctaScale.value = withSpring(0.97, { damping: 15, stiffness: 300 }, () => {
      ctaScale.value = withSpring(1, { damping: 15, stiffness: 300 });
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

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
            <View>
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
                7 days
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
                124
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
                82%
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
          {SUBJECTS.map((subject, index) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              index={index}
              isDark={isDark}
            />
          ))}
        </View>
      </ScrollView>

      <Animated.View
        style={[
          styles.ctaWrapper,
          {
            paddingBottom: bottomPad + 16,
            backgroundColor: isDark
              ? `${colors.background}F0`
              : `${colors.background}F0`,
          },
          ctaStyle,
        ]}
      >
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handleCTAPress}
          activeOpacity={0.92}
        >
          <LinearGradient
            colors={
              isDark ? [colors.accent, "#B8912C"] : ["#1A3A6B", "#2A5FA8"]
            }
            style={styles.ctaGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="flash" size={20} color="#FFFFFF" />
            <Text style={[styles.ctaText, { fontFamily: "Outfit_700Bold" }]}>
              Start Revising
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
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
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18 },
  subjectsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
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
