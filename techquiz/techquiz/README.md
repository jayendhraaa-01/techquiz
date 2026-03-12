# ⚡ Tech Quiz — College Symposium

A full 3-round technical quiz app for college symposium events.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start

# 3. Open in browser
http://localhost:3000
```

---

## 🔑 Access Codes

| Role    | Code        |
|---------|-------------|
| Student | `TECH2024`  |
| Admin   | `ADMIN2024` |

---

## 🏆 Quiz Flow

| Round       | Questions | Format              | Time/Q |
|-------------|-----------|---------------------|--------|
| Round 1     | 15        | Image Identification | 15s    |
| Round 2     | 10        | Technical MCQ       | 15s    |
| Final Round | 10        | Advanced MCQ        | 15s    |

### Step-by-step
1. Students open the app and enter their **name** + room code `TECH2024`
2. Admin opens the app and enters `ADMIN2024` as the room code
3. Admin clicks **Start Round 1** from the admin dashboard
4. All students attempt Round 1 simultaneously
5. After Round 1, the **leaderboard** is shown with all scores
6. Admin selects which students advance → clicks **Advance Selected**
7. Selected students enter Round 2; others see the **Eliminated** screen
8. Same flow repeats for the Final Round
9. **Final Results** screen shows champion + full standings

---

## 📁 Project Structure

```
src/
├── App.js                  # Main controller / screen router
├── data.js                 # All questions + config
├── styles.js               # CSS (injected once at runtime)
├── components/
│   └── TimerCircle.js      # Animated countdown SVG
└── screens/
    ├── LoginScreen.js       # Name + room code entry
    ├── WaitingScreen.js     # Lobby with participant list
    ├── AdminScreen.js       # Admin dashboard
    ├── QuizScreen.js        # Active quiz with timer
    ├── LeaderboardScreen.js # Ranked results + admin advance
    ├── RoundIntroScreen.js  # "You advanced!" screen
    ├── EliminatedScreen.js  # Not selected screen
    └── FinalScreen.js       # Champion + final standings
```

---

## ✏️ Customising Questions

Open `src/data.js` and edit the arrays:

- `ROUND1` — 15 image-identification questions (add `visual` emoji + `cat` category)
- `ROUND2` — 10 technical MCQ questions
- `ROUND3` — 10 advanced MCQ questions

Each question object:
```js
{
  q:    "Question text",
  opts: ["Option A", "Option B", "Option C", "Option D"],
  ans:  0,   // index of the correct option (0-based)
  // Round 1 only:
  visual: "🐍",
  cat:    "IDENTIFY THE LANGUAGE",
}
```

---

## ⚙️ Configuration

In `src/data.js`:
```js
export const ROOM_CODE  = "TECH2024";   // Change your event room code
export const ADMIN_CODE = "ADMIN2024";  // Change your admin password
export const Q_TIME     = 15;           // Seconds per question
```

---

## 🎨 Customising Theme

Edit the CSS variables in `src/styles.js`:
- Primary colour: `#00c8ff` (cyan)
- Background: `#030712` (dark navy)
- Accent: `#a78bfa` (purple), `#fbbf24` (gold)
- Fonts: Orbitron (headings) + Space Mono (body) via Google Fonts

---

## 📦 Build for Production

```bash
npm run build
```

The `build/` folder can be deployed to any static host (Netlify, Vercel, GitHub Pages, etc.).

---

## 📝 Notes

- The leaderboard simulates other participants using bot scores so the app works standalone without a backend.
- For a real multi-device deployment (all students on their own phones), you would need a WebSocket backend (e.g. Socket.io) to sync state. The current build is perfect for running on a **single projected screen** during an event.
- Scoring: 10 points per correct answer, 0 for wrong or timed-out.
