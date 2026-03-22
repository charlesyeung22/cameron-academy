# 🐉 Cameron's Monster Academy — Full App Build Prompt

## Overview

Build a **fully self-contained, single-file (or minimal multi-file) web application** called **"Cameron's Monster Academy"** — a fun, pixel-art-themed, monster/dragon educational app for **Cameron**, targeting the **Ontario Grade 2 and 3 curriculum**. The app must be iPad-optimized, highly engaging, and follow modern child-centered educational design principles drawn from recent research.

The app should be built with **React + Vite** (or plain React with CDN imports if single-file), styled with **Tailwind CSS**, and deployable to **Netlify or Vercel** with zero backend required (all data persisted in `localStorage`). The final build should be a static site (`npm run build`) that can be dropped into Netlify/Vercel via drag-and-drop or GitHub repo connection.

---

## 🎨 Visual Design — Pixel Art Monster Theme

- **Overall aesthetic**: 16-bit / pixel art style throughout. Use CSS pixel-art rendering (`image-rendering: pixelated`), chunky fonts (use **"Press Start 2P"** from Google Fonts for headings, and a readable sans-serif like **"Nunito"** for body text).
- **Color palette**: Bright, saturated, kid-friendly — deep purples, teals, yellows, coral reds, and lime greens. Dark pixel-grid background with glowing accents.
- **Characters**: A cast of friendly pixel-art monsters/dragons as companions. Each subject gets its own mascot character:
  - **Math**: A cheerful green dragon named **"Numby"** who breathes number bubbles
  - **Reading**: A purple bookworm monster named **"Wormy"** with big glasses
  - **Science**: A teal robot-dragon named **"Sparky"** with lightning bolts
- **UI elements**: Pixel-art bordered cards, chunky buttons with a pressed/shadow effect, star/gem collectibles, pixel coin animations.
- All icons should be emoji-enhanced or small pixel-art SVG icons.
- Smooth CSS animations throughout (bouncing, glowing, shimmer effects on completion).

---

## 📱 iPad Optimization

- Design primarily for **iPad viewport** (768px–1024px width, landscape and portrait).
- Use `min-h-screen`, `touch-action: manipulation`, and large tap targets (minimum 48×48px).
- No hover-dependent interactions — all interactions must work via tap.
- Use `safe-area-inset` padding for modern iPads.
- Font sizes should be large and readable for young children (minimum 16px body, 20px+ for interactive elements).
- Smooth 60fps transitions — avoid janky animations.

---

## 🧠 Educational Design Principles

Apply the following evidence-based techniques from recent research (cite these in code comments where applied):

1. **Immediate Feedback Loops**: Every answer (right or wrong) gets an instant, animated, emotionally warm response. Never just "Wrong" — always "Great try! The answer was X!"
2. **Spaced Repetition**: Questions that were answered incorrectly are re-queued and appear again later in the session with higher frequency.
3. **Micro-Learning**: Each module session is short (5–10 questions max). Kids can stop and resume anytime.
4. **Scaffolded Difficulty**: Each module starts easy and gradually increases difficulty. Track accuracy and adjust question difficulty dynamically within a session.
5. **Growth Mindset Reinforcement**: Use language like "You're getting stronger!", "Mistakes help your brain grow!", "Almost there — try again!", never "Wrong" or "Fail".
6. **Multimodal Engagement**: Include visual representations for math (counting objects, shapes), not just abstract numbers.
7. **Gamification with Meaning**: Stars, gems, XP are earned but tied to real progress (not just participation). Display streaks, level-ups, and unlockable monster companions.
8. **Positive Reinforcement Animations**: Fireworks, bouncing stars, dancing monsters on correct answers. Gentle, encouraging animations on incorrect ones.
9. **Autonomy and Choice**: Let the child choose which subject and module to work on — don't force a linear path.
10. **Session Memory**: Remember where the child left off. Resume from last incomplete module on next login.

---

## 👤 Page 1: Home / Profile Page

### Features:
- App opens to a welcoming landing screen with a flying pixel dragon animation across the top.
- **"Who's learning today?"** prompt with existing profiles shown as large avatar cards (pixel-art monster faces).
- **Create New Profile** button that opens a form:
  - Name input (text field, large touch target)
  - **Avatar Selector**: Grid of ~12 pixel-art monster/dragon avatars to choose from (rendered as colored SVG or emoji pixel-art alternatives)
  - **Favorite Color** selector (changes accent color theme for that profile)
  - Save button
- Each profile card shows: Avatar, Name, Grade (2 or 3), current XP/stars, last active date.
- **Edit/Delete** profile via long-press or small gear icon.
- Max 4 profiles supported (family-friendly).
- Profiles are stored in `localStorage` as JSON.

---

## 🏠 Page 2: Learning Hub (Subject Selection)

After selecting a profile, enter the **Monster Academy Hub**:

- Full-screen animated scene: pixel castle background, clouds moving, the selected monster mascot waving.
- **Welcome banner**: "Welcome back, Cameron! 🐉 You have X stars!"
- **3 large subject cards** arranged in a grid (or row on landscape):

### Math Card — "Numby's Number Lair"
- Green dragon icon
- Shows overall math progress (e.g., "4 / 12 modules complete")
- Progress bar below

### Reading Card — "Wormy's Word Cave"
- Purple bookworm icon
- Shows reading progress

### Science Card — "Sparky's Lab"
- Teal robot-dragon icon
- Shows science progress

- Each card has a glowing border, hover/tap bounce animation.
- **Settings gear icon** in top-right corner.
- **Daily Streak badge** in top-left (🔥 3-day streak!).
- **Total Stars/XP display** with animated sparkle.

---

## 📚 Page 3: Module Selection (per Subject)

When a subject is selected, show a **module map** styled like a game world map:

- Pixel-art path connecting module nodes (like a game level select)
- Each module is a **circular node** on the path:
  - **Locked** (grey, padlock icon) — must complete previous module first
  - **Available** (glowing, animated bounce)
  - **In Progress** (progress ring shown, percentage complete)
  - **Completed** (gold star, fully lit up, ✓ checkmark)
- Clicking a module opens a description card: topic name, number of questions, XP reward, the module mascot saying something encouraging.
- A **"START"** / **"CONTINUE"** button launches the module.

### Math Modules (Ontario Grade 2–3 Aligned):

| Module | Topic | Grade |
|--------|-------|-------|
| 1 | Counting to 1000 | 2 |
| 2 | Skip Counting (2s, 5s, 10s) | 2 |
| 3 | Addition (up to 100) | 2 |
| 4 | Subtraction (up to 100) | 2 |
| 5 | Place Value (ones, tens, hundreds) | 2/3 |
| 6 | Multiplication Introduction (×2, ×5, ×10) | 3 |
| 7 | Division Introduction (equal groups) | 3 |
| 8 | Patterns & Sequences | 2/3 |
| 9 | Basic Fractions (½, ¼, ⅓) | 2/3 |
| 10 | Measurement (length, time, money) | 2/3 |
| 11 | Geometry (2D shapes, symmetry) | 2/3 |
| 12 | Data & Graphs (pictographs, bar graphs) | 2/3 |

### Reading Modules (Ontario Grade 2–3 Aligned):

| Module | Topic | Grade |
|--------|-------|-------|
| 1 | Phonics: Short Vowels | 2 |
| 2 | Phonics: Long Vowels & Silent E | 2 |
| 3 | Sight Words (Dolch Grade 2 list) | 2 |
| 4 | Sight Words (Dolch Grade 3 list) | 3 |
| 5 | Compound Words | 2/3 |
| 6 | Prefixes & Suffixes | 3 |
| 7 | Reading Comprehension: Main Idea | 2/3 |
| 8 | Reading Comprehension: Sequencing | 2/3 |
| 9 | Vocabulary in Context | 3 |
| 10 | Rhyming & Word Families | 2 |
| 11 | Punctuation & Sentence Structure | 2/3 |
| 12 | Story Elements (character, setting, plot) | 3 |

### Science Modules (Ontario Grade 2–3 Aligned):

| Module | Topic | Grade |
|--------|-------|-------|
| 1 | Animals & Their Habitats | 2 |
| 2 | Growth & Changes in Animals | 2 |
| 3 | Properties of Solids & Liquids | 2 |
| 4 | Air & Water in the Environment | 2 |
| 5 | Simple Machines | 2 |
| 6 | Growth & Changes in Plants | 3 |
| 7 | Forces & Motion | 3 |
| 8 | Soils in the Environment | 3 |
| 9 | Strong & Stable Structures | 3 |
| 10 | The Human Body Basics | 2/3 |
| 11 | Weather & Seasons | 2/3 |
| 12 | Energy & Light | 3 |

---

## 🎮 Page 4: Question / Learning Screen

This is the core learning screen. It must be visually rich and interactive.

### Layout:
- **Top bar**: Module name, progress bar (e.g., "Question 3 of 8"), XP earned so far in session, exit button (with confirmation).
- **Mascot character** in corner, animated — idle bounce when waiting, excited jump on correct, gentle head-shake on incorrect.
- **Question area**: Large, centered, easy-to-read text. For math, show visual aids (counting blocks, number lines, shape grids).
- **Answer area**: Large tap-friendly buttons (4 options for multiple choice, or drag-and-drop for matching, or a number pad for fill-in).

### Question Types (vary these per module):

1. **Multiple Choice** (4 options, big colorful buttons) — most common
2. **True / False** (two big buttons, green check / red X pixel icons)
3. **Fill in the Blank** (number pad or keyboard input, depending on answer type)
4. **Drag and Drop Matching** (e.g., match word to picture, number to quantity) — touch-friendly
5. **Tap the Correct Image** (image grid, tap the right one) — great for science
6. **Sequencing** (put steps/numbers in order by dragging) — for reading comprehension, patterns

### Feedback Animations:

**On Correct Answer:**
- Screen flashes gold briefly
- "+XP" floats up with sparkle particles
- Mascot character jumps and celebrates with a speech bubble: randomized praise ("AMAZING! 🌟", "YOU GOT IT! 🐉", "SUPER BRAIN! ✨", "MONSTER SMART! 🔥")
- Star/gem coin flies to the progress counter
- 0.5 second delay before next question appears

**On Incorrect Answer:**
- Screen does a gentle red pulse (not scary or harsh)
- Mascot looks sympathetic, speech bubble: ("Nice try! The answer was [X]", "Almost! Keep going! 💪", "Your brain is growing! 🧠")
- Correct answer is highlighted in green so child learns immediately
- Question is re-queued to appear again later in session (spaced repetition)
- 1 second delay before continuing

**On Module Completion:**
- Full-screen celebration: fireworks pixel animation, confetti, mascot doing a victory dance
- "MODULE COMPLETE!" banner with stars awarded
- Show score summary: X/Y correct, XP earned, stars unlocked
- "You unlocked [next module name]!" if applicable
- Option: Play Again / Return to Hub

---

## ⚙️ Page 5: Settings / Progress Page

Accessible from the hub via gear icon. Shows:

### Profile Section:
- Avatar + name, editable
- Total stars, total XP, current streak

### Progress Dashboard:
- **Per-subject progress bars** (Math: 4/12 modules, Reading: 2/12, Science: 1/12)
- **Module completion grid**: visual grid of all modules, colored by status (locked/in-progress/complete)
- **Accuracy stats**: "You get math right 78% of the time! 🐉"
- **Time spent**: Total learning time this week

### Achievement Badges (unlockable):
- 🌟 First Star (complete first question)
- 🔥 On Fire (3-day streak)
- 🐉 Dragon Scholar (complete all math modules)
- 📚 Bookworm (complete all reading modules)
- 🧪 Lab Monster (complete all science modules)
- 💎 Monster Master (complete all modules)
- ⚡ Speed Learner (10 correct in a row)

### Settings Controls:
- Sound effects toggle (on/off)
- Animation speed (normal / reduced for accessibility)
- Text size (normal / large)
- Reset progress (with double-confirm popup)

---

## 💾 Data Architecture (localStorage)

Store all data in `localStorage` under key `monsterAcademy`:

```json
{
  "profiles": [
    {
      "id": "uuid",
      "name": "Cameron",
      "avatar": "dragon-green",
      "accentColor": "#4ade80",
      "createdAt": "ISO date",
      "lastActive": "ISO date",
      "totalStars": 47,
      "totalXP": 320,
      "currentStreak": 3,
      "lastStreakDate": "ISO date",
      "achievements": ["first-star", "on-fire"],
      "subjects": {
        "math": {
          "modules": {
            "counting-to-1000": {
              "status": "completed",
              "accuracy": 0.88,
              "stars": 3,
              "completedAt": "ISO date"
            },
            "skip-counting": {
              "status": "in-progress",
              "questionsAnswered": 4,
              "correctAnswers": 3,
              "missedQuestions": ["q3", "q7"]
            }
          }
        },
        "reading": { "modules": {} },
        "science": { "modules": {} }
      }
    }
  ],
  "activeProfileId": "uuid"
}
```

---

## 🚀 Hosting Instructions (include in README.md)

The app should include a `README.md` with step-by-step hosting instructions:

### Option 1: Netlify (Recommended — Free)
1. Run `npm run build` — generates a `/dist` folder
2. Go to [netlify.com](https://netlify.com) → Log in → "Add new site" → "Deploy manually"
3. Drag and drop the `/dist` folder
4. Done! Get a shareable URL like `https://camerons-monster-academy.netlify.app`
5. To update: rebuild and drag-and-drop again, or connect to GitHub for auto-deploy

### Option 2: Vercel (Also Free)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project from GitHub
3. Auto-detects Vite — click Deploy
4. Get URL immediately

### Option 3: GitHub Pages
1. Add `homepage` to `package.json`
2. Install `gh-pages` package
3. Run `npm run deploy`

---

## 🗂️ File Structure

```
cameron-monster-academy/
├── public/
│   └── favicon.ico (pixel dragon icon)
├── src/
│   ├── main.jsx
│   ├── App.jsx                    # Router, global state
│   ├── components/
│   │   ├── PixelButton.jsx        # Reusable chunky pixel button
│   │   ├── ProgressBar.jsx        # Animated pixel progress bar
│   │   ├── MascotCharacter.jsx    # Animated SVG/CSS monster
│   │   ├── StarCounter.jsx        # Floating star animation
│   │   ├── ConfettiExplosion.jsx  # Module complete celebration
│   │   └── AvatarPicker.jsx      # Profile avatar grid
│   ├── pages/
│   │   ├── ProfilePage.jsx        # Home / profile selection
│   │   ├── HubPage.jsx            # Subject selection hub
│   │   ├── ModuleMapPage.jsx      # Module select per subject
│   │   ├── LearningScreen.jsx     # Core question screen
│   │   └── SettingsPage.jsx       # Progress & settings
│   ├── data/
│   │   ├── mathQuestions.js       # All math Q&A data
│   │   ├── readingQuestions.js    # All reading Q&A data
│   │   ├── scienceQuestions.js    # All science Q&A data
│   │   └── curriculum.js          # Module definitions & metadata
│   ├── hooks/
│   │   ├── useProfile.js          # Profile CRUD with localStorage
│   │   ├── useProgress.js         # Progress tracking logic
│   │   └── useSpacedRepetition.js # Question re-queuing logic
│   └── utils/
│       ├── xpCalculator.js        # XP/star calculation
│       └── streakTracker.js       # Daily streak logic
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 📝 Question Content Requirements

Each module must have **minimum 20 unique questions** so sessions never feel repetitive. Questions should:
- Be written at a Grade 2–3 reading level (simple, clear language)
- Include visual/emoji context where helpful (e.g., "🍎🍎🍎 + 🍎🍎 = ?")
- Have 4 multiple-choice options where 3 wrong answers are plausible (not obviously silly)
- Include a brief friendly explanation for the correct answer shown after answering

### Example Math Question (Counting):
```js
{
  id: "math-count-001",
  module: "counting-to-1000",
  difficulty: 1,
  type: "multiple-choice",
  question: "What number comes after 347?",
  visual: "🐉🐉🐉... 347",
  options: ["346", "348", "374", "350"],
  correct: "348",
  explanation: "When counting forward, we add 1! 347 + 1 = 348 🌟"
}
```

### Example Reading Question (Sight Words):
```js
{
  id: "read-sight-001",
  module: "sight-words-grade2",
  difficulty: 1,
  type: "tap-correct-image",
  question: "Tap the word that says 'because'",
  options: ["because", "before", "between", "below"],
  correct: "because",
  explanation: "Great! 'because' tells us why something happens! 📚"
}
```

### Example Science Question (Animals):
```js
{
  id: "sci-animals-001",
  module: "animals-habitats",
  difficulty: 1,
  type: "multiple-choice",
  question: "Where does a polar bear live? 🐻‍❄️",
  options: ["The jungle 🌿", "The desert 🌵", "The Arctic tundra ❄️", "The ocean 🌊"],
  correct: "The Arctic tundra ❄️",
  explanation: "Polar bears love cold, icy places called the Arctic! Their white fur helps them blend in with the snow! ❄️🐻‍❄️"
}
```

---

## ✅ Technical Requirements Summary

- **Framework**: React 18+ with hooks
- **Build tool**: Vite
- **Styling**: Tailwind CSS v3
- **Fonts**: "Press Start 2P" + "Nunito" from Google Fonts
- **State management**: React Context + useReducer (no Redux needed)
- **Storage**: localStorage only (no backend, no auth required)
- **Animations**: Framer Motion OR pure CSS keyframe animations
- **No external APIs required** — fully offline-capable once loaded
- **Accessibility**: ARIA labels on all interactive elements, sufficient color contrast
- **Performance**: Lazy-load question data per subject. Code-split per route.
- **PWA ready**: Include `manifest.json` and service worker so it can be "Add to Home Screen" on iPad for a full-screen app feel

---

## 🎯 Success Criteria

The finished app should:
- [ ] Work flawlessly on iPad Safari (landscape + portrait)
- [ ] Load in under 3 seconds on a normal WiFi connection
- [ ] Have at least 20 questions per module (minimum 720 total)
- [ ] Correctly persist all progress across browser sessions
- [ ] Deploy to Netlify/Vercel with a single `npm run build` + drag/drop
- [ ] Feature smooth, delightful animations that don't cause lag
- [ ] Never show scary, harsh, or discouraging feedback to the child
- [ ] Be enjoyable for a 7–9 year old to use independently

---

*Generated for Cameron's Monster Academy — Ontario Grade 2/3 curriculum app*
