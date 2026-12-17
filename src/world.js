import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { TESTS } from './data.js';

const ZONE_GAP = 48; // distance between level zones along the x axis
const OCEAN_SIZE = 160;
const OCEAN_SEGMENTS = 64;
const OCEAN_CELL = OCEAN_SIZE / OCEAN_SEGMENTS;

const zoneCenter = (levelNum) => new THREE.Vector3((levelNum - 1) * ZONE_GAP, 0, 0);

function overviewFor(levelNum) {
  const target = zoneCenter(levelNum);
  return { position: target.clone().add(new THREE.Vector3(0, 16, 25)), target };
}

const flat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.8, metalness: 0.05, ...extra });

const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

/** Each skill gets its own landmark shape so islands are recognisable at a glance. */
function makeLandmark(kind, color) {
  const mat = flat(color, { emissive: color, emissiveIntensity: 0.35 });
  const g = new THREE.Group();
  const add = (geo, x, y, z, material = mat) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    g.add(m);
    return m;
  };
  switch (kind) {
    case 'crates':
      add(new THREE.BoxGeometry(0.8, 0.8, 0.8), -0.5, 0.4, 0);
      add(new THREE.BoxGeometry(0.7, 0.7, 0.7), 0.5, 0.35, 0.1);
      add(new THREE.BoxGeometry(0.6, 0.6, 0.6), 0, 1.1, 0.05).rotation.y = 0.6;
      break;
    case 'ring':
      add(new THREE.TorusGeometry(0.8, 0.22, 8, 20), 0, 1.1, 0);
      break;
    case 'row':
      for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.6, 0.6 + i * 0.12, 0.6), -1.2 + i * 0.8, 0.3 + i * 0.06, 0);
      break;
    case 'octa':
      add(new THREE.OctahedronGeometry(0.9), 0, 1.0, 0);
      break;
    case 'knot':
      add(new THREE.TorusKnotGeometry(0.6, 0.2, 64, 8), 0, 1.0, 0);
      break;
    case 'nest': {
      // A glassy outer box with a solid box inside: data inside data.
      const shell = flat(color, { transparent: true, opacity: 0.35, emissive: color, emissiveIntensity: 0.2 });
      add(new THREE.BoxGeometry(1.5, 1.5, 1.5), 0, 0.85, 0, shell);
      add(new THREE.BoxGeometry(0.7, 0.7, 0.7), 0, 0.85, 0).rotation.y = 0.5;
      break;
    }
    case 'spike':
      add(new THREE.TetrahedronGeometry(0.95), 0, 1.0, 0);
      add(new THREE.SphereGeometry(0.2, 10, 8), 0, 2.2, 0);
      break;
    default:
      add(new THREE.IcosahedronGeometry(0.85, 0), 0, 0.95, 0);
  }
  return g;
}

function makeTree(x, z, scale = 1) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.3, 5), flat(0x6b4a2b));
  trunk.position.y = 0.15;
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.8, 6), flat(0x1f6f4a));
  crown.position.y = 0.65;
  g.add(trunk, crown);
  g.position.set(x, 0.7, z);
  g.scale.setScalar(scale);
  return g;
}

function makeCloud(x, y, z) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x9db4e8, flatShading: true, roughness: 1, transparent: true, opacity: 0.35 });
  [[0, 0, 0, 1.4], [1.3, -0.1, 0.2, 1.0], [-1.2, -0.15, -0.1, 1.1]].forEach(([dx, dy, dz, s]) => {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), mat);
    m.position.set(dx, dy, dz);
    m.scale.y = 0.55;
    g.add(m);
  });
  g.position.set(x, y, z);
  return g;
}

/**
 * Builds the 3D world inside `container`.
 * Throws if WebGL is unavailable so the caller can fall back to a 2D-only UI.
 */
export function createWorld(container, skills, { onSelect, isPassed }) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const labelRenderer = new CSS2DRenderer();
  labelRenderer.domElement.className = 'labels';
  container.appendChild(labelRenderer.domElement);

  const scene = new THREE.Scene();
  const SKY = 0x0a1030;
  scene.background = new THREE.Color(SKY);
  scene.fog = new THREE.FogExp2(SKY, 0.02);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
  const firstLevel = Math.min(...skills.map((s) => s.level));
  const levelsInUse = [...new Set(skills.map((s) => s.level))].sort((a, b) => a - b);
  let currentLevel = firstLevel;
  camera.position.copy(overviewFor(currentLevel).position);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 6;
  controls.maxDistance = 38;
  controls.maxPolarAngle = Math.PI / 2 - 0.08;
  controls.autoRotateSpeed = 0.5;
  controls.target.copy(overviewFor(currentLevel).target);

  // Lighting
  scene.add(new THREE.HemisphereLight(0x8fb4ff, 0x1a1030, 1.0));
  const moon = new THREE.DirectionalLight(0xcfe0ff, 1.6);
  moon.position.set(-8, 14, 6);
  scene.add(moon);

  // Ocean: a flat-shaded plane whose vertices ripple. It follows the camera target in whole grid
  // steps, and waves are computed from world coordinates so the pattern doesn't slide.
  const oceanGeo = new THREE.PlaneGeometry(OCEAN_SIZE, OCEAN_SIZE, OCEAN_SEGMENTS, OCEAN_SEGMENTS);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanPos = oceanGeo.attributes.position;
  const oceanBase = oceanPos.array.slice();
  const ocean = new THREE.Mesh(
    oceanGeo,
    new THREE.MeshStandardMaterial({ color: 0x0e4a6b, flatShading: true, roughness: 0.55, metalness: 0.15 }),
  );
  ocean.position.y = -0.6;
  scene.add(ocean);

  // Stars (follow the camera target so they stay overhead)
  const starCount = 600;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 0.9 + 0.05); // upper hemisphere only
    const r = 120;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, fog: false }));
  scene.add(stars);

  // Clouds, kept high and far from the camera so they never cover islands or UI.
  const cloudMinX = -40;
  const cloudMaxX = (Math.max(...levelsInUse) - 1) * ZONE_GAP + 40;
  const clouds = [];
  const cloudCount = 4 + levelsInUse.length * 2;
  for (let i = 0; i < cloudCount; i++) {
    const x = cloudMinX + ((i + 0.5) / cloudCount) * (cloudMaxX - cloudMinX);
    const cloud = makeCloud(x, 12 + (i % 3) * 1.5, -14 - ((i * 7) % 3) * 8);
    clouds.push(cloud);
    scene.add(cloud);
  }

  // Islands, laid out in a ring per level.
  const islands = new Map();
  levelsInUse.forEach((levelNum) => {
    const inLevel = skills.filter((s) => s.level === levelNum);
    const radius = Math.max(9, inLevel.length * 1.4);
    const center = zoneCenter(levelNum);
    inLevel.forEach((skill, i) => {
      const angle = (i / inLevel.length) * Math.PI * 2 - Math.PI / 2;
      const color = new THREE.Color(skill.color);
      const group = new THREE.Group();
      group.position.set(center.x + Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      group.userData.skillId = skill.id;

      const rock = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.6, 1.6, 8), flat(0x6b5b4b));
      rock.position.y = -0.4;
      const grass = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.3, 8), flat(color.clone().multiplyScalar(0.55)));
      grass.position.y = 0.55;
      group.add(rock, grass);

      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + i * 0.7;
        group.add(makeTree(Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0.8 + ((k * 37 + i * 11) % 5) * 0.08));
      }

      const landmark = makeLandmark(skill.landmark, color);
      landmark.position.y = 0.7;
      group.add(landmark);

      // One crystal per test. They light up when the test is passed.
      const crystals = TESTS.map((test, k) => {
        const crystal = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.3),
          new THREE.MeshStandardMaterial({ color: 0x44506a, emissive: 0x000000, flatShading: true, transparent: true, opacity: 0.55 }),
        );
        crystal.position.set((k - 0.5) * 0.9, 3.3, 0);
        crystal.userData.testColor = new THREE.Color(test.color);
        group.add(crystal);
        return crystal;
      });

      // Ring on the water: bright when selected, faint when hovered or suggested.
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.8, 3.05, 40),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.2;
      group.add(ring);

      const labelEl = document.createElement('div');
      labelEl.className = 'island-label';
      labelEl.innerHTML = `<span class="ico"></span><span class="name"></span><span class="pips"><i></i><i></i></span>`;
      labelEl.querySelector('.ico').textContent = skill.icon;
      labelEl.querySelector('.name').textContent = skill.title;
      const label = new CSS2DObject(labelEl);
      label.position.set(0, 4.3, 0);
      group.add(label);

      scene.add(group);
      islands.set(skill.id, {
        skill,
        group,
        landmark,
        crystals,
        ring,
        pips: [...labelEl.querySelectorAll('.pips i')],
        phase: (i + levelNum) * 1.3,
      });
    });
  });

  // State
  let hovered = null;
  let selected = null;
  let recommended = null;
  let tween = null;

  function refresh() {
    islands.forEach(({ skill, crystals, pips }) => {
      TESTS.forEach((test, k) => {
        const passed = isPassed(skill.id, test.id);
        const mat = crystals[k].material;
        const c = crystals[k].userData.testColor;
        mat.color.set(passed ? c : 0x44506a);
        mat.emissive.set(passed ? c : 0x000000);
        mat.emissiveIntensity = passed ? 0.9 : 0;
        mat.opacity = passed ? 1 : 0.55;
        pips[k].style.setProperty('--p', test.color);
        pips[k].classList.toggle('on', passed);
      });
    });
  }

  function flyTo(position, target, duration = 1.2) {
    if (reduceMotion) {
      camera.position.copy(position);
      controls.target.copy(target);
      return;
    }
    tween = {
      t: 0,
      duration,
      fromP: camera.position.clone(),
      fromT: controls.target.clone(),
      toP: position.clone(),
      toT: target.clone(),
    };
  }

  function focus(id) {
    const isl = islands.get(id);
    if (!isl) return;
    selected = id;
    currentLevel = isl.skill.level;
    const p = isl.group.position;
    const narrow = window.innerWidth < 820;
    const offset = new THREE.Vector3(0, 4.5, 9.5);
    // Shift the view so the island sits in the free area beside the lesson panel.
    const target = p.clone().add(new THREE.Vector3(0, 1.2, 0));
    if (narrow) {
      target.y -= 2.6; // the bottom sheet covers the lower half
    } else {
      const dist = offset.length();
      const halfWidth = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
      target.x += 0.3 * halfWidth;
    }
    flyTo(target.clone().add(offset), target);
  }

  /** Show a whole level zone. Does nothing for levels that have no islands yet. */
  function showLevel(levelNum) {
    if (!levelsInUse.includes(levelNum)) return;
    selected = null;
    currentLevel = levelNum;
    const view = overviewFor(levelNum);
    flyTo(view.position, view.target, 1.4);
  }

  function reset() {
    showLevel(currentLevel);
  }

  function setRecommended(id) {
    recommended = id;
  }

  // Picking
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function pick(ev) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([...islands.values()].map((i) => i.group), true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.skillId) o = o.parent;
    return o ? o.userData.skillId : null;
  }

  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY };
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    down = null;
    if (moved > 6) return; // it was a drag, not a click
    const id = pick(e);
    if (id) onSelect(id);
  });
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (e.buttons) return;
    hovered = pick(e);
    renderer.domElement.style.cursor = hovered ? 'pointer' : 'grab';
  });
  renderer.domElement.addEventListener('pointerleave', () => {
    hovered = null;
  });

  // Sizing
  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h);
    labelRenderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();
  refresh();

  // Animation loop
  const timer = new THREE.Timer();
  renderer.setAnimationLoop(() => {
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05);
    const t = timer.getElapsed();

    if (tween) {
      tween.t += dt;
      const k = easeInOut(Math.min(tween.t / tween.duration, 1));
      camera.position.lerpVectors(tween.fromP, tween.toP, k);
      controls.target.lerpVectors(tween.fromT, tween.toT, k);
      if (tween.t >= tween.duration) tween = null;
    }
    controls.enabled = !tween;
    controls.autoRotate = !reduceMotion && !tween && selected === null;
    controls.update();

    // Keep the ocean and stars under and over whatever the camera is looking at.
    ocean.position.x = Math.round(controls.target.x / OCEAN_CELL) * OCEAN_CELL;
    stars.position.x = controls.target.x;

    if (!reduceMotion) {
      for (let i = 0; i < oceanPos.count; i++) {
        const x = oceanBase[i * 3] + ocean.position.x;
        const z = oceanBase[i * 3 + 2];
        oceanPos.setY(i, Math.sin(x * 0.5 + t) * 0.14 + Math.cos(z * 0.4 + t * 0.8) * 0.14);
      }
      oceanPos.needsUpdate = true;
      clouds.forEach((c, i) => {
        c.position.x += dt * (0.25 + i * 0.03);
        if (c.position.x > cloudMaxX) c.position.x = cloudMinX;
      });
    }

    islands.forEach((isl, id) => {
      const hot = id === hovered || id === selected;
      isl.group.scale.setScalar(THREE.MathUtils.damp(isl.group.scale.x, hot ? 1.06 : 1, 8, dt));
      let ringTarget = 0;
      if (id === recommended) ringTarget = 0.3 + (reduceMotion ? 0 : 0.2 * Math.sin(t * 2.2));
      if (id === hovered) ringTarget = 0.5;
      if (id === selected) ringTarget = 0.9;
      isl.ring.material.opacity = THREE.MathUtils.damp(isl.ring.material.opacity, ringTarget, 8, dt);
      if (reduceMotion) return;
      isl.group.position.y = Math.sin(t * 0.8 + isl.phase) * 0.08;
      isl.landmark.rotation.y += dt * 0.5;
      isl.crystals.forEach((c, k) => {
        c.rotation.y += dt * 1.2;
        c.position.y = 3.3 + Math.sin(t * 1.5 + k + isl.phase) * 0.12;
      });
    });

    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
  });

  return { focus, reset, refresh, showLevel, setRecommended };
}
