# Python Quest

A 3D island map for learning Python and testing yourself, built with three.js and Vite.

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## Structure

**Level** (a zone on the map) → **Skill** (an island) → **lesson + two tests**.

| Level | Focus | Status |
| --- | --- | --- |
| Level 1 · Basics | variables & numbers, text, lists, dictionaries, nested data & JSON, control flow, functions, reading errors | playable |
| Level 2 · Intermediate | packages & modules, virtual environments (uv), files & APIs, type hints & Pydantic, good habits, small projects | planned |
| Level 3 · Advanced | data science, AI engineering, web & automation | planned |

Each skill has:

- A short lesson: summary, key ideas, an example and a "try it yourself" challenge.
- **Practice** (4 questions): pass to mark the skill **learned**.
- **Challenge** (5 questions on edge cases): pass to mark it **mastered**.
- Pass mark is 70% of the questions, rounded up (3 of 4, 4 of 5).
- Two hints per question. Each hint costs 25% of that question's points.
- Points per question: Practice 10, Challenge 20. XP is the sum of your best score per test, so replaying can't farm points.

Nothing is locked. The map and sidebar mark a suggested **Next** skill, but you can start any skill at any time.
Progress is stored in `localStorage` (Reset in the top bar clears it).
Keyboard: `1`-`4` pick an answer, `Esc` closes the panel.

## Adding content

One file per skill in `src/content/<level>/`, then list it in `src/data.js` (order there is the suggested order).

```js
export default {
  id: 'json', level: 1, title: 'Nested data & JSON', icon: '🧾', color: '#2dd4bf',
  landmark: 'nest',            // crates | ring | row | octa | knot | nest | spike | ico
  summary: '…', points: ['…'], example: '…', challenge: '…',
  tests: {
    practice: [ /* 4 questions, easier first */ ],
    challenge: [ /* 5 questions */ ],
  },
};
```

A question:

```js
{
  q: 'What does this print?',
  code: 'print(7 // 2)',          // optional. Add plain: true for tracebacks or other non-Python text
  answer: '3',
  wrong: ['3.5', '4', '1'],       // exactly 3
  hints: ['gentle nudge', 'stronger nudge'],
  why: 'Explanation shown after answering.',
}
```

To fill in a planned level, add skill files with that `level` number and import them in `src/data.js`. The map places a new ring of islands for each level and the sidebar picks them up automatically.

## Files

- `src/data.js`: levels, tests, skill list, ranks
- `src/content/`: lessons and questions, one file per skill
- `src/world.js`: three.js scene, islands, camera, picking
- `src/ui.js`: sidebar, lesson panel, quiz flow, results
- `src/progress.js`: scoring and localStorage
- `src/main.js`, `src/style.css`, `index.html`
