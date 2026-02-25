import React, { useState, useMemo, useCallback } from "react";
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
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { SUBJECTS } from "@/constants/subjects";
import { getShuffledQuestions } from "@/constants/questions";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";

type AnswerRecord = {
  questionIndex: number;
  questionText: string;
  selectedAnswer: number;
  correctAnswer: number;
  options: string[];
};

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
  const topic = subject?.topics.find((t) => t.id === topicId);
  const subjectColor = subject?.color ?? "#2CB67D";

  const questions = useMemo(
    () => getShuffledQuestions(subjectId!, topicId!),
    [subjectId, topicId]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [showSummary, setShowSummary] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const currentQuestion = questions[currentIndex];
  const score = answers.filter((a) => a.selectedAnswer === a.correctAnswer).length;
  const incorrectAnswers = answers.filter((a) => a.selectedAnswer !== a.correctAnswer);

  const handleSelectAnswer = useCallback(
    (index: number) => {
      if (hasAnswered) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setSelectedAnswer(index);
      setHasAnswered(true);

      setAnswers((prev) => [
        ...prev,
        {
          questionIndex: currentIndex,
          questionText: currentQuestion.question,
          selectedAnswer: index,
          correctAnswer: currentQuestion.correctAnswer,
          options: currentQuestion.options,
        },
      ]);
    },
    [hasAnswered, currentIndex, currentQuestion]
  );

  const handleNext = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setHasAnswered(false);
    } else {
      setShowSummary(true);
    }
  }, [currentIndex, questions.length]);

  const handleExit = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  }, []);

  const handleRetry = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setAnswers([]);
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
            style={[styles.backBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA" }]}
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
                style={[
                  styles.incorrectTitle,
                  { color: colors.text, fontFamily: "Outfit_700Bold" },
                ]}
              >
                Review Incorrect Answers
              </Text>
              <Text
                style={[
                  styles.incorrectSubtitle,
                  { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                ]}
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
                    style={[
                      styles.reviewQuestion,
                      { color: colors.text, fontFamily: "Outfit_500Medium" },
                    ]}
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
                    style={[
                      styles.reviewAnswerText,
                      { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                    ]}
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
                    style={[
                      styles.reviewAnswerText,
                      { color: colors.textSecondary, fontFamily: "Outfit_400Regular" },
                    ]}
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
                style={[
                  styles.perfectText,
                  { color: colors.textSecondary, fontFamily: "Outfit_500Medium" },
                ]}
              >
                Perfect score! You answered every question correctly.
              </Text>
            </View>
          )}

          <View style={styles.summaryActions}>
            <TouchableOpacity
              style={[styles.retryBtn, { backgroundColor: subjectColor }]}
              onPress={handleRetry}
              activeOpacity={0.8}
            >
              <Ionicons name="refresh" size={18} color="#FFFFFF" />
              <Text style={[styles.retryText, { fontFamily: "Outfit_600SemiBold" }]}>
                Try Again
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.exitBtn,
                {
                  backgroundColor: isDark ? colors.card : "#F0F4FA",
                  borderColor: isDark ? colors.border : "#E0E8F0",
                },
              ]}
              onPress={handleExit}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.exitText, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}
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
            <Text
              style={[styles.adText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
            >
              Advertisement
            </Text>
          </View>
        </View>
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
        <View style={styles.topBar}>
          <TouchableOpacity
            style={[styles.backBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA" }]}
            onPress={handleExit}
          >
            <Ionicons name="close" size={20} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.progressInfo}>
            <Text
              style={[
                styles.progressText,
                { color: colors.textSecondary, fontFamily: "Outfit_500Medium" },
              ]}
            >
              {currentIndex + 1} / {questions.length}
            </Text>
          </View>
        </View>

        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBarBg,
              { backgroundColor: isDark ? colors.card : "#E8EDF5" },
            ]}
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

        <View style={styles.questionSection}>
          <Text
            style={[
              styles.questionLabel,
              { color: subjectColor, fontFamily: "Outfit_600SemiBold" },
            ]}
          >
            Question {currentIndex + 1}
          </Text>
          <Text
            style={[
              styles.questionText,
              { color: colors.text, fontFamily: "Outfit_600SemiBold" },
            ]}
          >
            {currentQuestion.question}
          </Text>
        </View>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            let optionBg = isDark ? colors.card : "#FFFFFF";
            let optionBorder = isDark ? colors.border : "#E0E8F0";
            let optionTextColor = colors.text;
            let iconName: keyof typeof Ionicons.glyphMap = "ellipse-outline";
            let iconColor = colors.textSecondary;

            if (hasAnswered) {
              if (index === currentQuestion.correctAnswer) {
                optionBg = isDark ? "#1A3D2A" : "#E6FAF0";
                optionBorder = "#2CB67D";
                optionTextColor = isDark ? "#7EEDB8" : "#1A6B42";
                iconName = "checkmark-circle";
                iconColor = "#2CB67D";
              } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                optionBg = isDark ? "#3D1A1A" : "#FDE8E8";
                optionBorder = "#E54D4D";
                optionTextColor = isDark ? "#F28B8B" : "#9B2C2C";
                iconName = "close-circle";
                iconColor = "#E54D4D";
              }
            } else if (selectedAnswer === index) {
              optionBorder = subjectColor;
            }

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionBtn,
                  {
                    backgroundColor: optionBg,
                    borderColor: optionBorder,
                  },
                ]}
                onPress={() => handleSelectAnswer(index)}
                activeOpacity={hasAnswered ? 1 : 0.7}
                disabled={hasAnswered}
              >
                <Ionicons name={iconName} size={22} color={iconColor} />
                <Text
                  style={[
                    styles.optionText,
                    { color: optionTextColor, fontFamily: "Outfit_500Medium" },
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {hasAnswered && (
          <View style={styles.feedbackSection}>
            <View
              style={[
                styles.feedbackCard,
                {
                  backgroundColor:
                    selectedAnswer === currentQuestion.correctAnswer
                      ? isDark
                        ? "#1A3D2A"
                        : "#E6FAF0"
                      : isDark
                        ? "#3D1A1A"
                        : "#FDE8E8",
                  borderColor:
                    selectedAnswer === currentQuestion.correctAnswer ? "#2CB67D" : "#E54D4D",
                },
              ]}
            >
              <Ionicons
                name={
                  selectedAnswer === currentQuestion.correctAnswer
                    ? "checkmark-circle"
                    : "close-circle"
                }
                size={20}
                color={selectedAnswer === currentQuestion.correctAnswer ? "#2CB67D" : "#E54D4D"}
              />
              <Text
                style={[
                  styles.feedbackText,
                  {
                    color:
                      selectedAnswer === currentQuestion.correctAnswer
                        ? isDark
                          ? "#7EEDB8"
                          : "#1A6B42"
                        : isDark
                          ? "#F28B8B"
                          : "#9B2C2C",
                    fontFamily: "Outfit_600SemiBold",
                  },
                ]}
              >
                {selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.nextBtn, { backgroundColor: subjectColor }]}
              onPress={handleNext}
              activeOpacity={0.8}
            >
              <Text style={[styles.nextBtnText, { fontFamily: "Outfit_600SemiBold" }]}>
                {currentIndex < questions.length - 1 ? "Next Question" : "View Results"}
              </Text>
              <Ionicons
                name={currentIndex < questions.length - 1 ? "arrow-forward" : "trophy"}
                size={18}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>
        )}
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
          <Text
            style={[styles.adText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
          >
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
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  progressInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressText: { fontSize: 14 },
  progressBarContainer: { marginBottom: 28 },
  progressBarBg: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  questionSection: { marginBottom: 28 },
  questionLabel: { fontSize: 13, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 },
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
  feedbackSection: { marginTop: 24, gap: 16 },
  feedbackCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  feedbackText: { fontSize: 15 },
  nextBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
  },
  nextBtnText: { color: "#FFFFFF", fontSize: 16 },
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
  retryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
  },
  retryText: { color: "#FFFFFF", fontSize: 16 },
  exitBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  exitText: { fontSize: 16 },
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
