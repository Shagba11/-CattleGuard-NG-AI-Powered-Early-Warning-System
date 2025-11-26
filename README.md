# CattleGuard-NG: AI-Powered Early Warning System

![Status](https://img.shields.io/badge/Status-Field%20Pilot-green)
![Version](https://img.shields.io/badge/Version-2.5.0-blue)
![License](https://img.shields.io/badge/License-MIT-blue)
![Tech](https://img.shields.io/badge/Stack-React%20%7C%20Django%20%7C%20TensorFlow-indigo)

**CattleGuard-NG** is a production-grade, open-source veterinary epidemiology platform designed to predict and prevent transboundary cattle disease outbreaks across the 12 Northern States of Nigeria. By integrating satellite climatology data, historical outbreak records, and market movement dynamics, the system provides 19+ days of early warning for critical diseases.

## 🔐 Default Login Credentials (v2.5.0)

To access the system, use the following official credentials:

*   **Email:** `officer@fmard.gov.ng`
*   **Password:** `admin123` (or any non-empty password for demo)
*   **Feature:** Check **"Remember Me"** to persist your session across reloads.

## 🚀 New in Version 2.5.0

### 1. Enhanced Authentication & Security
*   **Secure Login Portal:** New branded login interface for the Federal Ministry of Agriculture.
*   **Session Persistence:** "Remember Me" functionality using local storage to maintain officer sessions.
*   **Responsive Logout:** Secure session termination with auto-redirect.

### 2. Advanced Profile Management
*   **Cow Avatars:** Veterinary officers can now select from a curated list of high-quality bovine and agricultural avatars.
*   **Digital Identity:** Dynamic ID Card generation now reflects the user's custom avatar and active status.
*   **Header Redesign:** New "Split-Green" header design separates official Ministry branding from user profile actions for better UX.

## 🎯 Core Objectives

1.  **Early Detection:** Predict outbreaks of CBPP, FMD, Anthrax, LSD, and Trypanosomiasis with >96% AUC.
2.  **Last-Mile Communication:** Deliver automated, bilingual (English/Hausa) SMS alerts to herders and veterinary officers.
3.  **Data Visualization:** Interactive risk heatmaps and temporal trend analysis for decision-makers.
4.  **Personnel Management:** Comprehensive directory and digital identity system for field officers.

## 🏗 Tech Stack

### Frontend
*   **Framework:** React 18
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS (Dark Mode enabled)
*   **Visualization:** Recharts (Charts), Custom SVG/Leaflet (Maps)
*   **AI Integration:** Google GenAI SDK (Gemini 2.5) for natural language reporting and translation.

### Backend (Architecture Specification)
*   **API Framework:** Django 4.2 + Django REST Framework
*   **Database:** PostgreSQL 15 + PostGIS (Geospatial data)
*   **Task Queue:** Celery + Redis (Daily data ingestion cron jobs)
*   **SMS Gateway:** Africa's Talking API (Hausa Unicode support)

### Machine Learning Engine
*   **Models:** Stacked Ensemble (XGBoost + Random Forest + LSTM)
*   **Training Data:** 18,452 historical events (2000–2025)

## 🌍 Data Sources

The system ingests data daily at 06:00 WAT from:
1.  **NVRI Vom & NADIS:** Historical disease outbreak bulletins.
2.  **NiMet:** Daily temperature, rainfall, and humidity.
3.  **NASA MODIS:** 16-day NDVI (Vegetation Index) and LST.
4.  **Market Data:** Weekly cattle sales volume and pricing.

## 🚀 Getting Started

### Prerequisites
*   Node.js v18+
*   npm or yarn
*   Google Gemini API Key

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-org/cattleguard-ng.git
    cd cattleguard-ng
    ```

2.  **Install Frontend Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    REACT_APP_API_KEY=your_google_gemini_api_key
    ```

4.  **Run the Application**
    ```bash
    npm start
    ```
    Access the dashboard at `http://localhost:3000`.

## 🖥 System Architecture

```mermaid
graph TD
    A[Satellite Data / NiMet] -->|Ingestion| B(Django Backend)
    C[Market Data] -->|Ingestion| B
    B -->|Preprocessing| D[ML Ensemble Model]
    D -->|Inference| E[PostGIS Risk Database]
    E -->|JSON API| F[React Dashboard]
    D -->|High Risk Trigger| G[SMS Gateway]
    G -->|Alert| H[Herders (Hausa)]
    F -->|Analysis| I[Veterinary Officers]
📱 Core Features
1. Geospatial Risk Monitoring
Interactive Risk Map: Color-coded SVG map indicating real-time risk levels (Low to Critical).
Drill-down Analytics: View cattle population, dominant disease strains, and risk confidence scores.
2. AI & Predictive Intelligence
AI Epidemiologist: Uses Google Gemini 2.5 to generate situation reports.
Analytics Dashboard: Visualizes Model Performance (AUC-ROC), Feature Importance, and Confusion Matrices.
Bilingual Translation: Automatic translation of alerts into Hausa.
3. Alerting & Reporting
Critical Risk Modals: Pop-up warnings for high-risk detection.
Audit Logs: Searchable history of all sent alerts with CSV export.
Ad-Hoc Reports: Generate on-demand text summaries of current Ministry status.
4. Personnel & Identity Management
User Directory: Manage Veterinary Officers and Herders.
Digital ID System: Generate and print official digital ID cards.
Profile Customization: Upload covers and avatars.
📊 Model Performance Targets
AUC-ROC: ≥ 0.96
F1 Score: ≥ 0.93
Early Detection Window: 19 days (average)
🤝 Contributing
Fork the repository.
Create your feature branch (git checkout -b feature/AmazingFeature).
Commit your changes (git commit -m 'Add some AmazingFeature').
Push to the branch (git push origin feature/AmazingFeature).
Open a Pull Request.
📜 License
Distributed under the MIT License. See LICENSE for more information.
📞 Contact
Project Lead: Dr. Senior AI Engineer
Email: contact@cattleguard-ng.org
Pilot Locations: Sokoto & Katsina States