# Grammar Arena

English grammar & vocabulary game (A1 → C1). React + TypeScript + Tailwind + Vite.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # production build in dist/

## Where things are
- `src/data/questions.ts`, `questionsExtra.ts` – 66 hand-written questions (correct answer FIRST, unique id)
- `src/lib/generators.ts` – endless random questions (verb agreement, irregular verbs, prepositions, comparatives)
- `src/data/constants.ts` – levels, level colours, modes, badges, tips
- `src/hooks/useGame.ts` – all game logic and state
- `src/index.css` – animations (confetti, robot, glow, floating XP, background blobs); respects reduced-motion
