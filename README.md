# NeuroShield: Dual-Core Explainable AI Cybersecurity Platform

> **An Explainable Dual-Core AI Framework for Real-Time Attack Detection, Attack-Chain Correlation, and Predictive Threat Analysis in Industrial IoT (IIoT) & Smart Manufacturing (IT-OT) Environments.**

[![React](https://img.shields.io/badge/React-19.0-61dafb.svg?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646cff.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-000000.svg?logo=express&logoColor=white)](https://expressjs.com/)
[![Google Gemini](https://img.shields.io/badge/Gemini_API-Dual--Engine-4285f4.svg?logo=google&logoColor=white)](https://ai.google.dev/)

---

## 🛡️ Overview

**NeuroShield** is an advanced Security Operations Center (SOC) platform engineered specifically for IT-OT converged environments (smart manufacturing, SCADA/ICS networks, and edge gateways). It bridges high-throughput telemetry with deep interpretability (XAI) and generative intelligence.

### Key Capabilities
- **Engine A (CNN-LSTM):** Real-time spatial and temporal feature extraction from industrial network flow telemetry (detecting port scanning, connection floods, and protocol anomalies with 14ms latency).
- **Engine B (GraphShield GNN):** Graph Neural Network analyzing host-level execution trees, remote thread injection motifs, and lateral movement subgraphs (28ms latency).
- **Perturbation Trust Validation:** Real-time feature perturbation testing (verifying SHAP/LIME prediction flips and weeding out spurious correlations).
- **AI Incident Summarizer & SOC Co-Pilot:** Integrated Gemini 3.7 Flash models for automated executive incident narratives, MITRE ATT&CK for ICS correlation, and interactive OT containment advisories (IEC 62443 compliance).
- **Dynamic Live Telemetry:** Interactive topological radar maps, multi-stage attack timeline visualizers, and OT register state monitors (Modbus, S7Comm, PROFINET).

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS, Motion (Framer Motion), Recharts, Lucide Icons
- **Backend:** Express.js, `@google/genai` SDK, `tsx`
- **Build Tool:** Vite 6
- **Language:** TypeScript 5.8+

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Adityarade/NeuroShield.git
   cd NeuroShield
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env` and provide your Google Gemini API key:
   ```bash
   cp .env.example .env
   ```
   Edit `.env`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Launch the Unified Dev Server:**
   ```bash
   npm run dev
   ```
   Both the backend API and frontend Vite server will be available at:
   👉 **http://localhost:3000**

---

## 📡 API Endpoints

| Endpoint | Method | Description |
| :--- | :---: | :--- |
| `/api/health` | `GET` | System status, dual-core AI latency metrics & engine health |
| `/api/gemini/summarize-incident` | `POST` | AI-generated executive incident briefing and XAI breakdown |
| `/api/gemini/analyst-chat` | `POST` | Interactive OT/ICS SOC co-pilot assistant |
| `/api/gemini/containment-advisor`| `POST` | Automated safety and IEC 62443 compliance containment steps |

---

## 📁 Repository Structure

```
├── assets/                 # Brand assets and visual media
├── src/                    # Frontend React 19 application
│   ├── components/         # SOC widgets, XAI visualizers, attack graphs
│   ├── data/               # Mock telemetry and baseline datasets
│   ├── utils/              # Helper utilities and formatting
│   ├── App.tsx             # Main dashboard layout and state machine
│   ├── main.tsx            # Application entrypoint
│   └── types.ts            # TypeScript interfaces and telemetry types
├── server.ts               # Express backend & Vite middleware server
├── package.json            # Project dependencies and npm scripts
├── vite.config.ts          # Vite build configuration
├── tsconfig.json           # TypeScript configuration
└── Other Research/         # Research literature and reference papers
```

---

## 📜 Research & Documentation
This repository contains reference publications and project documentation covering explainable AI in industrial intrusion detection systems, contrastive autoencoders, and GNN-based anomaly detection.

---

## 📄 License
Licensed under the MIT License.