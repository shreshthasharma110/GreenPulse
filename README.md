# 🌿 GreenPulse — Smart Rural Microgrid Operations Platform
### Smart India Hackathon (SIH) | Problem Statement Code: **TTS25-20**
**Context**: OREDA (Odisha Renewable Energy Development Agency) & Department of Energy, Government of Odisha

---

## 📖 Executive Summary

**GreenPulse** is a clean, low-literacy-friendly, intelligent rural microgrid oversight and operations web platform prototype tailored for Odisha's remote tribal and rural solar electrification installations. 

Built with **React, Vite, Tailwind CSS, Recharts, and `react-i18next`**, GreenPulse simplifies microgrid management into **plain-language cards**, **non-alarmist statistical anomaly detection**, and **actionable 24-hour predictive dispatch rules**.

---

## 🌟 Key Capabilities & Innovation

- **📱 Low-Literacy Plain-Language First Cards**:
  - Replaces complex raw data tables with intuitive visual dials: ☀️ **Solar Generation (kW)**, 💡 **Village Consumption (kW)**, and 🔋 **Battery Storage (%)**.
  - Health status indicator badges: **🟢 Working Normal (ଭଲ ଚାଲୁଛି)**, **🟡 Needs Attention (ଯାଞ୍ଚ ଦରକାର)**, **🔴 Action Required (ସମସ୍ୟା ଅଛି)**.
  - Expandable **"🔧 For Technicians / ବୈଷୟିକ ତଥ୍ୟ"** drawer for AC/DC voltages, current, inverter efficiency, and circuit breakers.

- **🔮 Actionable Predictive Advisory Card**:
  - Plain-language operator prompt: *"Tomorrow evening will need more power — keep battery above 35% before 6 PM."*
  - Interactive toggle revealing a 24-hour projected generation vs load demand Recharts curve.

- **⚡ Statistical Anomaly Detection & Non-Claims Phrasing**:
  - Compares real-time telemetry against a 7-day rolling hourly operating baseline (mean ± 1.5 sigma).
  - Strictly adheres to non-claims phrasing: *"System detected behavior different from historical pattern"*.

- **📋 Automated Maintenance Ticket Lifecycle**:
  - Automatic work order dispatch with **Asset ID** (`Solar Unit #024`), **Location**, **Priority**, and **Days Since Last Service**.
  - Technician assignment (e.g. Er. Subhalaxmi Rout) and one-click resolution workflow.

- **🗺️ Interactive Odisha District Cartography**:
  - Stylized interactive SVG map of Odisha with clickable pins for **Mayurbhanj, Sundargarh, Keonjhar, Kalahandi, and Koraput** that dynamically filter fleet metrics.

- **🌐 Multi-Language Localization (`react-i18next`) & Voice**:
  - Instant toggle between **English**, **ଓଡ଼ିଆ (Odia)**, and **हिन्दी (Hindi)**.
  - Built-in **"🔊 Voice"** button using the Web Speech API to read alerts aloud to rural operators.

---

## 🏗️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 18 + Vite |
| **Styling & Theme** | Tailwind CSS (Deep Slate Glassmorphism / Aesthetic Dark) |
| **Data Visualization** | Recharts (Responsive Area, Line & Composed Charts) |
| **Localization** | `i18next` + `react-i18next` |
| **Icons & UI** | Lucide React |
| **State Management** | React Context API (`MicrogridContext`) |
| **Simulation Engine** | In-Memory Odisha Fleet Telemetry Loop + Statistical Baseline Evaluator |

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- Node.js (v18 or newer)
- npm or yarn

### 1. Clone or Navigate to Project
```bash
cd greenpulse
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Local Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser!

### 4. Build for Production
```bash
npm run build
```

---

## ☁️ Deployment Guides

### Option 1: Deploy to Vercel (Recommended — 1 Minute)
1. Install the Vercel CLI (or connect your GitHub repository to [Vercel](https://vercel.com)):
   ```bash
   npx vercel
   ```
2. Follow the prompt (accept defaults). Vercel will automatically read `vercel.json` and deploy.

### Option 2: Deploy to Netlify
1. Run:
   ```bash
   npx netlify deploy --prod
   ```
2. Netlify will read `netlify.toml` and host the `dist/` directory with full client-side routing.

### Option 3: GitHub Pages
1. Push this repository to GitHub.
2. In GitHub repository settings -> **Pages** -> Build from **GitHub Actions**.

---

## 📁 Repository File Structure

```
greenpulse/
├── .github/workflows/deploy.yml  # GitHub Actions CI/CD Pipeline
├── public/                       # Static public assets
├── src/
│   ├── components/               # UI components
│   │   ├── AnomalyIntelligenceView.jsx
│   │   ├── AuditReportModal.jsx
│   │   ├── ExecutiveOverview.jsx
│   │   ├── ForecastCard.jsx
│   │   ├── Header.jsx
│   │   ├── JudgeDemoBar.jsx
│   │   ├── MaintenanceDesk.jsx
│   │   ├── NavigationTabs.jsx
│   │   ├── OdishaMap.jsx
│   │   ├── PlainLanguageSiteCard.jsx
│   │   ├── PredictiveDispatchView.jsx
│   │   └── SiteDetailView.jsx
│   ├── context/                  # Global Microgrid state provider
│   │   └── MicrogridContext.jsx
│   ├── data/                     # 5 Odisha OREDA sites metadata
│   │   └── odishaMicrogrids.js
│   ├── i18n/                     # Localization files
│   │   ├── i18n.js
│   │   └── locales/              # en.json, or.json, hi.json
│   ├── services/                 # Physics & statistical anomaly engines
│   │   ├── anomalyEngine.js
│   │   └── maintenanceService.js
│   ├── App.jsx
│   ├── index.css                 # Aesthetic dark glass theme styles
│   └── main.jsx
├── index.html
├── netlify.toml                  # Netlify deployment configuration
├── vercel.json                   # Vercel deployment configuration
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🏆 Hackathon Demonstration Flow (3 Minutes)

1. **Language & District Fleet**: Switch language to **ଓଡ଼ିଆ (Odia)** to display regional inclusivity.
2. **Plain-Language Site Cards**: Show solar, village power, and battery levels for the 5 OREDA microgrids.
3. **Forecasting**: Demonstrate the **"Tomorrow evening..."** advisory rule and the 24-hour projected curve.
4. **1-Click Anomaly Trigger**: In the demo bar, click **"⚡ Solar Unit #024 Drop (-48%)"**.
5. **Non-Claims Alert & Auto-Ticket**: Observe the plain-language alert, open the **Maintenance Desk**, assign **Er. Subhalaxmi Rout**, and resolve the ticket.
6. **Odisha Map**: Filter sites using the interactive state map pins.

---

**Developed for Smart India Hackathon 2026** • Designed for Odisha Renewable Energy Development Agency (OREDA).
