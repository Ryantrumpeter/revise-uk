import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowInForeground: false,
  }),
});

const MORNING_MESSAGES = [
  { title: "Rise and Revise!", body: "Get the career you dream of — practice an exam before your day begins." },
  { title: "Your Future Self Will Thank You", body: "10 minutes now = one step closer to that qualification. Let's go!" },
  { title: "Champions Train Early", body: "Start your day with a quick revision and stay ahead of the game." },
  { title: "Good Morning, Future Pro!", body: "A quick exam practice now sets the tone for a winning day." },
  { title: "Dream It. Practise It. Achieve It.", body: "Your career goals are waiting — smash a quick practice exam now." },
  { title: "Every Expert Was Once a Beginner", body: "Keep building your knowledge — one exam at a time." },
  { title: "Coffee + Revision = Success", body: "Grab your brew and knock out a practice exam this morning." },
  { title: "Consistency Beats Everything", body: "Another day, another step towards your qualification. Let's revise!" },
  { title: "You're Closer Than You Think", body: "A few more practice sessions and you'll be exam-ready. Start now!" },
  { title: "Make Today Count", body: "Open the app, practise a bank, and feel that confidence grow." },
];

const EVENING_MESSAGES = [
  { title: "Smash Your Exam — Practise Now!", body: "Wind down with a quick revision session before your evening." },
  { title: "Evening Revision = Morning Confidence", body: "A few questions tonight means walking into your exam ready." },
  { title: "Invest in Yourself Tonight", body: "15 minutes of revision now is 15 minutes closer to your dream career." },
  { title: "Don't Break Your Streak!", body: "You've been doing great — keep the momentum going with a quick practice." },
  { title: "Almost There — Keep Going!", body: "Your qualification is within reach. One more practice session tonight?" },
  { title: "Relax and Revise", body: "Take it easy this evening with a calm revision session. You've got this!" },
  { title: "Success Loves Preparation", body: "The people who pass first time are the ones who practise every day." },
  { title: "Future-Proof Your Career Tonight", body: "A quick practice exam now means less stress on exam day." },
  { title: "You Didn't Come This Far to Stop", body: "Finish the day strong — one more practice bank won't take long." },
  { title: "Be Ready, Not Lucky", body: "Luck doesn't pass exams — preparation does. Quick revision before bed?" },
];

const NOTIF_STORAGE_KEY = "revise_uk_notif_enabled";
const MORNING_NOTIF_ID = "morning-reminder";
const EVENING_NOTIF_ID = "evening-reminder";

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === "web") return false;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === "granted";
}

async function hasPermission(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  const { status } = await Notifications.getPermissionsAsync();
  return status === "granted";
}

export async function scheduleReminders(): Promise<void> {
  if (Platform.OS === "web") return;

  const granted = await hasPermission();
  if (!granted) {
    await AsyncStorage.setItem(NOTIF_STORAGE_KEY, "false");
    return;
  }

  await Notifications.cancelScheduledNotificationAsync(MORNING_NOTIF_ID).catch(() => {});
  await Notifications.cancelScheduledNotificationAsync(EVENING_NOTIF_ID).catch(() => {});

  const morningMsg = MORNING_MESSAGES[Math.floor(Math.random() * MORNING_MESSAGES.length)];
  const eveningMsg = EVENING_MESSAGES[Math.floor(Math.random() * EVENING_MESSAGES.length)];

  await Notifications.scheduleNotificationAsync({
    identifier: MORNING_NOTIF_ID,
    content: {
      title: morningMsg.title,
      body: morningMsg.body,
      sound: "default",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 8,
      minute: 0,
    },
  });

  await Notifications.scheduleNotificationAsync({
    identifier: EVENING_NOTIF_ID,
    content: {
      title: eveningMsg.title,
      body: eveningMsg.body,
      sound: "default",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 18,
      minute: 0,
    },
  });

  await AsyncStorage.setItem(NOTIF_STORAGE_KEY, "true");
}

export async function cancelReminders(): Promise<void> {
  if (Platform.OS === "web") return;
  await Notifications.cancelScheduledNotificationAsync(MORNING_NOTIF_ID).catch(() => {});
  await Notifications.cancelScheduledNotificationAsync(EVENING_NOTIF_ID).catch(() => {});
  await AsyncStorage.setItem(NOTIF_STORAGE_KEY, "false");
}

export async function areRemindersEnabled(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  const granted = await hasPermission();
  if (!granted) {
    await AsyncStorage.setItem(NOTIF_STORAGE_KEY, "false");
    return false;
  }
  const val = await AsyncStorage.getItem(NOTIF_STORAGE_KEY);
  return val === "true";
}
