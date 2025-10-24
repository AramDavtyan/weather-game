# Weather Guess Game

A mobile-friendly React game: get **5 random cities** and guess their **current temperature (°C)**. A guess within **±5°C** counts as correct. After 5 rounds, you’ll see **Win/Lose** (win = ≥3 correct). Each guess is logged with the actual temperature.

Data source: [OpenWeather Current Weather API](https://openweathermap.org/current).

---

## ✨ Features

- 🎯 5 random, non-repeating cities per game
- ✅ Correct if within **±5°C**
- 🧾 Log of your guesses vs actual temps
- 🏁 End screen (Win/Lose) + “Play Again”
- 📱 Mobile-first UI
- 🧩 Component folders with **CSS Modules**
- 🧪 Unit tests with **Vitest + Testing Library**
- ♻️ Small utilities for randomness & HTTP

---

## 🧱 Tech Stack

- **React + TypeScript (Vite)**
- **CSS Modules** (scoped styles per component)
- **Vitest**, **@testing-library/react**, **jsdom**
- OpenWeather API

---

## 🚀 Getting Started

```bash
# Node 18+ recommended
npm install

# Add your OpenWeather key
echo 'VITE_OPENWEATHER_KEY=YOUR_KEY_HERE' > .env

# Start dev server
npm run dev
