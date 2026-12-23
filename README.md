# SaidGently — Voice-Driven Reminder Companion

SaidGently is a calm, voice-first reminder companion designed to provide mindful, human support without the anxiety, streaks, or overwhelming complexity of conventional to-do apps. The brand book is `brand/saidgently-brand-guidelines.html`. It features natural spoken reminders with distinct personalities, hands-free voice commands, personal voice memos as alarms, ambient focus soundscapes, and full multi-language support across 5 languages.

---

## 🌟 Key Features

1. **Warm Human Voice Personalities**:
   - 5 distinct characters: **Cocoa** (Warm calm female), **Oak** (Deep smooth male), **Skye** (Bright airy female), **Cedar** (Bold brisk male), **Willow** (Soft mellow female).
   - Conversational perspective shifting: Automatically translates first-person reminders (*"Call my babe"*) into natural second-person address (*"Hey, you wanted to call your babe"*).
   - Native Android Text-to-Speech integration mapping exact male and female device voices.
2. **Interactive Hands-Free Voice Takeover**:
   - Spoken delivery at the exact scheduled moment.
   - Listens hands-free for spoken commands: **"Done"**, **"Snooze [1–10 minutes / 30m / 1h]"**, or **"Not today"**.
3. **Personal Audio Memos as Alarms**:
   - Record custom voice clips attached to reminders (e.g. from loved ones, family, or your own voice).
4. **Exact Mobile Alarms**:
   - Powered by Capacitor LocalNotifications with `allowWhileIdle: true` and `USE_EXACT_ALARM` / `SCHEDULE_EXACT_ALARM` so reminders wake the device and alert on time even in Doze mode.
5. **Zen Focus Mode & Ambient Soundscapes**:
   - Web Audio synthesized ambient sounds: **Brown Noise**, **Gentle Rain**, and **Lofi Stream** with a built-in focus timer.
6. **Weekly Reflection**:
   - Spoken audio review celebrating weekly wins and completed intentions.
7. **Multi-Language Support**:
   - Fully translated and voice-enabled in **English (en)**, **Spanish (es)**, **French (fr)**, **German (de)**, and **Portuguese (pt)**.
8. **13 Calibrated Themes & Auto Mode**:
   - Accessible WCAG-compliant color palettes with dynamic device theme tracking.

---

## 📂 Project Structure

```
Recall/
├── app/
│   ├── app.js               # Core application logic (state, routing, audio, TTS, speech recognition, UI rendering)
│   ├── app.css              # Design system, mobile layouts, responsive typography, theme tokens
│   ├── index.html           # HTML5 shell and stage container
│   ├── reicon-icons.js      # Clean SVG icon system (outline and filled variants)
│   ├── manifest.webmanifest # PWA configuration
│   ├── sw.js                # Service Worker for offline capability and background notification clicks
│   └── icons/               # App icons across all standard dimensions (192px, 512px, etc.)
├── assets/
│   └── icons/               # Source SVG and design assets
├── scripts/
│   └── prepare-android.py   # Android native manifest patcher (exact alarms, speech queries, mipmap icons)
├── .github/
│   └── workflows/
│       └── build-apk.yml    # Automated CI/CD pipeline compiling debug SaidGently.apk on every push
├── capacitor.config.json    # Capacitor configuration
├── package.json             # NPM dependencies & Capacitor plugins
├── serve.js                 # Local static HTTP server with automatic port discovery
├── test-app-features.js     # Comprehensive test suite covering UI, contrast, NLP, voice & permissions
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- For Android builds: Java JDK 17, Android SDK / Android Studio, Python 3 (with `Pillow`)

### 1. Run Locally in Browser
```bash
# Install dependencies
npm install

# Start local dev server
npm start
# or: node serve.js
```
Open the printed URL (typically `http://localhost:3000`) in your web browser.

### 2. Run Test Suite
```bash
node test-app-features.js
```
Validates:
- 13 theme WCAG contrast ratios
- Icon geometries & filled/outline states
- Bottom navigation visibility & subpage routing
- Natural language schedule parsing & snooze voice parsing
- Multilingual translations across all 5 languages
- Android native exact alarm & permission bindings
- Native TTS pre-warming & voice resolution

### 3. Build Android APK Locally
```bash
# Sync web assets to Android native project
npx cap add android # (first time only)
npx cap sync android

# Patch AndroidManifest with exact alarm & speech queries, and generate adaptive icons
python scripts/prepare-android.py

# Build APK using Gradle
cd android
./gradlew assembleDebug
```
The output APK will be generated at:
`android/app/build/outputs/apk/debug/SaidGently-debug.apk`

---

## 🤖 Guide for Future AI Assistants & Developers

When working on this codebase:
- **Zero Framework Footprint**: The application intentionally uses high-performance Vanilla JavaScript without React, Vue, or Webpack overhead. Keep code modular, fast, and self-contained within `app/app.js`.
- **Translations (`UI_STRINGS` & `SPEECH_PHRASES`)**: Any new user-facing text or spoken prompts must be added to all 5 languages (`en`, `es`, `fr`, `de`, `pt`).
- **Capacitor Android Plugins**: Native mobile capabilities rely on:
  - `@capacitor/local-notifications` for exact system alarms (`scheduleNativeReminder`).
  - `@capacitor-community/text-to-speech` for native TTS voice synthesis (`speech.say`).
  - `@capacitor-community/speech-recognition` for hands-free voice commands & dictation (`startDictation`, `startActiveVoiceListener`).
- **Always Run Tests**: Verify your changes pass all 40 test suites in `test-app-features.js` before deploying:
  ```bash
  node test-app-features.js
  ```
