# Revise UK

A professional exam revision mobile app for iOS and Android built with Expo Router.

## Stack

- **Frontend**: Expo Router (React Native), TypeScript
- **Backend**: Express.js (TypeScript)
- **State**: AsyncStorage + React Query
- **Fonts**: Outfit (Google Fonts via @expo-google-fonts/outfit)
- **Animations**: react-native-reanimated
- **UI**: expo-linear-gradient, @expo/vector-icons (Ionicons, MaterialCommunityIcons)

## Theme

Dark navy (`#0A1628`) primary background with gold (`#D4A843`) accent. Light mode uses off-white with navy accents.

## Structure

```
app/
  _layout.tsx          # Root layout - loads Outfit font, QueryClient, GestureHandler
  index.tsx            # Home screen - subject grid, streak card, CTA
server/
  index.ts             # Express server (port 5000)
  routes.ts            # API routes
constants/
  colors.ts            # Dark/light color tokens
```

## Features

- Opening home screen with subject grid (GCSE/A-Level subjects)
- Streak & stats card
- Animated entrance with react-native-reanimated
- Dark & light mode support
- Professional Outfit font family
- "Start Revising" CTA button

## Workflows

- `Start Frontend`: `npm run expo:dev` (port 8081)
- `Start Backend`: `npm run server:dev` (port 5000)
