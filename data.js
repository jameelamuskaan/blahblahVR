// ═══════════════════════════════════════════════════════════════════════════
//  src/data.js  —  AL WASL PAVILION DATA
//  Each object defines one country's pavilion in the VR world.
//  To scale to 192 countries: add more entries following this exact format.
//  Angles are evenly spaced degrees around the central Al Wasl dome.
// ═══════════════════════════════════════════════════════════════════════════

export const PAVILIONS = [
  {
    id: "uae",
    country: "United Arab Emirates",
    tagline: "Where the Future is Born",
    flag: "🇦🇪",
    colors: {
      primary:   "#00732F",   // UAE green
      secondary: "#C9A227",   // gold
      accent:    "#FFFFFF",
      emissive:  "#005520",   // glow color
      light:     "#C9A227"    // point light color
    },
    pavilion: {
      width: 5, height: 7, depth: 5,
      roofColor: "#C9A227",
      glowIntensity: 0.6,
      animSpeed: 4000            // rotation animation ms
    },
    angle: 0,                    // degrees around the circle
    facts: [
      { icon: "🏙", label: "Capital",    value: "Abu Dhabi" },
      { icon: "🗣", label: "Language",   value: "Arabic" },
      { icon: "💰", label: "Economy",    value: "Oil · Tourism · Finance" },
      { icon: "🌡", label: "Climate",    value: "Arid Desert" }
    ],
    description: "Host of Expo 2020, the UAE fuses ancient Bedouin heritage with hyper-modern architecture. From the Burj Khalifa piercing the clouds to the boundless Empty Quarter desert, it is a nation built on ambition and vision.",
    highlights: ["Burj Khalifa", "Sheikh Zayed Grand Mosque", "Dubai Frame", "Al Wasl Dome"],
    stats: { area: "83,600 km²", population: "9.9M", gdp: "$421B" }
  },

  {
    id: "japan",
    country: "Japan",
    tagline: "Where Tradition Meets Tomorrow",
    flag: "🇯🇵",
    colors: {
      primary:   "#BC002D",
      secondary: "#F4A7B9",
      accent:    "#FFFFFF",
      emissive:  "#8B0020",
      light:     "#FF6680"
    },
    pavilion: { width: 4, height: 6, depth: 4, glowIntensity: 0.5, animSpeed: 5000 },
    angle: 45,
    facts: [
      { icon: "🏙", label: "Capital",   value: "Tokyo" },
      { icon: "🗣", label: "Language",  value: "Japanese" },
      { icon: "💰", label: "Economy",   value: "Tech · Auto · Robotics" },
      { icon: "🌸", label: "Known For", value: "Anime · Samurai · Mt. Fuji" }
    ],
    description: "Japan is a nation of exquisite paradoxes. Bullet trains rush past thousand-year-old temples. Cherry blossoms frame glass skyscrapers. A culture of deep respect and relentless precision powers a world-leading technology industry.",
    highlights: ["Mount Fuji", "Shinkansen Bullet Train", "Kyoto Temples", "Tokyo Skyline"],
    stats: { area: "377,975 km²", population: "125.7M", gdp: "$4.23T" }
  },

  {
    id: "india",
    country: "India",
    tagline: "Unity in Infinite Diversity",
    flag: "🇮🇳",
    colors: {
      primary:   "#FF9933",
      secondary: "#138808",
      accent:    "#000080",
      emissive:  "#CC5500",
      light:     "#FF8800"
    },
    pavilion: { width: 5, height: 8, depth: 5, glowIntensity: 0.7, animSpeed: 3500 },
    angle: 90,
    facts: [
      { icon: "🏙", label: "Capital",    value: "New Delhi" },
      { icon: "🗣", label: "Languages",  value: "22 Official Languages" },
      { icon: "💰", label: "Economy",    value: "IT · Space · Agriculture" },
      { icon: "🕌", label: "Known For",  value: "Taj Mahal · Yoga · Spices" }
    ],
    description: "India is civilization itself — 5,000 years of history compressed into 1.4 billion lives. It launched a Moon mission cheaper than some Hollywood blockbusters, makes the world's finest mangoes, and invented yoga, chess, and the number zero.",
    highlights: ["Taj Mahal", "ISRO Moon Mission", "Kerala Backwaters", "Bollywood"],
    stats: { area: "3.29M km²", population: "1.44B", gdp: "$3.73T" }
  },

  {
    id: "germany",
    country: "Germany",
    tagline: "Precision That Shapes the World",
    flag: "🇩🇪",
    colors: {
      primary:   "#FFCC00",
      secondary: "#DD0000",
      accent:    "#1A1A1A",
      emissive:  "#AA8800",
      light:     "#FFCC00"
    },
    pavilion: { width: 4.5, height: 6.5, depth: 4.5, glowIntensity: 0.5, animSpeed: 6000 },
    angle: 135,
    facts: [
      { icon: "🏙", label: "Capital",   value: "Berlin" },
      { icon: "🗣", label: "Language",  value: "German" },
      { icon: "💰", label: "Economy",   value: "Auto · Engineering · Pharma" },
      { icon: "⚙️", label: "Known For", value: "BMW · Beethoven · Beer" }
    ],
    description: "Germany gave humanity the printing press, the automobile, and quantum mechanics. Today it leads Europe in clean energy and engineering excellence — a culture that balances ruthless industrial precision with the joyful chaos of Oktoberfest.",
    highlights: ["Brandenburg Gate", "Neuschwanstein Castle", "Oktoberfest", "Black Forest"],
    stats: { area: "357,114 km²", population: "84M", gdp: "$4.07T" }
  },

  {
    id: "brazil",
    country: "Brazil",
    tagline: "The Soul of the Planet",
    flag: "🇧🇷",
    colors: {
      primary:   "#009C3B",
      secondary: "#FFDF00",
      accent:    "#3E4095",
      emissive:  "#006622",
      light:     "#AAFF44"
    },
    pavilion: { width: 5, height: 5.5, depth: 5, glowIntensity: 0.6, animSpeed: 4500 },
    angle: 202.5,
    facts: [
      { icon: "🏙", label: "Capital",   value: "Brasília" },
      { icon: "🗣", label: "Language",  value: "Portuguese" },
      { icon: "💰", label: "Economy",   value: "Agriculture · Oil · Industry" },
      { icon: "🌿", label: "Known For", value: "Amazon · Carnival · Football" }
    ],
    description: "Brazil holds 60% of the Amazon rainforest — the lungs of our planet. It produces extraordinary coffee, extraordinary football, and one of the world's most joyful spectacles in Rio Carnival. Biodiversity beyond imagination.",
    highlights: ["Amazon Rainforest", "Rio Carnival", "Cristo Redentor", "Iguaçu Falls"],
    stats: { area: "8.51M km²", population: "215M", gdp: "$1.92T" }
  },

  {
    id: "france",
    country: "France",
    tagline: "Art, Liberty & Joie de Vivre",
    flag: "🇫🇷",
    colors: {
      primary:   "#0055A4",
      secondary: "#EF4135",
      accent:    "#FFFFFF",
      emissive:  "#003388",
      light:     "#4488FF"
    },
    pavilion: { width: 4.5, height: 6.5, depth: 4.5, glowIntensity: 0.5, animSpeed: 5500 },
    angle: 247.5,
    facts: [
      { icon: "🏙", label: "Capital",   value: "Paris" },
      { icon: "🗣", label: "Language",  value: "French" },
      { icon: "💰", label: "Economy",   value: "Luxury · Tourism · Aerospace" },
      { icon: "🗼", label: "Known For", value: "Eiffel Tower · Cuisine · Art" }
    ],
    description: "France shaped the world through revolution, romance, and reason. It gave us democracy's modern ideals, Impressionism, haute cuisine, and the most-visited monument on Earth. The country where philosophy is a national sport.",
    highlights: ["Eiffel Tower", "Louvre Museum", "French Cuisine", "Côte d'Azur"],
    stats: { area: "551,695 km²", population: "68M", gdp: "$2.78T" }
  },

  {
    id: "usa",
    country: "United States",
    tagline: "Innovation Without Limits",
    flag: "🇺🇸",
    colors: {
      primary:   "#3C3B6E",
      secondary: "#B22234",
      accent:    "#FFFFFF",
      emissive:  "#1A1A66",
      light:     "#4466FF"
    },
    pavilion: { width: 5.5, height: 7.5, depth: 5.5, glowIntensity: 0.6, animSpeed: 4000 },
    angle: 292.5,
    facts: [
      { icon: "🏙", label: "Capital",   value: "Washington D.C." },
      { icon: "🗣", label: "Language",  value: "English (de facto)" },
      { icon: "💰", label: "Economy",   value: "Tech · Finance · Military" },
      { icon: "🚀", label: "Known For", value: "NASA · Silicon Valley · Hollywood" }
    ],
    description: "From the Moon landings to the iPhone, from jazz to the internet — American innovation has repeatedly reshaped what's possible for humanity. A nation of immigrants that remains a global magnet for those who dare to dream.",
    highlights: ["Grand Canyon", "NASA Kennedy Space Center", "Statue of Liberty", "Silicon Valley"],
    stats: { area: "9.83M km²", population: "331M", gdp: "$25.46T" }
  },

  {
    id: "china",
    country: "China",
    tagline: "Ancient Wisdom, Modern Power",
    flag: "🇨🇳",
    colors: {
      primary:   "#DE2910",
      secondary: "#FFDE00",
      accent:    "#8B0000",
      emissive:  "#AA1100",
      light:     "#FF4422"
    },
    pavilion: { width: 5.5, height: 8, depth: 5.5, glowIntensity: 0.7, animSpeed: 3000 },
    angle: 337.5,
    facts: [
      { icon: "🏙", label: "Capital",   value: "Beijing" },
      { icon: "🗣", label: "Language",  value: "Mandarin Chinese" },
      { icon: "💰", label: "Economy",   value: "Manufacturing · Tech · Trade" },
      { icon: "🏯", label: "Known For", value: "Great Wall · Silk Road · Tea" }
    ],
    description: "The world's oldest continuous civilization and its fastest-rising superpower. China invented paper, printing, gunpowder, and the compass. Today it builds the world's fastest trains, largest dams, and most ambitious space program.",
    highlights: ["Great Wall of China", "Forbidden City", "Yangtze River", "Giant Panda Reserves"],
    stats: { area: "9.6M km²", population: "1.41B", gdp: "$17.96T" }
  }
];

// ── Scene configuration ─────────────────────────────────────
export const SCENE_CONFIG = {
  circleRadius: 20,   // meters — distance of pavilions from center dome
  groundY:      0,    // ground plane Y position
  pavilionY:    0,    // base of pavilions on Y axis
  domePosition: { x: 0, y: 0, z: 0 }
};
