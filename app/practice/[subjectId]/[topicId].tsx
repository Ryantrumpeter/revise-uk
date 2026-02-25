import React, { useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
  Platform,
  Alert,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { SUBJECTS } from "@/constants/subjects";
import { getShuffledQuestions } from "@/constants/questions";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

export default function PracticeScreen() {
  const { subjectId, topicId } = useLocalSearchParams<{
    subjectId: string;
    topicId: string;
  }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];
  const insets = useSafeAreaInsets();

  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const subjectColor = subject?.color ?? "#2CB67D";

  const questions = useMemo(
    () => getShuffledQuestions(subjectId!, topicId!),
    [subjectId, topicId]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [showSummary, setShowSummary] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === questions.length;
  const flaggedCount = flaggedQuestions.size;

  const score = useMemo(() => {
    if (!showSummary) return 0;
    let correct = 0;
    for (const [qIdx, aIdx] of Object.entries(selectedAnswers)) {
      if (questions[Number(qIdx)]?.correctAnswer === aIdx) correct++;
    }
    return correct;
  }, [showSummary, selectedAnswers, questions]);

  const incorrectAnswers = useMemo(() => {
    if (!showSummary) return [];
    return Object.entries(selectedAnswers)
      .filter(([qIdx, aIdx]) => questions[Number(qIdx)]?.correctAnswer !== aIdx)
      .map(([qIdx, aIdx]) => {
        const q = questions[Number(qIdx)];
        return {
          questionText: q.question,
          selectedAnswer: aIdx,
          correctAnswer: q.correctAnswer,
          options: q.options,
        };
      });
  }, [showSummary, selectedAnswers, questions]);

  const handleSelectAnswer = useCallback(
    (optionIndex: number) => {
      if (showSummary) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setSelectedAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
    },
    [currentIndex, showSummary]
  );

  const handleToggleFlag = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(currentIndex)) {
        next.delete(currentIndex);
      } else {
        next.add(currentIndex);
      }
      return next;
    });
  }, [currentIndex]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, questions.length]);

  const handleGoToQuestion = useCallback((index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentIndex(index);
  }, []);

  const handleSubmit = useCallback(() => {
    if (!allAnswered) {
      const unanswered = questions.length - answeredCount;
      Alert.alert(
        "Incomplete Exam",
        `You still have ${unanswered} unanswered question${unanswered !== 1 ? "s" : ""}. All questions must be answered before submitting.`,
        [{ text: "OK" }]
      );
      return;
    }
    if (flaggedCount > 0) {
      Alert.alert(
        "Flagged Questions",
        `You have ${flaggedCount} flagged question${flaggedCount !== 1 ? "s" : ""}. Would you like to review them before submitting?`,
        [
          { text: "Review", onPress: () => {
            const firstFlagged = [...flaggedQuestions].sort((a, b) => a - b)[0];
            setCurrentIndex(firstFlagged);
          }},
          { text: "Submit Anyway", style: "destructive", onPress: () => setShowSummary(true) },
        ]
      );
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowSummary(true);
  }, [allAnswered, answeredCount, questions.length, flaggedCount, flaggedQuestions]);

  const handleExit = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  }, []);

  const handleRetry = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
    setShowSummary(false);
  }, []);

  if (!questions.length) {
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
        <View style={[styles.emptyState, { paddingTop: topPad + 20 }]}>
          <TouchableOpacity
            style={[styles.navBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA" }]}
            onPress={handleExit}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </TouchableOpacity>
          <Ionicons name="help-circle-outline" size={48} color={colors.textSecondary} />
          <Text style={[styles.emptyTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
            No Questions Yet
          </Text>
          <Text style={[styles.emptyDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
            Questions for this qualification are coming soon.
          </Text>
        </View>
      </View>
    );
  }

  if (showSummary) {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 70;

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
          <View style={styles.summaryHeader}>
            <View
              style={[
                styles.scoreCircle,
                {
                  borderColor: passed ? "#2CB67D" : "#E54D4D",
                  backgroundColor: isDark ? colors.card : "#F8FAFB",
                },
              ]}
            >
              <Text
                style={[
                  styles.scorePercent,
                  {
                    color: passed ? "#2CB67D" : "#E54D4D",
                    fontFamily: "Outfit_800ExtraBold",
                  },
                ]}
              >
                {percentage}%
              </Text>
            </View>
            <Text
              style={[styles.summaryTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}
            >
              {passed ? "Well Done!" : "Keep Practising"}
            </Text>
            <Text
              style={[
                styles.summarySubtitle,
                { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
              ]}
            >
              You scored {score} out of {questions.length}
            </Text>
          </View>

          {incorrectAnswers.length > 0 && (
            <View style={styles.incorrectSection}>
              <Text
                style={[styles.incorrectTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}
              >
                Review Incorrect Answers
              </Text>
              <Text
                style={[styles.incorrectSubtitle, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
              >
                {incorrectAnswers.length} question{incorrectAnswers.length !== 1 ? "s" : ""} to review
              </Text>

              {incorrectAnswers.map((answer, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.reviewCard,
                    {
                      backgroundColor: isDark ? colors.card : "#FFFFFF",
                      borderColor: isDark ? colors.border : "#E8EDF5",
                    },
                  ]}
                >
                  <Text
                    style={[styles.reviewQuestion, { color: colors.text, fontFamily: "Outfit_500Medium" }]}
                  >
                    {answer.questionText}
                  </Text>
                  <View style={styles.reviewAnswerRow}>
                    <View style={[styles.reviewDot, { backgroundColor: "#E54D4D" }]} />
                    <Text style={[styles.reviewLabel, { color: "#E54D4D", fontFamily: "Outfit_500Medium" }]}>
                      Your answer:
                    </Text>
                  </View>
                  <Text
                    style={[styles.reviewAnswerText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
                  >
                    {answer.options[answer.selectedAnswer]}
                  </Text>
                  <View style={styles.reviewAnswerRow}>
                    <View style={[styles.reviewDot, { backgroundColor: "#2CB67D" }]} />
                    <Text style={[styles.reviewLabel, { color: "#2CB67D", fontFamily: "Outfit_500Medium" }]}>
                      Correct answer:
                    </Text>
                  </View>
                  <Text
                    style={[styles.reviewAnswerText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
                  >
                    {answer.options[answer.correctAnswer]}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {incorrectAnswers.length === 0 && (
            <View style={styles.perfectSection}>
              <Ionicons name="trophy" size={40} color={colors.accent} />
              <Text
                style={[styles.perfectText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}
              >
                Perfect score! You answered every question correctly.
              </Text>
            </View>
          )}

          <View style={styles.summaryActions}>
            <TouchableOpacity
              style={[styles.submitBtn, { backgroundColor: subjectColor }]}
              onPress={handleRetry}
              activeOpacity={0.8}
            >
              <Ionicons name="refresh" size={18} color="#FFFFFF" />
              <Text style={[styles.submitBtnText, { fontFamily: "Outfit_600SemiBold" }]}>
                Try Again
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.secondaryBtn,
                {
                  backgroundColor: isDark ? colors.card : "#F0F4FA",
                  borderColor: isDark ? colors.border : "#E0E8F0",
                },
              ]}
              onPress={handleExit}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.secondaryBtnText, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}
              >
                Back to Qualifications
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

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

  const isCurrentFlagged = flaggedQuestions.has(currentIndex);
  const currentAnswer = selectedAnswers[currentIndex];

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
          { paddingTop: topPad + 12, paddingBottom: bottomPad + 180 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <TouchableOpacity
            style={[styles.navBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA" }]}
            onPress={handleExit}
          >
            <Ionicons name="close" size={20} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.topBarRight}>
            <TouchableOpacity
              style={[
                styles.flagBtn,
                {
                  backgroundColor: isCurrentFlagged
                    ? isDark ? "#3D2E1A" : "#FFF3E0"
                    : isDark ? colors.card : "#F0F4FA",
                  borderColor: isCurrentFlagged ? "#F5A623" : "transparent",
                  borderWidth: isCurrentFlagged ? 1 : 0,
                },
              ]}
              onPress={handleToggleFlag}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isCurrentFlagged ? "flag" : "flag-outline"}
                size={18}
                color={isCurrentFlagged ? "#F5A623" : colors.textSecondary}
              />
            </TouchableOpacity>
            <Text
              style={[styles.progressText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}
            >
              {currentIndex + 1} / {questions.length}
            </Text>
          </View>
        </View>

        <View style={styles.progressBarContainer}>
          <View
            style={[styles.progressBarBg, { backgroundColor: isDark ? colors.card : "#E8EDF5" }]}
          >
            <View
              style={[
                styles.progressBarFill,
                {
                  backgroundColor: subjectColor,
                  width: `${((currentIndex + 1) / questions.length) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.statusRow}>
          <View style={styles.statusChip}>
            <Ionicons name="checkmark-circle-outline" size={14} color={subjectColor} />
            <Text style={[styles.statusText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              {answeredCount}/{questions.length} answered
            </Text>
          </View>
          {flaggedCount > 0 && (
            <View style={styles.statusChip}>
              <Ionicons name="flag" size={14} color="#F5A623" />
              <Text style={[styles.statusText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                {flaggedCount} flagged
              </Text>
            </View>
          )}
        </View>

        <View style={styles.questionSection}>
          <View style={styles.questionLabelRow}>
            <Text
              style={[styles.questionLabel, { color: subjectColor, fontFamily: "Outfit_600SemiBold" }]}
            >
              Question {currentIndex + 1}
            </Text>
            {isCurrentFlagged && (
              <View style={styles.flaggedBadge}>
                <Ionicons name="flag" size={12} color="#F5A623" />
                <Text style={[styles.flaggedBadgeText, { fontFamily: "Outfit_500Medium" }]}>
                  Flagged
                </Text>
              </View>
            )}
          </View>
          <Text
            style={[styles.questionText, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}
          >
            {currentQuestion.question}
          </Text>
        </View>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = currentAnswer === index;
            let optionBg = isDark ? colors.card : "#FFFFFF";
            let optionBorder = isDark ? colors.border : "#E0E8F0";

            if (isSelected) {
              optionBg = isDark ? `${subjectColor}22` : `${subjectColor}12`;
              optionBorder = subjectColor;
            }

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionBtn,
                  { backgroundColor: optionBg, borderColor: optionBorder },
                ]}
                onPress={() => handleSelectAnswer(index)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isSelected ? "radio-button-on" : "ellipse-outline"}
                  size={22}
                  color={isSelected ? subjectColor : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.optionText,
                    {
                      color: isSelected ? (isDark ? "#FFFFFF" : colors.text) : colors.text,
                      fontFamily: isSelected ? "Outfit_600SemiBold" : "Outfit_500Medium",
                    },
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.questionNav}>
          <View style={styles.questionDots}>
            {questions.map((_, idx) => {
              const isAnswered = selectedAnswers[idx] !== undefined;
              const isFlagged = flaggedQuestions.has(idx);
              const isCurrent = idx === currentIndex;

              let dotColor = isDark ? colors.border : "#D0D8E4";
              if (isCurrent) dotColor = subjectColor;
              else if (isFlagged) dotColor = "#F5A623";
              else if (isAnswered) dotColor = isDark ? "#4A6080" : "#A0B0C4";

              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => handleGoToQuestion(idx)}
                  activeOpacity={0.6}
                  style={[
                    styles.questionDot,
                    {
                      backgroundColor: dotColor,
                      width: isCurrent ? 12 : 8,
                      height: isCurrent ? 12 : 8,
                      borderRadius: isCurrent ? 6 : 4,
                    },
                  ]}
                />
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: bottomPad + 78,
            backgroundColor: isDark ? `${colors.background}F8` : `${colors.background}F8`,
            borderTopColor: isDark ? colors.border : "#E8EDF5",
          },
        ]}
      >
        <View style={styles.navRow}>
          <TouchableOpacity
            style={[
              styles.navBtn,
              {
                backgroundColor: isDark ? colors.card : "#F0F4FA",
                opacity: currentIndex === 0 ? 0.4 : 1,
              },
            ]}
            onPress={handlePrev}
            disabled={currentIndex === 0}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={20} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.submitBtn,
              {
                backgroundColor: allAnswered ? subjectColor : isDark ? colors.card : "#E8EDF5",
                flex: 1,
              },
            ]}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.submitBtnText,
                {
                  color: allAnswered ? "#FFFFFF" : colors.textSecondary,
                  fontFamily: "Outfit_600SemiBold",
                },
              ]}
            >
              {allAnswered ? "Submit Exam" : `${answeredCount}/${questions.length} Answered`}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navBtn,
              {
                backgroundColor: isDark ? colors.card : "#F0F4FA",
                opacity: currentIndex === questions.length - 1 ? 0.4 : 1,
              },
            ]}
            onPress={handleNext}
            disabled={currentIndex === questions.length - 1}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-forward" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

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
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  topBarRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  flagBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  navBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: { fontSize: 14 },
  progressBarContainer: { marginBottom: 16 },
  progressBarBg: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  statusRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  statusChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  statusText: { fontSize: 12 },
  questionSection: { marginBottom: 28 },
  questionLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  questionLabel: { fontSize: 13, textTransform: "uppercase", letterSpacing: 1 },
  flaggedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFF3E020",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  flaggedBadgeText: { fontSize: 11, color: "#F5A623" },
  questionText: { fontSize: 20, lineHeight: 30, letterSpacing: -0.3 },
  optionsContainer: { gap: 12 },
  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 14,
  },
  optionText: { flex: 1, fontSize: 15, lineHeight: 22 },
  questionNav: { marginTop: 28, alignItems: "center" },
  questionDots: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 20,
  },
  questionDot: {
    borderRadius: 4,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 10,
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  submitBtnText: { fontSize: 15 },
  secondaryBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  secondaryBtnText: { fontSize: 16 },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyTitle: { fontSize: 20, marginTop: 8 },
  emptyDesc: { fontSize: 14, textAlign: "center", lineHeight: 22 },
  summaryHeader: { alignItems: "center", marginBottom: 32, marginTop: 8 },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  scorePercent: { fontSize: 36 },
  summaryTitle: { fontSize: 26, letterSpacing: -0.5, marginBottom: 4 },
  summarySubtitle: { fontSize: 15 },
  incorrectSection: { marginBottom: 24 },
  incorrectTitle: { fontSize: 18, marginBottom: 4 },
  incorrectSubtitle: { fontSize: 13, marginBottom: 16 },
  reviewCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  reviewQuestion: { fontSize: 15, lineHeight: 22, marginBottom: 14 },
  reviewAnswerRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
  reviewDot: { width: 8, height: 8, borderRadius: 4 },
  reviewLabel: { fontSize: 13 },
  reviewAnswerText: { fontSize: 14, lineHeight: 20, marginBottom: 10, paddingLeft: 16 },
  perfectSection: {
    alignItems: "center",
    gap: 12,
    paddingVertical: 32,
  },
  perfectText: { fontSize: 15, textAlign: "center", lineHeight: 22 },
  summaryActions: { gap: 12, marginTop: 8 },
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
