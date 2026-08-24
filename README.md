# AgentGrowth — AI-Native Commerce & Autonomous Product Research Engine

**AgentGrowth** is a production-ready, AI-native agentic commerce and product evaluation platform. It transforms natural language shopping intent into rigorous, multi-dimensional product recommendations grounded with real-time merchant pricing, constraint verification, trade-off matrices, and continuous price watch monitors.

---

## 🚀 Key Features

### 1. 🔍 Autonomous Live Product Research & Grounding
- **Real-Time Web Grounding**: Leverages Google Gemini with live Google Search grounding to retrieve current market prices, availability, and merchant specs across Amazon India, Flipkart, Google Shopping, and direct OEM channels.
- **Universal Multi-Category Support**: Dynamic evaluation engines for **Smartphones, Laptops, Cameras, Headphones, Monitors, Tablets, Smartwatches**, and general consumer electronics.
- **Strict Constraint Enforcement**: Deterministic budget filtering ensures no candidate exceeds the specified ceiling (e.g. *"under ₹70,000"*, *"under $800"*).

### 2. 🧠 Multi-Dimensional Trade-off & Scoring Matrix
- **Weighted Multi-Factor Scoring**: Evaluates items across category-specific metrics (e.g., sensor format, thermal efficiency, battery endurance, display color fidelity, build ergonomics, and value-for-money).
- **Nuanced Trade-Off Analysis**: Highlights precise pros, cons, target personas, and compromise warnings (e.g. *"Great performance but plastic chassis"*).

### 3. ⚖️ Interactive Comparison & Product Deep-Dive
- Side-by-side spec comparison table with winner highlights.
- Visual attribute radar and dimension breakdown cards.
- Verified merchant lookup links for direct authentic purchasing.

### 4. ⏱️ Active Price Watchers & Agent Activity Log
- Track price drops and target-price alerts.
- Live pipeline audit trail showing intent extraction, search queries executed, candidate retrieval, constraint validation, and confidence scores.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Tailwind CSS, Lucide React, Motion |
| **Backend** | Node.js, Express, TypeScript, `tsx`, `esbuild` |
| **AI & Grounding** | `@google/genai` (Gemini Flash with Google Search Grounding) |
| **Deployment** | Vercel Serverless (`@vercel/node`), Google Cloud Run, Docker |

---

## 📁 Project Structure

```text
├── api/
│   └── index.ts               # Vercel serverless function entry point
├── server/
│   └── services/
│       ├── geminiService.ts                 # Natural language intent extraction
│       ├── recommendationPipelineService.ts # Main orchestration pipeline
│       ├── universalProductSearchService.ts # Live grounding & candidate evaluator
│       ├── productCatalogService.ts         # Verified benchmark product index
│       └── laptopRecommendationEngine.ts    # Scoring & trade-off calculation
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                  # Top navigation & search bar
│   │   ├── EvaluationView.tsx          # Recommendation stream & cards
│   │   ├── ComparisonView.tsx          # Side-by-side comparison table
│   │   ├── ProductDetailView.tsx       # In-depth product specifications
│   │   ├── WatchlistDashboardView.tsx  # Price watch monitor
│   │   └── ActivityTimelineView.tsx    # Live agent reasoning audit trail
│   ├── types.ts                        # Shared TypeScript interfaces & types
│   ├── App.tsx                         # Root UI state orchestrator
│   ├── index.css                       # Global styles with Tailwind CSS
│   └── main.tsx                        # Frontend entry point
├── package.json                        # Build scripts & dependencies
├── server.ts                           # Express server with Vite middleware
├── vercel.json                         # Vercel deployment & routing config
├── vite.config.ts                      # Vite build configuration
└── .env.example                        # Environment variable template
```

---

## 💻 Local Development Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **bun** / **yarn** / **pnpm**
- **Gemini API Key**: Obtain a free API key from [Google AI Studio](https://aistudio.google.com/apikey).

### 1. Clone or Extract the Project
```bash
# If using git:
git clone <repository-url>
cd agentgrowth

# If downloaded as ZIP:
# Extract the archive and open the folder in VS Code or your terminal.
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory (or copy from `.env.example`):
```bash
cp .env.example .env
```
Add your Gemini API key to `.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to:
```
http://localhost:3000
```

---

## ☁️ Deployment Guide

### Deploying to Vercel (Recommended)

1. Push your project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```
2. Go to [Vercel Dashboard](https://vercel.com/new) and import the repository.
3. Vercel will automatically detect the settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   - `GEMINI_API_KEY`: *Your Google Gemini API Key*
5. Click **Deploy**. Both the client-side single page app and the `/api/*` serverless backend will be live.

---

### Deploying to Google Cloud Run

1. In Google AI Studio, click **Deploy** &rarr; **Cloud Run**.
2. Alternatively, build and run via Docker:
   ```bash
   npm run build
   npm start
   ```

---

## 📡 API Reference

### 1. `POST /api/agent/recommend`
Executes the full autonomous product search, live search grounding, constraint checking, and scoring pipeline.

- **Request Body**:
  ```json
  {
    "query": "Find me a camera under ₹70,000 for travel photography"
  }
  ```
- **Response**:
  ```json
  {
    "status": "success",
    "grounded": true,
    "searchQueries": [
      "Find me a camera under ₹70,000 for travel photography",
      "cameras under ₹70,000 price india"
    ],
    "sources": [
      {
        "title": "Google Shopping Live: Find me a camera under ₹70,000",
        "url": "https://www.google.com/search?tbm=shop&q=...",
        "domain": "google.com"
      }
    ],
    "pipeline": {
      "intent": {
        "category": "cameras",
        "budgetLimit": 70000,
        "useCase": "travel photography"
      }
    },
    "products": [
      {
        "id": "sony-zv-e10",
        "title": "Sony Alpha ZV-E10 Mirrorless Camera",
        "brand": "Sony",
        "price": 61490,
        "score": 94
      }
    ]
  }
  ```

### 2. `POST /api/agent/intent`
Extracts structured intent without running full catalog retrieval.

### 3. `GET /api/health`
Health check status for container probes and uptime monitors.

---

## 🛡️ License

This project is open source and available under the [MIT License](LICENSE).
