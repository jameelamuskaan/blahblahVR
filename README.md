# ✦ AL WASL — THE CONNECTION
### A WebXR Cultural Immersion Experience
*Inspired by the Al Wasl Dome · Expo 2020 Dubai*

---

## 1. PROJECT CONCEPT

**Al Wasl** (Arabic: الوصل — *The Connection*) is an immersive WebXR experience that
transports users into a virtual Expo ground where 192 country pavilions surround the iconic
Al Wasl Dome. Each pavilion is a gateway — a distilled window into a nation's architecture,
culture, innovation, and story.

The experience is accessible from any modern browser on desktop, mobile, or a VR headset,
making global cultural education available to anyone with an internet connection. No passport
required.

**Core Missions:**
- **Education** — Students explore global cultures, geography, and history interactively.
- **Tourism** — Experience destinations before you travel; reignite curiosity about the world.
- **Connection** — 192 nations, one virtual space, one shared human story.
- **Accessibility** — WebXR means zero installation; runs on $15 Cardboard headsets to
  high-end Meta Quest devices.

---

## 2. FEATURES

### 🌐 World Environment
| Feature | Description |
|---------|-------------|
| Central Al Wasl Dome | Three animated golden torus rings + glowing inner sphere, matching the real Expo 2020 dome silhouette |
| Starfield | 600 individually rendered stars, 30% with twinkling animation |
| Ground Design | Reflective dark stone floor with a gold wireframe grid overlay |
| Decorative Rings | Four concentric golden rings on the ground, inspired by the Expo 2020 radial layout |
| Glowing Pathways | Illuminated floor paths with pulsing dot markers leading from the dome to every pavilion |
| Atmospheric fog | Exponential depth fog adds desert night ambience |

### 🏛 Country Pavilions (scalable to 192)
| Feature | Description |
|---------|-------------|
| Unique architecture | Each pavilion has distinct colors, proportions, and a rotating conical roof accent |
| Country name label | 3D floating text above each pavilion, always visible |
| Flag emoji | Rendered above the entrance of each pavilion |
| Flag pole | Silver pole with color-matched ball cap |
| Ground spotlight | Circular glow beneath each pavilion in the country's primary color |
| Point light | Each pavilion emits its own colored light into the scene |
| Approach prompt | "[ Click to Explore ]" appears when the camera is within 8 metres |

### 🖱 Interactions
| Trigger | Action |
|---------|--------|
| Hover over pavilion | Pavilion scales up 5%, emissive glow intensifies |
| Click pavilion | Info panel slides in from right with full country data |
| Proximity (< 8 m) | Approach prompt becomes visible above entrance |
| ESC or ✕ button | Closes info panel; pavilion pulse stops |
| Enter VR button | Enters WebXR mode; HUD hides automatically |

### 📋 Info Panel (per country)
- Flag emoji + country name
- Signature tagline
- Country-color theme bar
- 4 cultural fact cards (capital, language, economy, icon fact)
- Descriptive paragraph
- 3-stat summary row (area, population, GDP)
- Highlight tags (famous landmarks / achievements)

### 🥽 VR + Desktop Support
| Mode | Controls |
|------|---------|
| Desktop | WASD walk, mouse look, click to interact |
| Mobile | Gyroscope head-tracking, tap to interact |
| VR Headset (WebXR) | 6DoF head-tracking, controller ray-cast, hand tracking (where supported) |

---

## 3. TECHNOLOGY STACK

```
Frontend Runtime    A-Frame 1.5  (WebXR scene graph)
                    Three.js     (3D engine under A-Frame)
Build Tool          Vite 5       (instant dev server, HMR)
Language            Vanilla JS (ES Modules) + HTML5 + CSS3
XR API              WebXR Device API  (native browser, no plugin)
Fonts               Cinzel (display) · Raleway (body) via Google Fonts
Interaction         Custom A-Frame components: proximity-info, hover-highlight
```

### 🔮 Advanced Features (ready to integrate)

| Feature | Technology | Status |
|---------|-----------|--------|
| **Hand Tracking** | WebXR Hand Input API | Ready to add via `aframe-hand-tracking-controls` |
| **Spatial Audio** | Web Audio API + A-Frame sound component | Add `sound` component to each pavilion with ambient music |
| **AI Cultural Guide** | Anthropic Claude API | Voice-activated guide asks questions, narrates stories |
| **Multiplayer** | WebRTC + Socket.io | Other visitors appear as avatars in real time |
| **WebGPU Rendering** | Three.js WebGPU Renderer | Drop-in upgrade for 3× more complex pavilion geometry |
| **Real-time Translation** | Google Translate API | Panel content rendered in user's language |
| **360° Video Pavilions** | A-Frame videosphere | Replace box pavilions with real drone footage per country |

---

## 4. SETUP & RUNNING LOCALLY

### Prerequisites
- Node.js 18+ (download from https://nodejs.org)
- VS Code (recommended)
- A modern browser (Chrome, Edge, Firefox)

### Step 1 — Open the project
```bash
# Open the folder in VS Code, then open the integrated terminal
# Terminal → New Terminal  (or Ctrl + ` )
```

### Step 2 — Install dependencies
```bash
npm install
```
This downloads A-Frame and Vite (~50 MB). Takes about 30–60 seconds.

### Step 3 — Start the development server
```bash
npm run dev
```
Your browser will open automatically at **http://localhost:5173**

### Step 4 — Explore!
- Move with **WASD**
- Look around with the **mouse**
- **Click** any glowing pavilion
- Press the **🥽 VR button** (bottom-right) if you have a headset

### Step 5 — Build for production
```bash
npm run build
# Output is in the /dist folder — ready to deploy to Netlify, Vercel, GitHub Pages
```

### For VR Headset Testing (Meta Quest / HTC Vive)
WebXR requires HTTPS. Start the server with the HTTPS flag:
```bash
# Uncomment https: true in vite.config.js, then:
npm run dev
# Visit https://YOUR_LOCAL_IP:5173 on the headset browser
```

---

## 5. FILE STRUCTURE

```
al-wasl/
├── index.html          ← A-Frame VR scene (all 3D structure)
├── vite.config.js      ← Vite build config
├── package.json        ← Dependencies
└── src/
    ├── main.js         ← A-Frame components + world builder + UI logic
    ├── data.js         ← All country pavilion data (expand to 192 here)
    └── style.css       ← Loading screen · HUD · Info panel styles
```

---

## 6. ADDING MORE COUNTRIES

Open `src/data.js` and copy any existing entry. Change:
- `id`, `country`, `tagline`, `flag`
- `colors.primary/secondary/emissive/light`
- `angle` (0–360, evenly spaced; for 192 countries use `i * (360/192)`)
- `facts`, `description`, `highlights`, `stats`

The world rebuilds automatically. **Zero other code changes needed.**

```js
// Example: Adding South Korea
{
  id: "southkorea",
  country: "South Korea",
  tagline: "Innovation at the Speed of K-Culture",
  flag: "🇰🇷",
  colors: { primary: "#003478", secondary: "#CD2E3A", accent: "#FFFFFF",
            emissive: "#001F5C", light: "#4477FF" },
  pavilion: { width: 4.5, height: 6, depth: 4.5, glowIntensity: 0.55, animSpeed: 4500 },
  angle: 22.5,  // between UAE and Japan
  facts: [ ... ],
  description: "...",
  highlights: ["K-Pop", "Samsung", "Gyeongbokgung Palace", "Kimchi"],
  stats: { area: "100,210 km²", population: "51.7M", gdp: "$1.67T" }
}
```

---

## 7. FUTURE VISION (To Impress the Judges)

### 🤖 AI Cultural Guide — "Layla"
An AI-powered avatar standing inside the Al Wasl Dome. Players can ask:
> *"Tell me about the architecture of the Japanese pavilion"*
> *"What is the Silk Road and which countries does it connect?"*
Powered by the Claude API with a curated knowledge base of all 192 countries.

### 🌍 Multiplayer Exploration
Up to 50 users simultaneously explore the world as coloured avatars. See each other's
gaze direction. Leave virtual "stamps" on pavilion walls. Built with WebRTC + Socket.io.

### 🎭 Cultural Storytelling Mode
Inside each pavilion, an immersive 360° video environment replaces the box geometry.
Real drone footage of the country plays around the user — standing inside a Japanese
forest, or above the Amazon, or beside the Eiffel Tower at night.

### 🏆 Passport System
Users earn a virtual "stamp" in their digital passport for each pavilion they explore.
Complete all 192 → unlock a certificate and a special achievement badge.

### 🌐 Live Translation
The info panel detects the user's browser language and auto-translates all country
descriptions using the Google Cloud Translation API.

---

*Al Wasl — The Connection · Built for the next generation of global citizens.*
*"The world is not a problem to be solved; it is a living being to which we belong." — Rumi*
