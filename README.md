# SagarSetu

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**SagarSetu is a human-centric coastal companion platform, designed for zero-barrier citizen reporting and AI-powered hazard intelligence.**

The platform addresses a core problem with disaster-related applications: they are often not used until it is too late.  
By functioning as a daily utility for coastal communities, SagarSetu ensures high user adoption and familiarity before a hazard occurs.

---

## 📖 About The Project

SagarSetu is designed to be a reliable and accessible tool for both citizens and authorities.  
It empowers coastal communities by providing daily-value features while creating a network of citizen sensors for hazard reporting.  
The platform processes these reports using an AI-driven system to generate a trusted "ground truth layer" for decision-makers.  
The entire system is built as an enterprise-grade solution engineered to integrate directly with India's national INCOIS pipeline.

---

## ✨ Key Features

### Tier 1: Human-Centric Design & Adoption
* **Daily Coastal Companion**:
  * The platform is a daily utility for coastal communities.
  * It integrates features of daily value, such as local tide timings, sea state for fishermen, and beach safety status.
  * It includes a community notice board for non-emergency information.
* **Zero-Barrier Citizen Reporting**:
  * The reporting system is designed for speed and clarity under duress, removing language and literacy barriers.
  * Citizens can report hazards through a simple icon-based interface.
  * Reports can be submitted in regional languages or via voice notes.
  * The application will offer full multilingual support for major Indian coastal languages.

### Tier 2: AI-Powered Intelligence & Trust
* **Trust-Weighted Ground Truth**:
  * The system does not treat all citizen reports equally.
  * An AI assigns a trust score to every report to filter noise and prevent misinformation.
  * The credibility score is based on the reporter's reputation, consistency with nearby reports, and cross-verification with other signals.
* **Dynamic Hotspot Visualization**:
  * The platform uses GeoAI to dynamically cluster citizen reports and social media chatter into intuitive hotspots.
  * These hotspots evolve in real-time as new data becomes available.
  * The hotspots are displayed as interactive heatmaps on the main dashboard.
* **AI Chatbot for Natural Language Insights**:
  * A powerful AI chatbot allows non-technical officials to query hazard data using plain language.
  * It uses a Retrieval Augmented Generation (RAG) model to fetch data and a Knowledge Graph to provide structured answers.
  * Users can ask questions like, "Where are the top 3 hazard hotspots this week?"
* **Hazard Intelligence with Explainable AI (XAI)**:
  * The AI provides proof for its answers, avoiding a "black box" approach.
  * Every insight comes with a clear evidence trail, for example:  
    *_"Hotspot detected because of 17 citizen reports, a 230% spike in Twitter mentions, and a matching satellite anomaly."_  
  * Transparency is ensured using XAI techniques like SHAP.

### Tier 3: Enterprise-Grade Technical Foundation
* **"Always-On" Reporting with Offline-First Capability**:
  * The citizen reporting app is designed to work perfectly without an internet connection.
  * Reports, including voice notes and photos, are stored locally on the device.
  * The app automatically syncs the data when connectivity is restored.
* **Seamless Integration with the National INCOIS Pipeline**:
  * The platform is built to plug directly into India's national early warning ecosystem managed by INCOIS.
  * APIs are compliant with global geospatial data standards like OGC and GeoJSON.
  * This allows INCOIS to pull verified hotspot data directly into their existing systems and dashboards.

---

## 🛠️ Built With

This project is powered by a modern, robust technology stack:

| Area                          | Technologies                                        |
| ----------------------------- | --------------------------------------------------- |
| **Frontend** | `Next.js`, `React`, `React Native`                  |
| **Backend** | `Node.js`, `FastAPI`                                |
| **Database** | `Supabase (PostgreSQL)`, `SQLite`                   |
| **Maps & Geospatial** | `Leaflet`                                           |
| **Data Analysis** | `NumPy`, `Pandas`                                   |
| **Machine Learning & AI** | `Scikit-learn`, `NLTK`, `PyTorch`, `Hugging Face`, `TensorFlow` |
| **Automation & LLM** | `OpenAI GPT-4o`                                     |
| **External APIs** | `Weather API`, `INCOIS API`, `Copernicus`, `World Tides API` |

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have the following installed on your machine:
* Node.js (v18 or later)
* npm or yarn
* Git

### Installation

1. **Clone the repository**
   ```sh
   git clone https://github.com/your-username/SagarSetu.git
   Navigate to the project directory
    cd SagarSetu
2. **Install dependencies**
    ```sh
    npm install
3. **Set up environment variables**
   Create a .env file in the root directory and add your keys:
   ```sh
   # Supabase
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # Other API Keys
    WEATHER_API_KEY=your_weather_api_key
    OPENAI_API_KEY=your_openai_api_key

    
### Running the App
Start the development server:
  ```sh
    npm run dev
```
The app will be available at:
👉 http://localhost:3000
