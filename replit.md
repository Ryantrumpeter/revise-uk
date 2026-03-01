# Revise UK

A professional exam revision mobile app for iOS and Android built with Expo Router. Tagline: "Exam Practice for your Chosen Career."

## Stack

- **Frontend**: Expo Router (React Native), TypeScript
- **Backend**: Express.js (TypeScript)
- **Database**: PostgreSQL with express-session
- **State**: AsyncStorage + React Query
- **Fonts**: Outfit (Google Fonts via @expo-google-fonts/outfit)
- **Animations**: react-native-reanimated
- **UI**: expo-linear-gradient, @expo/vector-icons (Ionicons, MaterialCommunityIcons)

## Theme

Dark navy (`#0A1628`) primary background with gold (`#D4A843`) accent. Light mode uses off-white with navy accents.

## Structure

```
app/
  _layout.tsx                          # Root layout - fonts, QueryClient, AuthProvider
  index.tsx                            # Home screen - subject grid, streak card
  (auth)/
    welcome.tsx                        # Welcome screen
    login.tsx                          # Login screen
    register.tsx                       # Register screen
  subject/
    [id].tsx                           # Subject detail - qualifications list
  suggest.tsx                          # Suggest a subject form page
  contact.tsx                          # Contact us form page
  practice/
    [subjectId]/[topicId].tsx          # Exam practice screen
server/
  index.ts                            # Express server (port 5000)
  routes.ts                           # API routes
  storage.ts                          # Database storage
constants/
  colors.ts                           # Dark/light color tokens
  subjects.ts                         # Subject/topic definitions with question counts
  questions.ts                        # Question banks for all topics
context/
  AuthContext.tsx                      # Auth state management
```

## Features

- Auth flow (welcome, login, register) with PostgreSQL, bcrypt, express-session
- Home screen with 2-column subject grid (Construction, First Aid)
- Home screen stats card (streak, questions completed, accuracy) wired to real data via `GET /api/stats`
- Exam results saved to `exam_results` table on completion via `POST /api/results`
- Subject detail screens with qualification lists sorted by level then A-Z
- Practice exam screen with:
  - Multiple choice (1 correct, 3 incorrect answers)
  - Randomized question order per attempt
  - Flag questions for review
  - Free navigation (Previous/Next buttons + dot indicators)
  - All questions mandatory before submission
  - "Before You Begin" alert on exam start
  - Summary/review page showing all answers (correct in green, incorrect in red with corrections)
  - Try Again and Back to Qualifications buttons
- Google AdMob banner ads on every screen (via react-native-google-mobile-ads)
- AdMob interstitial ad after exam submission before results (falls back to countdown if ad not loaded)
- Audio button (expo-speech) on exam questions — reads question and options aloud in British English
- "Suggest a Subject" button on home screen → form page with pre-filled name/email, saves to `subject_suggestions` table via `POST /api/suggestions`
- "Contact Us" button on home screen → contact form page, sends email via Resend to ryantrumpeter@icloud.com via `POST /api/contact`
- Profile screen accessible via person icon in home header:
  - Avatar with initials, name, email, member duration
  - Premium membership status card with upgrade/restore buttons
  - Stats grid: exams taken, questions, accuracy, best score, streak, membership duration
  - Recent exam history with scores and color-coded badges
  - Sign out button
- Premium screen (`/premium`) with feature list and pricing plans (12-month and 1-month)
- Premium database fields: `is_premium` (boolean), `premium_expires_at` (timestamptz) on users table
- API: `GET /api/profile`, `POST /api/premium/activate`, `POST /api/premium/restore`
- Monetization via RevenueCat: Banks 1-2 free, banks 3+ locked with paywall (£1.99/bank non-consumable, £4.99/month, £19.99/year subscriptions)
- Daily exam limit: 5 exams/day for free users, popup shown when limit reached
- Tester account (ryantrumpeter@icloud.com) bypasses all restrictions silently
- API: `GET /api/exams/today-count` returns count, isTester, isPremium
- Exam Predictor card (premium only) on bank selection: average score, predicted grade (Distinction/Merit/Pass/Fail), and trend arrow
- API: `GET /api/predictions` returns per-topic predictions (premium/tester only)

## IMPORTANT REMINDERS

- **When adding a new question bank, subject, or qualification**: You MUST update the non-consumable IAP pricing in App Store Connect and RevenueCat. Each new bank 3+ needs a corresponding product ID (`reviseuk_{topicId}_bank{N}` at £1.99) created in both App Store Connect and RevenueCat. Also update any related offerings/entitlements in the RevenueCat dashboard.
- **After ANY code changes to the app**: Remind the user to create a new build and submit it to the stores. Bump `version` in app.json, `buildNumber` (iOS), and `versionCode` (Android) before building. Current version: 1.0.1, buildNumber: 2, versionCode: 2.

## Exam Rules (apply to all topics)

- 20 questions per topic, multiple choice format
- 1 correct answer, 3 incorrect answers per question
- Questions randomized each attempt
- Learners can flag questions and return to them
- Free back/forward navigation between questions
- All questions must be answered before submitting
- Summary page shows ALL answers (correct and incorrect) for revision
- Incorrect answers show the correct answer alongside
- Score shown as percentage with pass (70%) / fail indication
- Flag button placed below question text for visibility
- Question dot indicators: red (#E54D4D) = unanswered, green (#2CB67D) = answered, amber (#F5A623) = flagged, subject color = current question
- Score badges on qualification/bank selection: green (#2CB67D) for up to 99%, gold (#D4A843) for 100%

## Subjects

### Construction (blue #2A6FDB)
- Level 1 Health and Safety within a Construction Environment (200 questions, 4 banks of 50, AC-grouped)

### CITB (CSCS Card) Preparation (orange #E67E22)
- Operatives Test (300 questions, 6 banks of 50, AC-grouped)

### Health and Safety (purple #8B5CF6)
- Level 2 Manual Handling (80 questions, 4 banks of 20, AC-grouped)
- Level 2 COSHH (80 questions, 4 banks of 20, AC-grouped)
- Level 2 Risk Assessment (40 questions, 2 banks of 20, AC-grouped)
- Level 2 Retrofit (200 questions, 4 banks of 50, AC-grouped)

### First Aid (green #2CB67D)
- Level 3 Emergency First Aid at Work - EFAW (80 questions, 4 banks of 20, AC-grouped)
- Level 3 Emergency Paediatric First Aid - EPFA (80 questions, 4 banks of 20, AC-grouped)
- Level 3 First Aid at Work - FAW (160 questions, 4 banks of 40, AC-grouped)
- Level 3 Paediatric First Aid - PFA (160 questions, 4 banks of 40, AC-grouped)

### Water Safety (sky blue #0EA5E9)
- Level 3 UK National Pool Lifeguard (200 questions, 4 banks of 50, AC-grouped)

## Notifications

- Local scheduled notifications via expo-notifications (no server needed)
- Two daily motivational reminders: 8am morning and 6pm evening
- 10 unique morning messages and 10 unique evening messages, randomly rotated on each app launch
- Permission requested during onboarding (step 2, after accessibility) and togglable in profile
- Toggle in profile's Accessibility section (gold toggle for notifications, green for dyslexia)
- AsyncStorage persistence with OS permission sync — if user revokes in device settings, toggle auto-disables
- Targeted cancellation by notification ID (morning-reminder, evening-reminder) — doesn't affect other notifications
- lib/notifications.ts contains all notification logic

## User Preferences

- Always prompt the user for the qualification level (e.g., Level 2, Level 3) if not provided when adding a new topic
- Always ensure correct answers are evenly distributed across A, B, C, D (25% each) when adding new questions or topics

## Design Rules

- Subject screens use standard description: "Essential practice for [Subject] exams. Simply choose the qualification you are taking and start revising."
- Qualifications ordered by level first, then alphabetically within level
- Terminology: "qualifications" not "topics" on subject screens
- Auth back buttons use router.replace("/(auth)/welcome")
- Session cookies: secure: false for Replit proxy compatibility
- AdMob banner ads at bottom of every screen; placeholder shown on web
- AdMob App ID: ca-app-pub-1393056558406900~8541178145
- AdMob components: components/AdBanner.tsx (banner), lib/interstitial-ad.ts (interstitial)

## App Store Readiness

- **eas.json**: EAS Build config with development, preview (APK/simulator), and production (AAB/iOS) profiles
- **app.json**: Android versionCode, iOS buildNumber, permissions (NOTIFICATIONS, INTERNET, ACCESS_NETWORK_STATE, CAMERA, READ_MEDIA_IMAGES), package app.replit.reviseuk
- **Privacy Policy**: In-app screen at /privacy-policy (app/privacy-policy.tsx) + web page at backend /privacy-policy
- **Terms of Service**: In-app screen at /terms (app/terms.tsx) + web page at backend /terms
- **Legal section**: Visible in profile screen with links to both Privacy Policy and Terms
- **Version display**: "Revise UK v1.0.0" shown at bottom of profile
- iOS infoPlist: Camera and photo library usage descriptions
- expo-image-picker plugin: Camera and photo permissions configured
- To build Android: `eas build --platform android`
- To build iOS: `eas build --platform ios`
- To submit: `eas submit --platform android` or `eas submit --platform ios`
- **Note**: app.json extra.eas.projectId and owner must be filled in after running `eas build:configure`
- **Note**: eas.json submit.production.ios fields (appleId, ascAppId, appleTeamId) must be filled for App Store submission

## Workflows

- `Start Frontend`: `npm run expo:dev` (port 8081)
- `Start Backend`: `npm run server:dev` (port 5000)
