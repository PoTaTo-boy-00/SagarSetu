# 🌊 SagarSetu

**SagarSetu is a human-centric coastal companion platform, designed for zero-barrier citizen reporting and AI-powered hazard intelligence.**

Disaster apps often fail because they are used *only when it’s too late*.  
SagarSetu changes that by being a **daily utility for coastal communities**, ensuring familiarity and trust long before hazards strike.

---

## 📖 About The Project

SagarSetu empowers coastal citizens and authorities by combining:  
✅ Everyday coastal tools (tides, sea state, beach safety, community board)  
✅ Citizen sensor networks for hazard reporting  
✅ AI-driven hazard intelligence with explainability and trust  

The platform is enterprise-grade and integrates directly with India’s **INCOIS pipeline**, ensuring impact at a national scale.  

---

## ✨ Key Features

### 🌍 Tier 1: Human-Centric Design & Adoption
- **Daily Coastal Companion**  
  - Tide timings, sea state for fishermen, and beach safety status.  
  - A community notice board for non-emergency updates.  

- **Zero-Barrier Reporting**  
  - Icon-based reporting for clarity under stress.  
  - Multilingual support with voice notes and regional languages.  

---

### 🤖 Tier 2: AI-Powered Intelligence & Trust
- **Trust-Weighted Reports**  
  - AI assigns credibility scores based on reputation, consistency, and cross-verification.  

- **Dynamic Hotspot Visualization**  
  - GeoAI clusters reports & social chatter into live heatmaps.  

- **Natural Language Hazard Insights**  
  - RAG + Knowledge Graph chatbot:  
    > “Where are the top 3 hazard hotspots this week?”  

- **Explainable AI (XAI)**  
  - Every AI insight includes proof (citizen reports, satellite anomalies, social spikes).  

---

### 🏗️ Tier 3: Enterprise-Grade Foundation
- **Offline-First Reporting**  
  - Works without internet. Stores voice, photo & text reports until connectivity is restored.  

- **Seamless INCOIS Integration**  
  - APIs follow global standards (OGC, GeoJSON).  
  - Hotspot data plugs directly into INCOIS early-warning systems.  

---

## 🛠️ Tech Stack

| Area | Technologies |
|------|--------------|
| **Frontend** | Next.js · React · React Native |
| **Backend** | Node.js · FastAPI |
| **Database** | Supabase (Postgres) · SQLite |
| **Geospatial** | Leaflet |
| **Data & AI** | NumPy · Pandas · Scikit-learn · NLTK · PyTorch · Hugging Face · TensorFlow |
| **LLM & Automation** | OpenAI GPT-4o |
| **External APIs** | Weather API · INCOIS API · Copernicus · World Tides API |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)  
- npm or yarn  
- Git  

### Installation

1. **Clone the repo**
   ```sh
   git clone https://github.com/your-username/SagarSetu.git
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

### 🤝 Contributing

**Contributions make the community thrive!**
**If you’d like to improve SagarSetu:**

- Fork the repo

- Create your feature branch (git checkout -b feature/YourFeature)

- Commit changes (git commit -m 'Add feature')

- Push to branch (git push origin feature/YourFeature)

- Open a Pull Request

### 📜 License

Distributed under the MIT License.

### 🔥 With SagarSetu, coastal safety becomes part of everyday life — not just a last-minute response.
