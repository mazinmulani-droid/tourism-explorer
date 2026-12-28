# Tourism Explorer Component — hyperSprint 2026

> A high-performance, interactive travel discovery component for **hyperDart** that solves travel queries (*"Things to do in Paris"*, *"Museums in Delhi"*, *"Best places to visit in Kurukshetra"*, etc.) at a glance with interactive cards, real-time sightseeing weather, an interactive map radar, and automated 1-day itinerary planning.

[![hyperDart](https://img.shields.io/badge/hyperDart-Component-blue)](https://hyperdart.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

---

## 🌟 The Idea & Problem Solved

When planning a trip, people frequently ask broad search questions like *"things to do in Paris"* or *"places to visit in Kyoto"*. Modern search engines typically return a wall of long, ad-heavy travel blogs and sponsored hotel links.

**Tourism Explorer** is designed as a standalone **hyperDart** micro-app that:
1. **Understands Intent Instantly**: Extracts the destination city and categorizes specific queries (e.g. *museums*, *monuments*, *temples*, *parks*, *viewpoints*).
2. **Filters Out Noise**: Strictly eliminates commercial restaurants, hotels, and retail shops so travelers only see genuine cultural, historical, and scenic attractions.
3. **Answers at a Glance**: Delivers photo thumbnails, distances from the city center and visit times in a scannable format.
4. **Empowers Deep Exploration**: Provides an interactive **Map Radar**, a curated **1-Day Itinerary**, and live **Sightseeing Weather** so travelers know if today is suitable for walking.

---

## 🏗️ Architecture & Security (API Key Protection)

```
  +-------------------------------------------------------------------------+
  |                          hyperDart Platform                             |
  |     (Matches travel queries & regex via hyperdart.config.js)            |
  +------------------------------------+------------------------------------+
                                       |
                                       v  (props.searchData)
  +-------------------------------------------------------------------------+
  |                    Tourism Explorer React Frontend                      |
  |  - Responsive Adaptive Layout (Mainline & Sidebar Views)                |
  |  - Light / Dark Mode Support                                            |
  |  - Interactive Filter Chips & Tabs                                      |
  |  - Mini-Map Pinboard & 1-Day Itinerary Planner                          |
  +------------------+----------------------------------+-------------------+
                     |                                  |
                     v                                  v
  +--------------------------------------+   +------------------------------+
  |      Express Backend Proxy           |   |      Open-Meteo Weather API  |
  |     (Cloudflare Worker / Node)       |   |      (Free, 0-key weather)   |
  |  - /api/attractions                  |   +------------------------------+
  |  - Secure Geoapify Places API Client |
  |  - Strict Restaurant/Hotel Filter    |
  |  - Built-in places if it is down     |
  +------------------+-------------------+
                     |
                     v
  +--------------------------------------+
  |       Geoapify Places API            |
  |   (API key never exposed to client)  |
  +--------------------------------------+
```

### 🔐 Zero Frontend API Key Exposure
As mandated by the hackathon requirements, third-party API keys are strictly kept server-side:
- **Client Frontend** only talks to the internal backend proxy: `/api/attractions`.
- **Backend Service** injects the `GEOAPIFY_API_KEY` from environment variables (`.env` / Cloudflare Workers secrets).
- **Built-in places**: 6 cities come with the component, so they work without the backend or a key.
- **Any other city**: places, photos and text come from Wikipedia, which needs no key.

---

## 🚀 Key Features

### 1. 🪟 Adaptive Mainline & Sidebar Views
- **Sidebar Mode (~360px)**: Compact, touch-friendly card stack with quick pill filters and collapsible details.
- **Mainline Mode (Full Width)**: Rich responsive grid with expanded descriptions and parallel layout.
- **Theme Awareness**: Dynamic contrast supporting both Light and Dark search themes.

### 2. 🏛️ Smart Query & Category Parsing
Understands natural language travel queries automatically:
- *"museums in Delhi"* → Filters exclusively to art, history, and science museums.
- *"Landmarks in Rome"* → Prioritizes historic monuments, amphitheatres, and fountains.
- *"best places to visit in Kurukshetra"* → Discovers sacred sarovars, cultural panoramas, and heritage shrines.

### 3. 🌤️ Live Sightseeing Weather Badge
Pulls live meteorological data from **Open-Meteo**:
- Shows temperature (°C), current conditions, and an intelligent sightseeing recommendation (*"Ideal for outdoor exploration"* vs *"Rainy — visit indoor museums"*).

### 4. 🗺️ Interactive Map Radar
- A visual spatial pinboard plotting numbered attraction markers around the destination center.
- Seamlessly synchronizes with card hovers and detail dialogs.
- Includes a direct one-click **Get Directions** link to Google Maps / Apple Maps.

### 5. 🗓️ Automated 1-Day Tour Itinerary
- Groups sights into **Morning (9 AM - 1 PM)**, **Afternoon (1:30 PM - 5 PM)**, and **Evening (5:30 PM - 8:30 PM)** segments with estimated visiting durations.

---

## 🧪 Benchmark Test Queries Verified

| Benchmark Query | City Detected | Category Resolved | Key Attractions Highlighted |
|---|---|---|---|
| `Tourist attractions in NYC` | New York City | All Sights | Statue of Liberty, The Met, Central Park, Empire State |
| `Things to do in Paris` | Paris | All Sights | Eiffel Tower, Louvre Museum, Notre-Dame, Musée d'Orsay |
| `Landmarks in Rome` | Rome | Historic Sites | Colosseum, Pantheon, Trevi Fountain, Vatican |
| `museums in Delhi` | Delhi | Museums | National Museum, NGMA, Crafts Museum |
| `best places to visit in Kurukshetra` | Kurukshetra | Heritage & Culture | Brahma Sarovar, Jyotisar, Panorama Centre, Sheikh Chilli Tomb |
| `Sights near Tokyo` | Tokyo | All Sights | Sensō-ji, Tokyo Skytree, Meiji Shrine, Shinjuku Gyoen |

---

## 📦 Tech Stack & Libraries

- **Frontend**: React 19, Vite 6, Material UI (MUI v6), Emotion, React Router 7.
- **Backend**: Express on Cloudflare Workers / Node.js, CORS.
- **APIs**: Wikipedia, Open-Meteo weather and city search, Geoapify Places (backend only).
- **Platform Framework**: `@hyperdart/frontend` (withHD HOC), `@hyperdart/backend`, `@hyperdart/sandbox`.

---

## 🛠️ How to Run & Test Locally

### Prerequisites
- Node.js `>= 20`
- npm `>= 10`

### 1. Start the Frontend Sandbox
```bash
# In the project root
npm run dev
```
The hyperDart sandbox will launch at: `http://localhost:5173`

### 2. (Optional) Run the Backend Worker
```bash
cd src/backend
npm install
npx wrangler dev
```
*The backend is optional. Without it, the component uses its built-in places and Wikipedia.*

### 3. Run the standalone demo page
```bash
cd demo
npm install
npm run dev
```

### 4. Build & Validate
```bash
# Builds both frontend and backend
npm run build

# Runs pre-publish validation
npm run prepublishOnly
```

---

## 🤖 AI Tools Disclosure & Human Engineering

In accordance with hackathon submission guidelines:
- **AI Tools Used**: Google DeepMind Antigravity / Gemini for accelerating component architecture, boilerplate scaffolding, and initial schema drafting.
- **Engineered by Developer**:
  - Implemented the custom query parsing and category detection heuristics (`src/utils/queryParser.js`).
  - Built the multi-view UI (Cards, 1-Day Itinerary, and Map Radar) tailored for narrow sidebar constraints.
  - Implemented the strict negative-filtering logic against restaurants and hotels in `src/backend/index.js`.
  - Integrated the Open-Meteo weather intelligence service and client-side fail-safe fallback catalog.

---

## 📹 Demo Video & Links
- **Live demo**: [tourism-explorer.onrender.com](https://tourism-explorer.onrender.com)
- **GitHub Repository**: [https://github.com/mazinmulani-droid/tourism-explorer](https://github.com/mazinmulani-droid/tourism-explorer)
- **Photos and place text**: Wikipedia and Wikimedia Commons, under their own licences
