import React, { useState, useMemo, useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
  Platform,
  Alert,
  Animated,
  Dimensions,
  Modal,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { SUBJECTS } from "@/constants/subjects";
import { getShuffledQuestions, getQuestionBankCount, getQuestionsPerBank } from "@/constants/questions";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import * as Speech from "expo-speech";
import { apiRequest, queryClient, getQueryFn } from "@/lib/query-client";
import { useQuery } from "@tanstack/react-query";
import { useAccessibility } from "@/context/AccessibilityContext";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SCREEN_HEIGHT = Dimensions.get("window").height;

const FIREWORK_COLORS: Record<string, string[]> = {
  gold: ["#FFD700", "#FFC107", "#FFAB00", "#D4A843", "#F5C518", "#E6B800"],
  silver: ["#C0C0C0", "#D8D8D8", "#A9A9A9", "#E8E8E8", "#B0B0B0", "#CFCFCF"],
  bronze: ["#CD7F32", "#B87333", "#A0522D", "#D2691E", "#CC7722", "#C8864A"],
};

function FireworksOverlay({ tier, duration = 5000 }: { tier: "gold" | "silver" | "bronze"; duration?: number }) {
  const particleCount = 60;
  const burstCount = 5;
  const colors = FIREWORK_COLORS[tier];
  const [visible, setVisible] = useState(true);

  const particles = useRef(
    Array.from({ length: burstCount }, (_, burstIdx) => {
      const cx = 0.15 + Math.random() * 0.7;
      const cy = 0.15 + Math.random() * 0.45;
      return Array.from({ length: particleCount / burstCount }, () => {
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 120;
        return {
          startX: cx * SCREEN_WIDTH,
          startY: cy * SCREEN_HEIGHT,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist + 30,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 3 + Math.random() * 5,
          delay: burstIdx * 800 + Math.random() * 200,
          anim: new Animated.Value(0),
          opacity: new Animated.Value(0),
        };
      });
    }).flat()
  ).current;

  useEffect(() => {
    const anims = particles.map((p) =>
      Animated.sequence([
        Animated.delay(p.delay),
        Animated.parallel([
          Animated.timing(p.opacity, { toValue: 1, duration: 100, useNativeDriver: false }),
          Animated.timing(p.anim, { toValue: 1, duration: 1200, useNativeDriver: false }),
        ]),
        Animated.timing(p.opacity, { toValue: 0, duration: 600, useNativeDriver: false }),
      ])
    );
    const composite = Animated.parallel(anims);
    composite.start();
    const timer = setTimeout(() => setVisible(false), duration);
    return () => {
      composite.stop();
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <View style={[fireworkStyles.overlay, { pointerEvents: "none" }]}>
      {particles.map((p, i) => (
        <Animated.View
          key={i}
          style={[
            fireworkStyles.particle,
            {
              width: p.size,
              height: p.size,
              borderRadius: p.size / 2,
              backgroundColor: p.color,
              opacity: p.opacity,
              left: p.anim.interpolate({ inputRange: [0, 1], outputRange: [p.startX, p.startX + p.dx] }),
              top: p.anim.interpolate({ inputRange: [0, 1], outputRange: [p.startY, p.startY + p.dy] }),
              transform: [
                { scale: p.anim.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1.2, 0.6] }) },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const fireworkStyles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  particle: {
    position: "absolute",
  },
});

interface TopicPrediction {
  topicId: string;
  subjectId: string;
  averageScore: number;
  examsTaken: number;
  predictedGrade: string;
  trend: "improving" | "declining" | "stable";
}

interface RecentScore {
  subject_id: string;
  topic_id: string;
  bank_index: number | null;
  score: number;
  total: number;
  percentage: number;
  completed_at: string;
}

export default function PracticeScreen() {
  const { subjectId, topicId } = useLocalSearchParams<{
    subjectId: string;
    topicId: string;
  }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[isDark ? "dark" : "light"];
  const insets = useSafeAreaInsets();

  const { fontFamily: ff, scaledSize: ss } = useAccessibility();
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const topic = subject?.topics.find((t) => t.id === topicId);
  const subjectColor = subject?.color ?? "#2CB67D";

  const bankCount = useMemo(
    () => getQuestionBankCount(subjectId!, topicId!),
    [subjectId, topicId]
  );
  const hasBanks = bankCount > 1;
  const questionsPerBank = useMemo(
    () => getQuestionsPerBank(subjectId!, topicId!),
    [subjectId, topicId]
  );

  const { data: allScores } = useQuery<RecentScore[]>({
    queryKey: ["/api/scores"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    staleTime: 10000,
  });

  const bankScoreMap = useMemo(() => {
    const map: Record<number, number> = {};
    if (!allScores || !subjectId || !topicId) return map;
    for (const s of allScores) {
      if (s.subject_id === subjectId && s.topic_id === topicId && s.bank_index !== null) {
        map[s.bank_index] = Number(s.percentage);
      }
    }
    return map;
  }, [allScores, subjectId, topicId]);

  const { data: todayData } = useQuery<{ count: number; isTester: boolean; isPremium: boolean }>({
    queryKey: ["/api/exams/today-count"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    staleTime: 5000,
  });

  const { data: predictions } = useQuery<TopicPrediction[]>({
    queryKey: ["/api/predictions"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    staleTime: 30000,
    enabled: todayData?.isPremium || todayData?.isTester || false,
  });

  const isTester = todayData?.isTester ?? false;
  const isPremiumUser = todayData?.isPremium ?? false;
  const todayExamCount = todayData?.count ?? 0;
  const canAccessLocked = isPremiumUser || isTester;
  const topicPrediction = useMemo(() => {
    if (!predictions) return null;
    return predictions.find((p) => p.subjectId === subjectId && p.topicId === topicId) ?? null;
  }, [predictions, subjectId, topicId]);
  const FREE_DAILY_LIMIT = 5;

  const [selectedBank, setSelectedBank] = useState<number | null>(hasBanks ? null : 0);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showDailyLimit, setShowDailyLimit] = useState(false);

  const questions = useMemo(
    () => selectedBank !== null ? getShuffledQuestions(subjectId!, topicId!, hasBanks ? selectedBank : undefined) : [],
    [subjectId, topicId, selectedBank, hasBanks]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [showSummary, setShowSummary] = useState(false);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [adCountdown, setAdCountdown] = useState(5);
  const [hasShownIntro, setHasShownIntro] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showEncourageModal, setShowEncourageModal] = useState(false);
  const encourageShown = useRef(false);
  const [showAudioHighlight, setShowAudioHighlight] = useState(false);
  const audioHighlightAnim = useRef(new Animated.Value(1)).current;

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  useEffect(() => {
    if (questions.length > 0 && !hasShownIntro) {
      setHasShownIntro(true);
      if (!isPremiumUser && !isTester && todayExamCount >= FREE_DAILY_LIMIT && !hasBanks) {
        setShowDailyLimit(true);
        return;
      }
      Alert.alert(
        "Before You Begin",
        "You must answer all questions before submitting your exam.",
        [{
          text: "OK",
          onPress: () => {
            setShowAudioHighlight(true);
            const pulse = Animated.loop(
              Animated.sequence([
                Animated.timing(audioHighlightAnim, { toValue: 1.15, duration: 400, useNativeDriver: true }),
                Animated.timing(audioHighlightAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
              ])
            );
            pulse.start();
            setTimeout(() => {
              pulse.stop();
              audioHighlightAnim.setValue(1);
              setShowAudioHighlight(false);
            }, 2500);
          },
        }]
      );
    }
  }, [questions.length, hasShownIntro, isPremiumUser, isTester, todayExamCount]);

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

  const allResults = useMemo(() => {
    if (!showSummary) return [];
    return questions.map((q, idx) => ({
      questionText: q.question,
      selectedAnswer: selectedAnswers[idx],
      correctAnswer: q.correctAnswer,
      options: q.options,
      isCorrect: selectedAnswers[idx] === q.correctAnswer,
    }));
  }, [showSummary, selectedAnswers, questions]);

  useEffect(() => {
    if (showInterstitial && !showSummary) {
      setAdCountdown(5);
      const timer = setInterval(() => {
        setAdCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setShowSummary(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showInterstitial, showSummary]);

  const resultSaved = useRef(false);
  useEffect(() => {
    if (showSummary && !resultSaved.current && questions.length > 0) {
      resultSaved.current = true;
      apiRequest("POST", "/api/results", {
        subjectId,
        topicId,
        bankIndex: hasBanks ? selectedBank : null,
        score,
        total: questions.length,
      })
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
          queryClient.invalidateQueries({ queryKey: ["/api/scores"] });
          queryClient.invalidateQueries({ queryKey: ["/api/exams/today-count"] });
          queryClient.invalidateQueries({ queryKey: ["/api/predictions"] });
        })
        .catch(console.error);
    }
  }, [showSummary, score, questions.length, subjectId, topicId, selectedBank, hasBanks]);

  const exactPercentage = useMemo(() => {
    if (questions.length === 0) return 0;
    return (score / questions.length) * 100;
  }, [score, questions.length]);

  const fireworksTier = useMemo(() => {
    if (!showSummary || questions.length === 0) return null;
    if (score === questions.length) return "gold" as const;
    if (exactPercentage >= 95) return "silver" as const;
    if (exactPercentage >= 80) return "bronze" as const;
    return null;
  }, [showSummary, score, questions.length, exactPercentage]);

  useEffect(() => {
    if (showSummary && questions.length > 0 && !encourageShown.current) {
      encourageShown.current = true;
      if (exactPercentage < 80) {
        const timer = setTimeout(() => setShowEncourageModal(true), 400);
        return () => clearTimeout(timer);
      }
    }
  }, [showSummary, score, questions.length, exactPercentage]);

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
          { text: "Submit Anyway", style: "destructive", onPress: () => setShowInterstitial(true) },
        ]
      );
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowInterstitial(true);
  }, [allAnswered, answeredCount, questions.length, flaggedCount, flaggedQuestions]);

  const handleExit = useCallback(() => {
    Speech.stop();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  }, []);

  const handleRetry = useCallback(() => {
    Speech.stop();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
    setShowSummary(false);
    setShowInterstitial(false);
    setAdCountdown(5);
    setHasShownIntro(false);
    resultSaved.current = false;
    encourageShown.current = false;
    setShowEncourageModal(false);
    if (hasBanks) setSelectedBank(null);
  }, [hasBanks]);

  useEffect(() => {
    Speech.stop();
    setIsSpeaking(false);
  }, [currentIndex]);

  useEffect(() => {
    return () => { Speech.stop(); };
  }, []);

  const handleSpeak = useCallback(() => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
      return;
    }
    if (!currentQuestion) return;
    const labels = ["A", "B", "C", "D"];
    const optionsText = currentQuestion.options
      .map((opt, i) => `Option ${labels[i]}: ${opt}`)
      .join(". ");
    const fullText = `Question ${currentIndex + 1}. ${currentQuestion.question}. ${optionsText}`;
    setIsSpeaking(true);
    Speech.speak(fullText, {
      language: "en-GB",
      rate: 0.9,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  }, [isSpeaking, currentQuestion, currentIndex]);

  const handleSelectBank = useCallback((bankIdx: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const isLockedBank = bankIdx >= 2;
    if (isLockedBank && !canAccessLocked) {
      setShowPaywall(true);
      return;
    }
    if (!isPremiumUser && !isTester && todayExamCount >= FREE_DAILY_LIMIT) {
      setShowDailyLimit(true);
      return;
    }
    setSelectedBank(bankIdx);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
    setShowSummary(false);
    setHasShownIntro(false);
  }, [canAccessLocked, isPremiumUser, isTester, todayExamCount]);

  if (hasBanks && selectedBank === null) {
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
          <TouchableOpacity
            style={[styles.navBtn, { backgroundColor: isDark ? colors.card : "#F0F4FA" }]}
            onPress={handleExit}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.bankHeader}>
            <Text
              style={[styles.bankTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}
            >
              Choose a Question Bank
            </Text>
            <Text
              style={[styles.bankSubtitle, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
            >
              Each bank contains {questionsPerBank} unique questions. Complete all {bankCount} banks to cover every question.
            </Text>
          </View>

          {topicPrediction && (isPremiumUser || isTester) ? (
            <View style={[styles.predictorCard, { backgroundColor: isDark ? "#1A2744" : "#FFFFFF", borderColor: isDark ? "#D4A84340" : "#D4A84330" }]}>
              <View style={styles.predictorHeader}>
                <View style={[styles.predictorIconWrap, { backgroundColor: "#D4A84318" }]}>
                  <Ionicons name="analytics" size={20} color="#D4A843" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.predictorLabel, { color: "#D4A843", fontFamily: "Outfit_600SemiBold" }]}>
                    Exam Predictor
                  </Text>
                  <Text style={[styles.predictorExams, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Based on {topicPrediction.examsTaken} exam{topicPrediction.examsTaken !== 1 ? "s" : ""}
                  </Text>
                </View>
                <View style={[styles.predictorBadge, {
                  backgroundColor: topicPrediction.predictedGrade === "Distinction" ? "#D4A84320" :
                    topicPrediction.predictedGrade === "Merit" ? "#2CB67D20" :
                    topicPrediction.predictedGrade === "Pass" ? "#3B82F620" : "#E54D4D20",
                }]}>
                  <Ionicons name="star" size={12} color="#D4A843" style={{ marginRight: 3 }} />
                  <Text style={[styles.predictorBadgeText, {
                    color: "#D4A843",
                    fontFamily: "Outfit_700Bold",
                  }]}>
                    PREMIUM
                  </Text>
                </View>
              </View>
              <View style={styles.predictorStats}>
                <View style={styles.predictorStatItem}>
                  <Text style={[styles.predictorStatValue, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
                    {topicPrediction.averageScore}%
                  </Text>
                  <Text style={[styles.predictorStatLabel, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Average
                  </Text>
                </View>
                <View style={[styles.predictorDivider, { backgroundColor: isDark ? colors.border : "#E0E8F0" }]} />
                <View style={styles.predictorStatItem}>
                  <Text style={[styles.predictorStatValue, {
                    color: topicPrediction.predictedGrade === "Distinction" ? "#D4A843" :
                      topicPrediction.predictedGrade === "Merit" ? "#2CB67D" :
                      topicPrediction.predictedGrade === "Pass" ? "#3B82F6" : "#E54D4D",
                    fontFamily: "Outfit_700Bold",
                  }]}>
                    {topicPrediction.predictedGrade}
                  </Text>
                  <Text style={[styles.predictorStatLabel, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Predicted
                  </Text>
                </View>
                <View style={[styles.predictorDivider, { backgroundColor: isDark ? colors.border : "#E0E8F0" }]} />
                <View style={styles.predictorStatItem}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
                    <Ionicons
                      name={topicPrediction.trend === "improving" ? "trending-up" : topicPrediction.trend === "declining" ? "trending-down" : "remove"}
                      size={18}
                      color={topicPrediction.trend === "improving" ? "#2CB67D" : topicPrediction.trend === "declining" ? "#E54D4D" : colors.textSecondary}
                    />
                  </View>
                  <Text style={[styles.predictorStatLabel, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Trend
                  </Text>
                </View>
              </View>
            </View>
          ) : !isPremiumUser && !isTester ? (
            <TouchableOpacity
              style={[styles.predictorCard, { backgroundColor: isDark ? "#1A2744" : "#FFFFFF", borderColor: isDark ? "#D4A84340" : "#D4A84330" }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                Alert.alert("Coming Soon", "Subscription plans will be available soon.", [{ text: "Got It" }]);
              }}
              activeOpacity={0.7}
            >
              <View style={styles.predictorHeader}>
                <View style={[styles.predictorIconWrap, { backgroundColor: "#D4A84318" }]}>
                  <Ionicons name="analytics" size={20} color="#D4A843" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.predictorLabel, { color: "#D4A843", fontFamily: "Outfit_600SemiBold" }]}>
                    Exam Predictor
                  </Text>
                  <Text style={[styles.predictorExams, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Predict your exam grade
                  </Text>
                </View>
                <View style={[styles.predictorBadge, { backgroundColor: "#D4A84320" }]}>
                  <Ionicons name="lock-closed" size={11} color="#D4A843" style={{ marginRight: 3 }} />
                  <Text style={[styles.predictorBadgeText, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>
                    PREMIUM
                  </Text>
                </View>
              </View>
              <View style={styles.predictorStats}>
                <View style={styles.predictorStatItem}>
                  <Text style={[styles.predictorStatValue, { color: isDark ? "#ffffff30" : "#00000020", fontFamily: "Outfit_700Bold" }]}>
                    — %
                  </Text>
                  <Text style={[styles.predictorStatLabel, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Average
                  </Text>
                </View>
                <View style={[styles.predictorDivider, { backgroundColor: isDark ? colors.border : "#E0E8F0" }]} />
                <View style={styles.predictorStatItem}>
                  <Text style={[styles.predictorStatValue, { color: isDark ? "#ffffff30" : "#00000020", fontFamily: "Outfit_700Bold" }]}>
                    —
                  </Text>
                  <Text style={[styles.predictorStatLabel, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Predicted
                  </Text>
                </View>
                <View style={[styles.predictorDivider, { backgroundColor: isDark ? colors.border : "#E0E8F0" }]} />
                <View style={styles.predictorStatItem}>
                  <Ionicons name="remove" size={18} color={isDark ? "#ffffff30" : "#00000020"} />
                  <Text style={[styles.predictorStatLabel, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Trend
                  </Text>
                </View>
              </View>
              <View style={[styles.predictorUpgradeRow, { borderTopColor: isDark ? colors.border : "#E0E8F0" }]}>
                <Ionicons name="star" size={14} color="#D4A843" />
                <Text style={[styles.predictorUpgradeText, { color: "#D4A843", fontFamily: "Outfit_500Medium" }]}>
                  Upgrade to unlock your predicted grade
                </Text>
                <Ionicons name="chevron-forward" size={14} color="#D4A843" />
              </View>
            </TouchableOpacity>
          ) : null}

          <View style={styles.bankList}>
            {Array.from({ length: bankCount }, (_, i) => {
              const isLocked = i >= 2 && !canAccessLocked;
              return (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.bankCard,
                    {
                      backgroundColor: isDark ? colors.card : "#FFFFFF",
                      borderColor: isLocked ? (isDark ? "#3A2A10" : "#E8D8B0") : (isDark ? colors.border : "#E0E8F0"),
                      opacity: isLocked ? 0.85 : 1,
                    },
                  ]}
                  onPress={() => handleSelectBank(i)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.bankIconWrap, { backgroundColor: isLocked ? "#D4A84322" : `${subjectColor}22` }]}>
                    {isLocked ? (
                      <Ionicons name="lock-closed" size={18} color="#D4A843" />
                    ) : (
                      <Text style={[styles.bankIconText, { color: subjectColor, fontFamily: "Outfit_700Bold" }]}>
                        {i + 1}
                      </Text>
                    )}
                  </View>
                  <View style={styles.bankCardText}>
                    <Text
                      style={[styles.bankCardTitle, { color: isLocked ? colors.textSecondary : colors.text, fontFamily: "Outfit_600SemiBold" }]}
                    >
                      Question Bank {i + 1}
                    </Text>
                    <Text
                      style={[styles.bankCardDesc, { color: isLocked ? "#D4A843" : colors.textSecondary, fontFamily: isLocked ? "Outfit_500Medium" : "Outfit_400Regular" }]}
                    >
                      {isLocked ? "Pay to Unlock" : `${questionsPerBank} questions`}
                    </Text>
                  </View>
                  {!isLocked && bankScoreMap[i] !== undefined && (
                    <View style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      borderWidth: 2.5,
                      borderColor: bankScoreMap[i] === 100 ? colors.accent : "#2CB67D",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: bankScoreMap[i] === 100 ? `${colors.accent}20` : "transparent",
                    }}>
                      <Text style={{
                        fontSize: 11,
                        fontFamily: "Outfit_700Bold",
                        color: bankScoreMap[i] === 100 ? colors.accent : "#2CB67D",
                      }}>
                        {bankScoreMap[i]}%
                      </Text>
                    </View>
                  )}
                  {isLocked ? (
                    <Ionicons name="lock-closed" size={16} color="#D4A843" />
                  ) : (
                    <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
                  )}
                </TouchableOpacity>
              );
            })}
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

        <Modal visible={showPaywall} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={[styles.paywallModal, { backgroundColor: isDark ? "#1A2744" : "#FFFFFF" }]}>
              <View style={styles.paywallHeader}>
                <View style={[styles.paywallIconWrap, { backgroundColor: "#D4A84322" }]}>
                  <Ionicons name="lock-open" size={28} color="#D4A843" />
                </View>
                <Text style={[styles.paywallTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
                  Unlock More Banks
                </Text>
                <Text style={[styles.paywallDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                  Question Banks 3 and above require a subscription or one-time purchase to access.
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.paywallOption, { backgroundColor: isDark ? colors.card : "#F8F9FB", borderColor: isDark ? colors.border : "#E0E8F0" }]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setShowPaywall(false);
                  Alert.alert("Coming Soon", "In-app purchases will be available soon.", [{ text: "Got It" }]);
                }}
                activeOpacity={0.7}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.paywallOptionTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                    Unlock This Bank
                  </Text>
                  <Text style={[styles.paywallOptionDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    One-time purchase for this bank
                  </Text>
                </View>
                <Text style={[styles.paywallPrice, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>£1.99</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.paywallOption, { backgroundColor: isDark ? "#2A2010" : "#FEF5DC", borderColor: "#D4A843" }]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setShowPaywall(false);
                  Alert.alert("Coming Soon", "Subscription plans will be available soon.", [{ text: "Got It" }]);
                }}
                activeOpacity={0.7}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.paywallOptionTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                    Monthly Pass
                  </Text>
                  <Text style={[styles.paywallOptionDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Unlock all banks + unlimited exams
                  </Text>
                </View>
                <Text style={[styles.paywallPrice, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>£4.99/mo</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.paywallOption, { backgroundColor: isDark ? "#2A2010" : "#FEF5DC", borderColor: "#D4A843" }]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setShowPaywall(false);
                  Alert.alert("Coming Soon", "Subscription plans will be available soon.", [{ text: "Got It" }]);
                }}
                activeOpacity={0.7}
              >
                <View style={[styles.bestValueBadge]}>
                  <Text style={[styles.bestValueText, { fontFamily: "Outfit_700Bold" }]}>Best Value</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.paywallOptionTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                    Annual Pass
                  </Text>
                  <Text style={[styles.paywallOptionDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Unlock everything for a full year
                  </Text>
                </View>
                <Text style={[styles.paywallPrice, { color: "#D4A843", fontFamily: "Outfit_700Bold" }]}>£19.99/yr</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.paywallDismiss, { borderColor: isDark ? colors.border : "#E0E8F0" }]}
                onPress={() => setShowPaywall(false)}
                activeOpacity={0.7}
              >
                <Text style={[styles.paywallDismissText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                  Maybe Later
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        <Modal visible={showDailyLimit} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={[styles.paywallModal, { backgroundColor: isDark ? "#1A2744" : "#FFFFFF" }]}>
              <View style={styles.paywallHeader}>
                <View style={[styles.paywallIconWrap, { backgroundColor: "#E54D4D22" }]}>
                  <Ionicons name="time" size={28} color="#E54D4D" />
                </View>
                <Text style={[styles.paywallTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
                  Daily Limit Reached
                </Text>
                <Text style={[styles.paywallDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                  You've completed {FREE_DAILY_LIMIT} free exams today. Come back tomorrow for more, or upgrade for unlimited access.
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.paywallOption, { backgroundColor: isDark ? "#2A2010" : "#FEF5DC", borderColor: "#D4A843" }]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setShowDailyLimit(false);
                  Alert.alert("Coming Soon", "Subscription plans will be available soon.", [{ text: "Got It" }]);
                }}
                activeOpacity={0.7}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.paywallOptionTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                    Go Premium
                  </Text>
                  <Text style={[styles.paywallOptionDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                    Unlimited exams, all banks unlocked
                  </Text>
                </View>
                <Ionicons name="star" size={20} color="#D4A843" />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.paywallDismiss, { borderColor: isDark ? colors.border : "#E0E8F0" }]}
                onPress={() => {
                  setShowDailyLimit(false);
                  handleExit();
                }}
                activeOpacity={0.7}
              >
                <Text style={[styles.paywallDismissText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                  Come Back Tomorrow
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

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

  if (showInterstitial && !showSummary) {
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
        <View style={[styles.interstitialContent, { paddingTop: topPad + 40 }]}>
          <View style={styles.interstitialTop}>
            <View style={[styles.interstitialBadge, { backgroundColor: isDark ? colors.card : "#F0F4FA", borderColor: isDark ? colors.border : "#E0E8F0" }]}>
              <Text style={[styles.interstitialBadgeText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                AD
              </Text>
            </View>
            <Text style={[styles.interstitialTimer, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
              Results in {adCountdown}s
            </Text>
          </View>
          <View style={styles.interstitialCenter}>
            <View style={[styles.interstitialAdBox, { backgroundColor: isDark ? colors.card : "#F0F4FA", borderColor: isDark ? colors.border : "#E0E8F0" }]}>
              <Ionicons name="megaphone-outline" size={40} color={colors.textSecondary} />
              <Text style={[styles.interstitialAdTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                Advertisement
              </Text>
              <Text style={[styles.interstitialAdSub, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                Your results are being prepared...
              </Text>
            </View>
          </View>
          <View style={[styles.interstitialProgress, { backgroundColor: isDark ? colors.border : "#E0E8F0" }]}>
            <View style={[styles.interstitialProgressFill, { backgroundColor: colors.accent, width: `${((5 - adCountdown) / 5) * 100}%` }]} />
          </View>
        </View>
      </View>
    );
  }

  if (showSummary) {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 70;

    const isPerfect = score === questions.length;
    const tierLabel = isPerfect ? "Gold" : exactPercentage >= 95 ? "Silver" : exactPercentage >= 80 ? "Bronze" : null;
    const tierColor = isPerfect ? "#FFD700" : exactPercentage >= 95 ? "#C0C0C0" : exactPercentage >= 80 ? "#CD7F32" : null;
    const scoreCircleColor = tierColor || (passed ? "#2CB67D" : "#E54D4D");
    const summaryMessage = isPerfect
      ? "Perfect Score!"
      : exactPercentage >= 95
        ? "Outstanding!"
        : exactPercentage >= 80
          ? "Great Work!"
          : passed
            ? "Well Done!"
            : "Keep Practising";

    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {fireworksTier && <FireworksOverlay tier={fireworksTier} />}
        <Modal
          visible={showEncourageModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowEncourageModal(false)}
        >
          <View style={celebStyles.modalOverlay}>
            <View style={[celebStyles.modalCard, { backgroundColor: isDark ? "#1A2744" : "#FFFFFF" }]}>
              <View style={celebStyles.modalIconWrap}>
                <Ionicons name="fitness-outline" size={40} color={colors.accent} />
              </View>
              <Text style={[celebStyles.modalTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
                Keep Going!
              </Text>
              <Text style={[celebStyles.modalBody, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                You scored {percentage}% this time. Keep practising and you'll see your scores improve. Every attempt brings you closer to success!
              </Text>
              <TouchableOpacity
                style={[celebStyles.modalBtn, { backgroundColor: colors.accent }]}
                onPress={() => setShowEncourageModal(false)}
                activeOpacity={0.8}
              >
                <Text style={[celebStyles.modalBtnText, { fontFamily: "Outfit_600SemiBold" }]}>
                  Got It
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
                  borderColor: scoreCircleColor,
                  backgroundColor: isDark ? colors.card : "#F8FAFB",
                },
              ]}
            >
              <Text
                style={[
                  styles.scorePercent,
                  {
                    color: scoreCircleColor,
                    fontFamily: "Outfit_800ExtraBold",
                  },
                ]}
              >
                {percentage}%
              </Text>
            </View>
            {tierLabel && (
              <View style={[celebStyles.tierBadge, { backgroundColor: `${tierColor}20`, borderColor: `${tierColor}40` }]}>
                <Ionicons name="trophy" size={14} color={tierColor!} />
                <Text style={[celebStyles.tierBadgeText, { color: tierColor!, fontFamily: "Outfit_700Bold" }]}>
                  {tierLabel}
                </Text>
              </View>
            )}
            <Text
              style={[styles.summaryTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}
            >
              {summaryMessage}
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

          <View style={styles.reviewSection}>
            <Text
              style={[styles.reviewSectionTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}
            >
              Review All Answers
            </Text>

            {allResults.map((answer, idx) => (
              <View
                key={idx}
                style={[
                  styles.reviewCard,
                  {
                    backgroundColor: isDark ? colors.card : "#FFFFFF",
                    borderColor: answer.isCorrect
                      ? isDark ? "#1A3D2A" : "#C8F0DA"
                      : isDark ? "#3D1A1A" : "#F5D0D0",
                    borderLeftWidth: 3,
                    borderLeftColor: answer.isCorrect ? "#2CB67D" : "#E54D4D",
                  },
                ]}
              >
                <View style={styles.reviewCardHeader}>
                  <Text
                    style={[styles.reviewQuestionNum, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}
                  >
                    Question {idx + 1}
                  </Text>
                  <View style={[
                    styles.resultBadge,
                    { backgroundColor: answer.isCorrect ? "#2CB67D20" : "#E54D4D20" },
                  ]}>
                    <Ionicons
                      name={answer.isCorrect ? "checkmark-circle" : "close-circle"}
                      size={14}
                      color={answer.isCorrect ? "#2CB67D" : "#E54D4D"}
                    />
                    <Text
                      style={[
                        styles.resultBadgeText,
                        {
                          color: answer.isCorrect ? "#2CB67D" : "#E54D4D",
                          fontFamily: "Outfit_600SemiBold",
                        },
                      ]}
                    >
                      {answer.isCorrect ? "Correct" : "Incorrect"}
                    </Text>
                  </View>
                </View>

                <Text
                  style={[styles.reviewQuestion, { color: colors.text, fontFamily: "Outfit_500Medium" }]}
                >
                  {answer.questionText}
                </Text>

                {answer.isCorrect ? (
                  <>
                    <View style={styles.reviewAnswerRow}>
                      <View style={[styles.reviewDot, { backgroundColor: "#2CB67D" }]} />
                      <Text style={[styles.reviewLabel, { color: "#2CB67D", fontFamily: "Outfit_500Medium" }]}>
                        Your answer:
                      </Text>
                    </View>
                    <Text
                      style={[styles.reviewAnswerText, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}
                    >
                      {answer.options[answer.selectedAnswer]}
                    </Text>
                  </>
                ) : (
                  <>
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
                  </>
                )}
              </View>
            ))}
          </View>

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

          <Text
            style={[styles.progressText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}
          >
            {currentIndex + 1} / {questions.length}
          </Text>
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
            <Animated.View style={{ transform: [{ scale: showAudioHighlight ? audioHighlightAnim : 1 }] }}>
              <TouchableOpacity
                style={[
                  styles.audioBtn,
                  {
                    backgroundColor: showAudioHighlight
                      ? "#D4A843"
                      : isSpeaking
                        ? isDark ? `${subjectColor}22` : `${subjectColor}12`
                        : isDark ? colors.card : "#F0F4FA",
                    borderColor: showAudioHighlight
                      ? "#D4A843"
                      : isSpeaking ? subjectColor : isDark ? colors.border : "#E0E8F0",
                  },
                ]}
                onPress={() => {
                  if (showAudioHighlight) setShowAudioHighlight(false);
                  handleSpeak();
                }}
                activeOpacity={0.7}
                testID="audio-button"
              >
                <Ionicons
                  name={isSpeaking ? "stop-circle" : "volume-high"}
                  size={18}
                  color={showAudioHighlight ? "#0A1628" : isSpeaking ? subjectColor : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.audioBtnText,
                    {
                      color: showAudioHighlight ? "#0A1628" : isSpeaking ? subjectColor : colors.textSecondary,
                      fontFamily: ff("semibold"),
                    },
                  ]}
                >
                  {isSpeaking ? "Stop" : "Listen"}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
          <Text
            style={[styles.questionText, { color: colors.text, fontFamily: ff("semibold"), fontSize: ss(20), lineHeight: ss(30) }]}
          >
            {currentQuestion.question}
          </Text>

          <TouchableOpacity
            style={[
              styles.flagRow,
              {
                backgroundColor: isCurrentFlagged
                  ? isDark ? "#3D2E1A" : "#FFF3E0"
                  : isDark ? colors.card : "#F0F4FA",
                borderColor: isCurrentFlagged ? "#F5A623" : isDark ? colors.border : "#E0E8F0",
              },
            ]}
            onPress={handleToggleFlag}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isCurrentFlagged ? "flag" : "flag-outline"}
              size={16}
              color={isCurrentFlagged ? "#F5A623" : colors.textSecondary}
            />
            <Text
              style={[
                styles.flagRowText,
                {
                  color: isCurrentFlagged ? "#F5A623" : colors.textSecondary,
                  fontFamily: "Outfit_500Medium",
                },
              ]}
            >
              {isCurrentFlagged ? "Flagged for review" : "Flag this question"}
            </Text>
          </TouchableOpacity>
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
                      fontFamily: isSelected ? ff("semibold") : ff("medium"),
                      fontSize: ss(15),
                      lineHeight: ss(22),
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

              let dotColor = "#E54D4D";
              if (isCurrent) dotColor = subjectColor;
              else if (isFlagged) dotColor = "#F5A623";
              else if (isAnswered) dotColor = "#2CB67D";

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
              styles.navTextBtn,
              {
                backgroundColor: isDark ? colors.card : "#F0F4FA",
                opacity: currentIndex === 0 ? 0.4 : 1,
              },
            ]}
            onPress={handlePrev}
            disabled={currentIndex === 0}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={16} color={colors.text} />
            <Text style={[styles.navTextBtnLabel, { color: colors.text, fontFamily: "Outfit_500Medium" }]}>
              Previous
            </Text>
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
              styles.navTextBtn,
              {
                backgroundColor: isDark ? colors.card : "#F0F4FA",
                opacity: currentIndex === questions.length - 1 ? 0.4 : 1,
              },
            ]}
            onPress={handleNext}
            disabled={currentIndex === questions.length - 1}
            activeOpacity={0.7}
          >
            <Text style={[styles.navTextBtnLabel, { color: colors.text, fontFamily: "Outfit_500Medium" }]}>
              Next
            </Text>
            <Ionicons name="chevron-forward" size={16} color={colors.text} />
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

      <Modal visible={showDailyLimit} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.paywallModal, { backgroundColor: isDark ? "#1A2744" : "#FFFFFF" }]}>
            <View style={styles.paywallHeader}>
              <View style={[styles.paywallIconWrap, { backgroundColor: "#E54D4D22" }]}>
                <Ionicons name="time" size={28} color="#E54D4D" />
              </View>
              <Text style={[styles.paywallTitle, { color: colors.text, fontFamily: "Outfit_700Bold" }]}>
                Daily Limit Reached
              </Text>
              <Text style={[styles.paywallDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                You've completed {FREE_DAILY_LIMIT} free exams today. Come back tomorrow for more, or upgrade for unlimited access.
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.paywallOption, { backgroundColor: isDark ? "#2A2010" : "#FEF5DC", borderColor: "#D4A843" }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                setShowDailyLimit(false);
                Alert.alert("Coming Soon", "Subscription plans will be available soon.", [{ text: "Got It" }]);
              }}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.paywallOptionTitle, { color: colors.text, fontFamily: "Outfit_600SemiBold" }]}>
                  Go Premium
                </Text>
                <Text style={[styles.paywallOptionDesc, { color: colors.textSecondary, fontFamily: "Outfit_400Regular" }]}>
                  Unlimited exams, all banks unlocked
                </Text>
              </View>
              <Ionicons name="star" size={20} color="#D4A843" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.paywallDismiss, { borderColor: isDark ? colors.border : "#E0E8F0" }]}
              onPress={() => {
                setShowDailyLimit(false);
                handleExit();
              }}
              activeOpacity={0.7}
            >
              <Text style={[styles.paywallDismissText, { color: colors.textSecondary, fontFamily: "Outfit_500Medium" }]}>
                Come Back Tomorrow
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    justifyContent: "space-between",
    marginBottom: 8,
  },
  questionLabel: { fontSize: 13, textTransform: "uppercase", letterSpacing: 1 },
  audioBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  audioBtnText: {
    fontSize: 13,
  },
  flagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 16,
  },
  flagRowText: { fontSize: 13 },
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
    gap: 8,
  },
  navTextBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
  },
  navTextBtnLabel: { fontSize: 13 },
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
  reviewSection: { marginBottom: 24 },
  reviewSectionTitle: { fontSize: 18, marginBottom: 16 },
  reviewCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  reviewQuestionNum: { fontSize: 12 },
  resultBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  resultBadgeText: { fontSize: 12 },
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
  interstitialContent: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "space-between",
    paddingBottom: 60,
  },
  interstitialTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  interstitialBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  interstitialBadgeText: {
    fontSize: 12,
    letterSpacing: 1,
  },
  interstitialTimer: {
    fontSize: 14,
  },
  interstitialCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  interstitialAdBox: {
    width: "100%",
    aspectRatio: 1,
    maxHeight: 320,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  interstitialAdTitle: {
    fontSize: 18,
    marginTop: 4,
  },
  interstitialAdSub: {
    fontSize: 14,
  },
  interstitialProgress: {
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  interstitialProgressFill: {
    height: "100%",
    borderRadius: 2,
  },
  bankHeader: {
    marginTop: 20,
    marginBottom: 28,
  },
  bankTitle: {
    fontSize: 24,
    letterSpacing: -0.3,
    marginBottom: 8,
  },
  bankSubtitle: {
    fontSize: 14,
    lineHeight: 22,
  },
  bankList: { gap: 12 },
  bankCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    gap: 14,
  },
  bankIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  bankIconText: { fontSize: 18 },
  bankCardText: { flex: 1 },
  bankCardTitle: { fontSize: 16, marginBottom: 2 },
  bankCardDesc: { fontSize: 13 },
  predictorCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  predictorHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  predictorIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  predictorLabel: {
    fontSize: 15,
  },
  predictorExams: {
    fontSize: 12,
    marginTop: 1,
  },
  predictorBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  predictorBadgeText: {
    fontSize: 9,
    letterSpacing: 0.5,
  },
  predictorStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  predictorStatItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  predictorStatValue: {
    fontSize: 18,
  },
  predictorStatLabel: {
    fontSize: 11,
  },
  predictorDivider: {
    width: 1,
    height: 32,
  },
  predictorUpgradeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  predictorUpgradeText: {
    flex: 1,
    fontSize: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  paywallModal: {
    width: "100%",
    borderRadius: 24,
    padding: 24,
    gap: 12,
  },
  paywallHeader: {
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  paywallIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  paywallTitle: {
    fontSize: 22,
    letterSpacing: -0.3,
  },
  paywallDesc: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  paywallOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  paywallOptionTitle: {
    fontSize: 15,
    marginBottom: 2,
  },
  paywallOptionDesc: {
    fontSize: 12,
  },
  paywallPrice: {
    fontSize: 16,
  },
  paywallDismiss: {
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 4,
  },
  paywallDismissText: {
    fontSize: 14,
  },
  bestValueBadge: {
    position: "absolute",
    top: -8,
    right: 12,
    backgroundColor: "#D4A843",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  bestValueText: {
    fontSize: 10,
    color: "#FFFFFF",
  },
});

const celebStyles = StyleSheet.create({
  tierBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 8,
  },
  tierBadgeText: {
    fontSize: 14,
    letterSpacing: 0.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  modalCard: {
    width: "100%",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    gap: 12,
  },
  modalIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#D4A84315",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 22,
    letterSpacing: -0.3,
  },
  modalBody: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },
  modalBtn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },
  modalBtnText: {
    fontSize: 15,
    color: "#FFFFFF",
  },
});
