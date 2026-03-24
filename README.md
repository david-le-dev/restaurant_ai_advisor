# 🍽️ Restaurant AI Agent — QR Menu & Smart Ordering System

> A modern, AI-powered restaurant menu system where customers scan a QR code, chat with an intelligent virtual waiter, and get personalized dish recommendations — all without a physical menu or staff intervention.

---

## 💡 Project Vision

This project was built with one core idea in mind:

**Make ordering food as simple as scanning a QR code.**

When a customer sits down at a table, they scan a QR code → a clean, mobile-friendly menu opens in their browser → they chat with **Alex**, an AI waiter powered by Google Gemini — who understands their preferences, dietary needs, and allergies, then recommends the best dishes from the actual menu.

No app download. No paper menu. No waiting for a waiter to take notes.

---

## 🤖 How the AI Works

The heart of this project is the **AI layer**, not the UI. The frontend is intentionally kept simple — the intelligence lives in the backend.

### Alex — The AI Waiter
- Powered by **Google Gemini 2.5 Flash**
- Has a **system prompt** that gives it the personality of a warm, attentive restaurant waiter
- Loaded with the **full menu at runtime** (name, description, ingredients, allergens, price, dietary flags)
- Maintains **conversation history** so it remembers what the customer said earlier in the same session
- Responds in **whatever language the customer writes** (English, Vietnamese, French, etc.)
- Returns structured **JSON responses** — including recommended dishes and dishes to avoid

### What Alex can do:
| Capability | Example |
|---|---|
| Greet & guide | *"Welcome! What are you in the mood for today?"* |
| Understand preferences | *"I want something light and not too spicy"* |
| Detect allergies | *"I'm allergic to shrimp"* → avoids all shrimp dishes |
| Map broad requests | *"I want fish"* → matches salmon, tuna, seafood dishes |
| Recommend from real menu | Only suggests dishes that actually exist |
| Warn about conflicts | Flags dishes that clash with dietary needs |

### Recommendation Engine (separate flow)
- A second AI pipeline for **direct preference-based queries**
- Parses structured preferences: `likes`, `dislikes`, `allergies`, `diet`, `avoid_ingredients`
- Returns both recommended and avoided dishes with reasoning

---

## 🏗️ Architecture

```
Customer scans QR Code
        │
        ▼
  Frontend (React)
  - Mobile-first UI
  - Chat interface (talk to Alex)
  - Menu browsing
        │
        ▼
  Backend (FastAPI)
  ├── /api/menu        → Fetch menu from MongoDB
  ├── /api/ai/chat     → Send message to Alex (Gemini)
  ├── /api/ai/recommend → Get dish recommendations
  └── /api/history     → Chat history (optional)
        │
        ▼
  Google Gemini 2.5 Flash
  + MongoDB Atlas
```

---

## 🛠️ Tech Stack

### Backend
| Tool | Purpose |
|---|---|
| **FastAPI** | High-performance Python API framework |
| **Google Gemini 2.5 Flash** | AI model — powers the virtual waiter |
| **MongoDB Atlas** | Cloud database for menu & history storage |
| **Pydantic** | Request/response validation |
| **Python-dotenv** | Environment variable management |

### Frontend
| Tool | Purpose |
|---|---|
| **React** | UI framework |
| **Vite** | Fast build tool |
| **Axios** | HTTP client for API calls |

### Infrastructure
| Service | What it hosts |
|---|---|
| **Render** | Backend (FastAPI) |
| **Vercel** | Frontend (React) |
| **MongoDB Atlas** | Database (free tier available) |

---

## 📁 Project Structure

```
MENU_understand_ai_agents/
├── Backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI entry point
│   │   ├── core/
│   │   │   ├── config.py            # Environment settings
│   │   │   └── database.py          # MongoDB connection
│   │   ├── routes/
│   │   │   ├── ai_routes.py         # AI chat & recommendation endpoints
│   │   │   ├── menu_routes.py       # Menu CRUD endpoints
│   │   │   └── history_routes.py    # Chat history endpoints
│   │   ├── services/
│   │   │   ├── gemini_service.py    # Gemini AI integration
│   │   │   ├── menu_service.py      # Menu business logic
│   │   │   ├── recommendation_service.py
│   │   │   └── history_service.py
│   │   ├── utils/
│   │   │   ├── prompt_builder.py    # System prompts for Alex
│   │   │   ├── parser.py            # JSON extraction from AI responses
│   │   │   └── allergen_checker.py  # Allergy conflict detection
│   │   ├── schemas/                 # Pydantic models
│   │   └── db/
│   │       └── seed.py              # Seed initial menu data
│   ├── requirements.txt
│   └── .env                         # (never commit this)
│
└── Frontend/
    ├── src/
    │   ├── components/              # UI components
    │   ├── pages/                   # Page views
    │   └── api/                     # API calls to backend
    └── package.json
```

---

## ⚙️ Local Development

### Prerequisites
- Python 3.11+
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Google Gemini API key ([get one here](https://aistudio.google.com/app/apikey))

### Backend Setup
```bash
cd Backend

# Create virtual environment
python -m venv venv
source venv/bin/activate      # macOS/Linux
venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Fill in your MONGO_URI, DB_NAME, GEMINI_API_KEY

# Run the server
uvicorn app.main:app --reload
```

Backend runs at: `http://localhost:8000`
API docs at: `http://localhost:8000/docs`

### Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🚀 Deployment

### Backend → Render
1. Push `Backend/` folder to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Set **Build Command**: `pip install -r requirements.txt`
4. Set **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port 10000`
5. Add Environment Variables:
   ```
   MONGO_URI=your_mongodb_atlas_uri
   DB_NAME=your_database_name
   GEMINI_API_KEY=your_gemini_api_key
   ```

### Frontend → Vercel
1. Push `Frontend/` folder to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Add Environment Variable:
   ```
   VITE_API_URL=https://your-render-backend.onrender.com
   ```
4. Deploy — Vercel auto-detects Vite/React

---

## 🔮 Future Roadmap

- [ ] **QR code generator** — unique QR per table, auto-set table number in session
- [ ] **Order management** — customer submits order directly from chat, kitchen receives it
- [ ] **Admin dashboard** — restaurant owner can update menu, view orders, see analytics
- [ ] **Multi-language menu** — AI auto-translates menu for foreign customers
- [ ] **Voice ordering** — speak to Alex instead of typing
- [ ] **Upselling intelligence** — Alex suggests drinks, desserts based on what was ordered
- [ ] **Payment integration** — pay via QR (MoMo, VNPay, Stripe)

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `DB_NAME` | Database name (e.g. `restaurant_db`) |
| `GEMINI_API_KEY` | Google Gemini API key |

---

## 📄 License

MIT License — feel free to fork, modify, and use for your own restaurant project.

---

> Built with a focus on **AI-first design** — the UI is simple by intention.
> The smarter the AI, the less UI you need.
