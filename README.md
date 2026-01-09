<p align="center">
  <img src="assets/icon.png" alt="GestionOrdonnances Logo" width="120" height="120"/>
</p>

<h1 align="center">💊 GestionOrdonnances</h1>

<p align="center">
  <strong>A comprehensive mobile application for prescription management and pharmacy services</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-54.0.25-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/Platform-iOS%20%7C%20Android%20%7C%20Web-green?style=for-the-badge" alt="Platform"/>
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge" alt="Version"/>
</p>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Integration](#-api-integration)
- [Test Accounts](#-test-accounts)
- [Building for Production](#-building-for-production)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**GestionOrdonnances** (Prescription Management) is a modern, cross-platform mobile application built with React Native and Expo. It streamlines the prescription-to-pharmacy workflow by connecting patients with pharmacists, enabling digital prescription management, order tracking, and AI-powered medical assistance.

The application serves two primary user roles:

- **Patients**: View prescriptions, place orders, track deliveries, and get AI health assistance
- **Pharmacists**: Manage orders, control medication inventory, and process prescriptions

---

## ✨ Features

### 👤 Patient Features

| Feature                        | Description                                                             |
| ------------------------------ | ----------------------------------------------------------------------- |
| 📄 **Prescription Management** | View all prescriptions with detailed medication lists                   |
| 🛒 **Order Creation**          | Create orders from prescriptions with pharmacy selection                |
| 📦 **Order Tracking**          | Real-time order status tracking (pending, processing, ready, delivered) |
| 🤖 **MediBot AI Assistant**    | AI-powered chatbot for health queries and medical triage                |
| 🏠 **Delivery Address**        | Save and manage delivery addresses                                      |
| 📱 **Modern UI**               | Beautiful glassmorphism design with smooth animations                   |

### 💊 Pharmacist Features

| Feature                  | Description                                        |
| ------------------------ | -------------------------------------------------- |
| 📋 **Order Management**  | View and process incoming prescription orders      |
| ✅ **Order Validation**  | Validate, prepare, and update order statuses       |
| 📊 **Inventory Control** | Full CRUD operations for medication stock          |
| 📈 **Stock Tracking**    | Automatic stock deduction on order processing      |
| ⚠️ **Stock Alerts**      | Warnings for low stock and unavailable medications |
| 🤖 **MediBot Access**    | AI assistant for pharmaceutical queries            |

### 🤖 MediBot - AI Medical Assistant

- Real-time chat interface with animated character
- Intent classification for medical queries
- Medical triage capabilities
- Symptom analysis and recommendations
- Powered by a dedicated AI backend service

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER                        │
├─────────────────────────────────────────────────────────────────┤
│  Screens          │  Components       │  Navigation              │
│  ├─ Patient       │  ├─ Common        │  ├─ AppNavigator         │
│  │  ├─ Home       │  │  ├─ Card       │  ├─ AuthNavigator        │
│  │  ├─ Orders     │  │  ├─ Button     │  ├─ PatientNavigator     │
│  │  └─ Details    │  │  ├─ Input      │  └─ PharmacienNavigator  │
│  ├─ Pharmacist    │  │  └─ Badge      │                          │
│  └─ ChatBot       │  └─ Chatbot       │                          │
├─────────────────────────────────────────────────────────────────┤
│                         BUSINESS LAYER                           │
├─────────────────────────────────────────────────────────────────┤
│  Context (State Management)        │  Hooks                      │
│  ├─ AuthContext                    │  └─ useMediBot              │
│  ├─ OrdonnanceContext              │                             │
│  ├─ CommandeContext                │                             │
│  └─ MedicamentContext              │                             │
├─────────────────────────────────────────────────────────────────┤
│                          DATA LAYER                              │
├─────────────────────────────────────────────────────────────────┤
│  Services                          │  External APIs              │
│  ├─ auth.service                   │  └─ MediBot API             │
│  ├─ ordonnance.service             │      (Heroku)               │
│  ├─ commande.service               │                             │
│  ├─ medicament.service             │  Storage                    │
│  ├─ docteur.service                │  └─ AsyncStorage            │
│  ├─ validation.service             │                             │
│  └─ storage.service                │                             │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Core Technologies

| Technology           | Version | Purpose                            |
| -------------------- | ------- | ---------------------------------- |
| **React Native**     | 0.81.5  | Cross-platform mobile development  |
| **Expo**             | 54.0.25 | Development platform & build tools |
| **React**            | 19.1.0  | UI component library               |
| **React Navigation** | 6.x     | Navigation and routing             |

### State Management & Storage

| Technology            | Purpose                 |
| --------------------- | ----------------------- |
| **React Context API** | Global state management |
| **AsyncStorage**      | Local data persistence  |

### UI/UX Libraries

| Library                    | Purpose                        |
| -------------------------- | ------------------------------ |
| **Expo Linear Gradient**   | Beautiful gradient backgrounds |
| **Expo Blur**              | Glassmorphism effects          |
| **React Native Safe Area** | Safe area handling             |
| **React Native Screens**   | Optimized screen navigation    |

### Networking

| Library   | Purpose                   |
| --------- | ------------------------- |
| **Axios** | HTTP client for API calls |

### Build & Deploy

| Tool           | Purpose                        |
| -------------- | ------------------------------ |
| **EAS Build**  | Cloud builds for iOS & Android |
| **EAS Submit** | App store submissions          |

---

## 📁 Project Structure

```
GestionOrdonnances/
├── 📄 App.js                    # Application entry point
├── 📄 app.json                  # Expo configuration
├── 📄 eas.json                  # EAS Build configuration
├── 📄 package.json              # Dependencies and scripts
├── 📄 babel.config.js           # Babel configuration
│
├── 📁 assets/                   # Static assets (icons, splash)
│
└── 📁 src/
    ├── 📁 components/
    │   ├── 📁 chatbot/          # Chatbot UI components
    │   │   ├── ChatBotCharacter.js
    │   │   ├── ChatInput.js
    │   │   ├── ChatMessage.js
    │   │   └── FloatingChatButton.js
    │   │
    │   └── 📁 common/           # Reusable UI components
    │       ├── Badge.js
    │       ├── Button.js
    │       ├── Card.js
    │       ├── Input.js
    │       ├── MotiWrapper.js
    │       └── ScreenWrapper.js
    │
    ├── 📁 context/              # React Context providers
    │   ├── AuthContext.js       # Authentication state
    │   ├── CommandeContext.js   # Orders state
    │   ├── MedicamentContext.js # Medications state
    │   └── OrdonnanceContext.js # Prescriptions state
    │
    ├── 📁 hooks/                # Custom React hooks
    │   └── useMediBot.js        # Chatbot hook
    │
    ├── 📁 navigation/           # Navigation configuration
    │   ├── AppNavigator.js      # Root navigator
    │   ├── AuthNavigator.js     # Authentication flow
    │   ├── PatientNavigator.js  # Patient screens
    │   └── PharmacienNavigator.js # Pharmacist screens
    │
    ├── 📁 screens/              # Application screens
    │   ├── ChatBotScreen.js     # AI assistant screen
    │   ├── LandingScreen.js     # Welcome screen
    │   │
    │   ├── 📁 auth/
    │   │   └── LoginScreen.js   # Login screen
    │   │
    │   ├── 📁 patient/          # Patient screens
    │   │   ├── PatientHomeScreen.js
    │   │   ├── OrdonnanceDetailScreen.js
    │   │   ├── CommandeCreateScreen.js
    │   │   ├── CommandeListScreen.js
    │   │   └── CommandeDetailScreen.js
    │   │
    │   └── 📁 pharmacien/       # Pharmacist screens
    │       ├── PharmacienHomeScreen.js
    │       ├── PharmacienCommandeDetailScreen.js
    │       ├── MedicamentListScreen.js
    │       └── MedicamentFormScreen.js
    │
    ├── 📁 services/             # Business logic & API calls
    │   ├── auth.service.js      # Authentication service
    │   ├── commande.service.js  # Orders service
    │   ├── docteur.service.js   # Doctors service
    │   ├── medibot.js           # AI chatbot API service
    │   ├── medicament.service.js # Medications service
    │   ├── ordonnance.service.js # Prescriptions service
    │   ├── storage.service.js   # AsyncStorage wrapper
    │   └── validation.service.js # Form validation
    │
    └── 📁 theme/                # Design system
        └── colors.js            # Colors, gradients, shadows
```

---

## 🚀 Installation

### Prerequisites

- **Node.js** >= 18.x
- **npm** or **yarn**
- **Expo CLI** (installed globally or via npx)
- **iOS Simulator** (Mac only) or **Android Emulator**
- **Expo Go** app on physical device (optional)

### Step 1: Clone the Repository

```bash
git clone https://github.com/WAJDIBZ/GestionOrdonnances.git
cd GestionOrdonnances
```

### Step 2: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 3: Start the Development Server

```bash
# Start Expo development server
npm start
# or
npx expo start
```

### Step 4: Run on Platform

```bash
# iOS (Mac only)
npm run ios

# Android
npm run android

# Web
npm run web
```

---

## ⚙️ Configuration

### Environment Variables

The application currently uses hardcoded configuration. For production, consider creating an environment configuration:

```javascript
// config/env.js
export const API_CONFIG = {
  MEDIBOT_URL: "https://medibot-project-50583167a92e.herokuapp.com",
  TIMEOUT: 30000,
};
```

### EAS Build Configuration

The `eas.json` file contains build profiles:

| Profile       | Purpose                            | Output        |
| ------------- | ---------------------------------- | ------------- |
| `development` | Development builds with dev client | Internal      |
| `preview`     | Testing builds                     | APK (Android) |
| `production`  | Store-ready builds                 | AAB (Android) |

---

## 📱 Usage

### Authentication Flow

1. Launch the app
2. Enter credentials on the login screen
3. The app automatically routes based on user role

### Patient Workflow

```
1. 🏠 Home Screen → View prescriptions list
2. 📄 Tap prescription → View details & medications
3. 🛒 "Commander" → Select pharmacy & delivery address
4. 📦 Orders tab → Track order status
5. 🤖 Chat button → Access MediBot for health queries
```

### Pharmacist Workflow

```
1. 🏠 Home Screen → View incoming orders
2. 📋 Tap order → View patient & medication details
3. ✅ Process order → Update status (validate/prepare/ready)
4. 💊 Medications tab → Manage inventory
5. ➕ Add/Edit → CRUD operations on stock
```

---

## 🔌 API Integration

### MediBot AI Service

The application integrates with an external AI chatbot service:

```
Base URL: https://medibot-project-50583167a92e.herokuapp.com
```

#### Endpoints

| Endpoint      | Method | Description                       |
| ------------- | ------ | --------------------------------- |
| `/chat`       | POST   | Send message, receive AI response |
| `/nlp/intent` | POST   | Classify user intent              |
| `/triage`     | POST   | Perform medical triage            |

#### Request Example

```javascript
// Chat endpoint
POST /chat
{
  "message": "J'ai mal à la tête"
}

// Response
{
  "response_text": "Je suis désolé d'apprendre que vous avez mal à la tête...",
  "intent": "symptom_report",
  "triage": { ... }
}
```

---

## 🧪 Test Accounts

### Patient Accounts

| Email             | Password | Name           |
| ----------------- | -------- | -------------- |
| `wajdi@gmail.com` | `123`    | Wajdi Benzarti |
| `ahmed@gmail.com` | `123`    | Ahmed Trabelsi |
| `fatma@gmail.com` | `123`    | Fatma Ben Ali  |

### Pharmacist Account

| Email                 | Password | Name               |
| --------------------- | -------- | ------------------ |
| `nourchene@gmail.com` | `123`    | Pharmacie Centrale |

---

## 📦 Building for Production

### Using EAS Build

#### Prerequisites

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login
```

#### Build Commands

```bash
# Development build
eas build --profile development --platform android

# Preview APK
eas build --profile preview --platform android

# Production build (AAB for Play Store)
eas build --profile production --platform android

# iOS build (requires Apple Developer account)
eas build --profile production --platform ios
```

#### Submit to Stores

```bash
# Google Play Store
eas submit --platform android

# Apple App Store
eas submit --platform ios
```

---

## 🎨 Design System

### Color Palette

```javascript
Primary:     #667eea → #764ba2  (Purple gradient)
Secondary:   #11998e → #38ef7d  (Green gradient)
Success:     #10b981
Warning:     #f59e0b
Error:       #ef4444
Background:  #0f0c29 → #302b63 → #24243e (Dark gradient)
```

### UI Features

- 🌊 **Glassmorphism** - Frosted glass effect cards
- 🎨 **Gradients** - Beautiful linear gradients throughout
- ✨ **Animations** - Smooth transitions and micro-interactions
- 📱 **Responsive** - Adapts to all screen sizes
- 🌙 **Dark Theme** - Eye-friendly dark color scheme

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Code Style

- Use functional components with hooks
- Follow React Native best practices
- Maintain consistent file structure
- Add comments for complex logic

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Wajdi Benzarti** - _Initial work_ - [@WAJDIBZ](https://github.com/WAJDIBZ)

---

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) - Amazing development platform
- [React Navigation](https://reactnavigation.org/) - Navigation library
- [React Native](https://reactnative.dev/) - Mobile framework
- MediBot AI Service - Powering intelligent medical assistance

---

<p align="center">
  Made with ❤️ for better healthcare management
</p>

<p align="center">
  <a href="#-table-of-contents">⬆️ Back to Top</a>
</p>
