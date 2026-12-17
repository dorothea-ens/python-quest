import './style.css';
import { SKILLS } from './data.js';
import { isPassed, recommendedSkill } from './progress.js';
import { createWorld } from './world.js';
import { createUI } from './ui.js';

const container = document.getElementById('scene');

let world = { focus() {}, reset() {}, refresh() {}, showLevel() {}, setRecommended() {} };

function selectSkill(id) {
  world.focus(id);
  ui.openSkill(id);
}

function selectLevel(num) {
  if (SKILLS.some((s) => s.level === num)) {
    ui.closePanel();
    world.showLevel(num);
  } else {
    ui.openLevelPreview(num);
  }
}

const ui = createUI({
  onSelectSkill: selectSkill,
  onLevel: selectLevel,
  onClose: () => world.reset(),
  onProgress: () => {
    world.refresh();
    world.setRecommended(recommendedSkill()?.id ?? null);
  },
});

try {
  world = createWorld(container, SKILLS, { onSelect: selectSkill, isPassed });
  world.refresh();
  world.setRecommended(recommendedSkill()?.id ?? null);
} catch (err) {
  // No WebGL (or it failed to start). The lessons and tests still work without the 3D map.
  console.warn('3D world unavailable:', err);
  container.classList.add('no-webgl');
  container.innerHTML = '<p class="fallback">The 3D map needs WebGL, which is unavailable here. You can still pick a skill from the list.</p>';
  document.getElementById('hintBar').textContent = 'Pick a skill from the list to begin.';
}
