// Game structure.
//   Level (zone on the map) -> Skill (island) -> lesson + two tests (Practice, Challenge).
// Skill content lives in src/content/<level>/<skill>.js. Add a file there and list it below.

import variables from './content/level1/variables.js';
import strings from './content/level1/strings.js';
import lists from './content/level1/lists.js';
import dicts from './content/level1/dicts.js';
import json from './content/level1/json.js';
import control from './content/level1/control.js';
import functions from './content/level1/functions.js';
import errors from './content/level1/errors.js';

/** The two tests every skill has. `base` is the points for one question before hint penalties. */
export const TESTS = [
  { id: 'practice', label: 'Practice', blurb: 'Check you have the basics', base: 10, color: '#4ade80', done: 'Learned' },
  { id: 'challenge', label: 'Challenge', blurb: 'Tricky cases and edge cases', base: 20, color: '#facc15', done: 'Mastered' },
];

/** Fraction of a test you need to get right to pass it. */
export const PASS_RATIO = 0.7;
export const passMark = (total) => Math.ceil(total * PASS_RATIO);

/** `planned` lists skills that are on the roadmap but not built yet. */
export const LEVELS = [
  { num: 1, name: 'Level 1', tag: 'Basics', weeks: 'weeks 1–3', color: '#fbbf24', planned: [] },
  {
    num: 2,
    name: 'Level 2',
    tag: 'Intermediate',
    weeks: 'weeks 4–8',
    color: '#7dd3fc',
    planned: [
      { title: 'Packages & modules' },
      { title: 'Virtual environments', note: 'use uv' },
      { title: 'Files & APIs' },
      { title: 'Type hints & Pydantic' },
      { title: 'Good habits', note: 'clear names · tests · no hard-coded keys' },
      { title: 'Small projects', note: 'automate · play with APIs' },
    ],
  },
  {
    num: 3,
    name: 'Level 3',
    tag: 'Advanced',
    weeks: 'pick one track, or explore them all',
    color: '#2dd4bf',
    planned: [
      { title: 'Data science', note: 'NumPy · pandas · scikit-learn' },
      { title: 'AI engineering', note: 'LLM APIs · RAG · agents · evals' },
      { title: 'Web & automation', note: 'Streamlit · FastAPI' },
    ],
  },
];

/** Order here is the suggested learning order within and across levels. */
export const SKILLS = [variables, strings, lists, dicts, json, control, functions, errors];

export const RANKS = [
  { min: 0, name: 'Hatchling' },
  { min: 150, name: 'Scripter' },
  { min: 400, name: 'Coder' },
  { min: 800, name: 'Pythonista' },
  { min: 1300, name: 'Guru' },
];
