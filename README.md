# SkillBridge — React Native (Expo Go)

A full mobile app matching the SkillBridge Platform Engagement Flow design.

## 📱 Screens
- **Home (Task Hub)** — Posted tasks with progress, completed tasks with scores
- **Search** — Filter tasks by category, search by name/company
- **Portfolio** — Skill levels, completed projects with evaluation scores
- **Profile** — User stats, bio, settings menu
- **Task Detail** — Full task info, apply button

## 🚀 Setup & Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Expo
```bash
npx expo start
```

### 3. Open in Expo Go
- Install **Expo Go** on your phone (iOS or Android)
- Scan the QR code shown in the terminal or browser

## 🎨 Design System
| Token        | Value     |
|-------------|-----------|
| Purple      | `#7C3AED` |
| Gold/Amber  | `#F59E0B` |
| Dark        | `#1F1240` |
| Background  | `#F9FAFB` |

## 📁 File Structure
```
SkillBridgeApp/
├── App.js                    # Navigation root
├── app.json                  # Expo config
├── package.json
├── babel.config.js
└── screens/
    ├── HomeScreen.js         # Task Hub
    ├── TaskDetailScreen.js   # Task detail + apply
    ├── SearchScreen.js       # Browse & filter
    ├── PortfolioScreen.js    # Portfolio & skills
    └── ProfileScreen.js      # Profile & settings
```
