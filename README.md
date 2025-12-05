# ⏸️ InnerPause

**Reflect once a day**

A mindful mobile app for daily deep reflection and mental wellness. One meaningful question per day, space to write your thoughts, and tools to support your mental health journey.

![React Native](https://img.shields.io/badge/React%20Native-0.81-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 📝 Daily Reflection
- **One meaningful prompt per day** — Thoughtfully curated questions for genuine introspection
- **230+ deep questions** — Topics include self-understanding, anxiety, depression, relationships, purpose
- **Private journal** — Write, edit, and review past reflections

### 💚 Mental Wellness Tools
- **Daily check-in** — Track your mood and practice gratitude
- **Breathing exercises** — 4-7-8, Box Breathing, Relaxing Breath with animated guide
- **Grounding techniques** — 5-4-3-2-1, Body Scan, Safe Place Visualization
- **Crisis resources** — Helplines and support information

### 🔐 Privacy & Personalization
- **User profiles** — Personalized experience with your name
- **Optional PIN protection** — Keep your journal private
- **Offline-first** — All data stored locally on your device
- **6 beautiful themes** — Twilight, Aurora, Sunset, Ocean, Lavender, Zen

## 📱 Screenshots

*Beautiful gradient backgrounds with glassmorphism cards and mindful typography*

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- Expo Go app on your phone

### Installation

```bash
cd /home/hp/Documents/Voicetonote
npm install
npx expo start
```

Scan the QR code with **Expo Go** app on your phone.

## 📦 Building for Production

### Generate Android APK

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

### Local APK Build

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
# APK → android/app/build/outputs/apk/release/
```

## 📁 Project Structure

```
Voicetonote/
├── App.js                          # Main entry with auth flow
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
└── src/
    ├── components/
    │   └── PromptCard.jsx          # Prompt display card
    ├── screens/
    │   ├── WelcomeScreen.jsx       # Onboarding flow
    │   ├── LockScreen.jsx          # PIN entry
    │   ├── HomeScreen.jsx          # Main dashboard
    │   ├── JournalScreen.jsx       # Write reflections
    │   ├── HistoryScreen.jsx       # Past entries
    │   ├── MoodScreen.jsx          # Daily check-in
    │   ├── BreathingScreen.jsx     # Breathing exercises
    │   ├── GroundingScreen.jsx     # Grounding techniques
    │   ├── ResourcesScreen.jsx     # Crisis support
    │   └── ProfileScreen.jsx       # User settings
    ├── data/
    │   ├── prompts.js              # 200+ reflection prompts
    │   └── wellness.js             # Mental health content
    ├── theme/
    │   └── colors.js               # 6 color themes
    └── storage.js                  # AsyncStorage utilities
```

## 🎨 Themes

| Theme | Colors |
|-------|--------|
| Twilight Forest | Deep purple gradients |
| Aurora | Emerald green northern lights |
| Sunset Calm | Warm orange-pink horizon |
| Midnight Ocean | Deep blue cyan waves |
| Lavender Dream | Soft purple ambiance |
| Zen Garden | Light minimalist cream |

## 🛠️ Tech Stack

- **React Native** — Cross-platform mobile
- **Expo SDK 54** — Development toolchain
- **AsyncStorage** — Persistent local storage
- **React Navigation 7** — Screen navigation
- **expo-linear-gradient** — Beautiful backgrounds
- **date-fns** — Date formatting

## 💜 Mental Health Notice

This app is designed to complement, not replace, professional mental health care. If you're struggling, please reach out to a therapist, counselor, or crisis helpline.

**Crisis Resources:**
- 🇺🇸 National Suicide Prevention: **988**
- 🇮🇳 iCall: **9152987821**
- 🌍 International: [IASP Crisis Centres](https://www.iasp.info/resources/Crisis_Centres/)

## 📄 License

MIT License — feel free to use, modify, and share.

---

*"The unexamined life is not worth living."* — Socrates

**InnerPause** — Take a moment. Reflect. Grow. 🌿
