# Cameron Academy

A learning app for Grade 2 and 3 (Ontario curriculum): 48 lessons and 480 questions across Math, Reading, Science and Animals, plus Rapid Math. It's built for iPad and works offline once it has been added to the Home Screen.

## How it teaches

- **Teach before test:** every question opens with a short tip.
- **Spaced repetition:** a missed question comes back three questions later in the same lesson.
- **Growth-mindset feedback:** the app never says "wrong". It shows the right answer and the explanation, and the child taps Continue when ready, so nothing auto-advances before they've read it.
- **Real stars:** stars come from first-try accuracy. Replaying a lesson adds only the improvement.
- **Streaks and badges:** daily streaks, 10-in-a-row, and finishing a whole subject.
- **Free choice:** any lesson can be started in any order, and an "Up next" card suggests where to continue.

## Stack

React 19, TypeScript, Vite, and Tailwind CSS v4. It's a PWA with a service worker, a manifest and self-hosted fonts. Progress is saved in the browser's `localStorage`, and there is no backend. Progress saved by the original single-file version is migrated automatically.

```
src/
  data/        curriculum.ts (subjects, lessons, badges), questions.ts (question bank)
  lib/         session (spaced repetition), progress (stars, streaks, badges), storage, rapidMath, audio
  state/       AppState.tsx (profiles, settings, navigation)
  components/  shared UI (buttons, sheets, toggles, progress, photos)
  screens/     Welcome, Profiles, Hub, Modules, Quiz, Complete, Settings
```

## Develop

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

```bash
npm run build
```

## Host it

**Netlify (connected to GitHub):** `netlify.toml` is included, so Netlify runs `npm run build` and publishes `dist/` automatically.

**Netlify (drag and drop):** run `npm run build`, then drag the `dist` folder onto app.netlify.com/drop.

**On the iPad:** open the site in Safari, tap Share, then tap **Add to Home Screen**. It opens full screen and keeps working without Wi-Fi. Animal photos are cached the first time each one is seen.
