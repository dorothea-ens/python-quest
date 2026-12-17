import { SKILLS, LEVELS, TESTS, passMark } from './data.js';
import {
  getBest,
  isPassed,
  skillStatus,
  levelStats,
  recommendedSkill,
  record,
  totalXp,
  rankFor,
  resetProgress,
} from './progress.js';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Minimal Python highlighter. Works on raw source and escapes each piece as it goes.
const TOKEN =
  /(#.*$)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(def|return|for|in|if|elif|else|while|break|continue|pass|lambda|and|or|not|is|None|True|False|import|from|as|class|try|except|with)\b|\b(\d+(?:\.\d+)?)\b|\b(print|len|range|type|list|sorted|round|bool|int|float|str|any|all|set|dict|sum|map)\b(?=\()/gm;
const TOKEN_CLASS = ['', 'c', 's', 'k', 'n', 'f'];

function highlight(src) {
  let out = '';
  let last = 0;
  for (const m of src.matchAll(TOKEN)) {
    out += esc(src.slice(last, m.index));
    const cls = TOKEN_CLASS[m.findIndex((g, i) => i > 0 && g !== undefined)];
    out += `<span class="t-${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(src.slice(last));
}

/** `plain` skips highlighting, for tracebacks and other non-Python text. */
const codeBlock = (src, plain = false) => `<pre class="code"><code>${plain ? esc(src) : highlight(src)}</code></pre>`;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Stars are drawn with CSS so they don't depend on the user's installed fonts.
const stars = (n, total) =>
  Array.from({ length: total }, (_, i) => `<i class="star${i < n ? ' on' : ''}"></i>`).join('');

const levelOf = (num) => LEVELS.find((l) => l.num === num);

export function createUI({ onSelectSkill, onLevel, onClose, onProgress }) {
  const $ = (sel) => document.querySelector(sel);
  const panel = $('#panel');
  const skillList = $('#topicList');
  const hintBar = $('#hintBar');

  let skill = null;
  let quiz = null;

  // ---------- HUD & sidebar ----------
  function renderHud() {
    const xp = totalXp();
    const rank = rankFor(xp);
    $('#rank').textContent = rank.name;
    $('#xpText').textContent = rank.next ? `${xp} / ${rank.next.min} XP` : `${xp} XP · max rank`;
    $('#xpFill').style.width = `${Math.round(rank.ratio * 100)}%`;
    $('#xpBar').setAttribute('aria-valuenow', String(Math.round(rank.ratio * 100)));
  }

  function renderSidebar() {
    const next = recommendedSkill();
    skillList.innerHTML = LEVELS.map((lvl) => {
      const skills = SKILLS.filter((s) => s.level === lvl.num);
      const stats = levelStats(lvl.num);
      const meta = skills.length ? `${stats.learned}/${stats.total} learned` : 'Coming soon';
      const items = skills
        .map((s) => {
          const status = skillStatus(s.id);
          return `
          <button class="topic-btn${skill && skill.id === s.id ? ' active' : ''}" data-skill="${s.id}" style="--c:${s.color}">
            <span class="ico">${s.icon}</span>
            <span class="name">${esc(s.title)}</span>
            <span class="side">
              ${next && next.id === s.id ? '<span class="tag next">Next</span>' : status === 'mastered' ? '<span class="tag done">Mastered</span>' : ''}
              <span class="pips">${TESTS.map((t) => `<i class="${isPassed(s.id, t.id) ? 'on' : ''}" style="--p:${t.color}"></i>`).join('')}</span>
            </span>
          </button>`;
        })
        .join('');
      return `
        <section class="level-group" style="--lc:${lvl.color}">
          <button class="level-head" data-level="${lvl.num}">
            <span class="lh-name">${lvl.name}</span>
            <span class="lh-tag">${esc(lvl.tag)}</span>
            <span class="lh-meta">${meta}</span>
          </button>
          ${items}
        </section>`;
    }).join('');
  }

  function refreshAll() {
    renderHud();
    renderSidebar();
    onProgress();
  }

  // ---------- Panel ----------
  function show(html, focusSel = '[data-focus]') {
    panel.innerHTML = html;
    panel.hidden = false;
    panel.classList.add('open');
    hintBar.hidden = true;
    const el = panel.querySelector(focusSel) ?? panel.querySelector('h2');
    if (el) el.focus({ preventScroll: true });
  }

  function closePanel() {
    skill = null;
    quiz = null;
    panel.hidden = true;
    panel.classList.remove('open');
    hintBar.hidden = false;
    renderSidebar();
    onClose();
  }

  function head(item, crumb) {
    return `
      <div class="p-head" style="--c:${item.color}">
        <span class="p-ico">${item.icon}</span>
        <div>
          <h2 tabindex="-1" data-focus>${esc(item.title)}</h2>
          ${crumb ? `<div class="crumb">${crumb}</div>` : ''}
        </div>
        <button class="x" data-action="close" aria-label="Close panel">×</button>
      </div>`;
  }

  function renderSkill() {
    const s = skill;
    const lvl = levelOf(s.level);
    const status = skillStatus(s.id);
    const statusBadge =
      status === 'new' ? '' : `<span class="badge" style="--l:${status === 'mastered' ? TESTS[1].color : TESTS[0].color}">${status === 'mastered' ? 'Mastered' : 'Learned'}</span>`;

    const cards = TESTS.map((t) => {
      const qs = s.tests[t.id];
      const need = passMark(qs.length);
      const best = getBest(s.id, t.id);
      const state = best.played
        ? `<span class="stars" role="img" aria-label="${best.correct} of ${best.total} correct" style="color:${t.color}">${stars(best.correct, best.total)}</span>
           <span class="pts">${best.points} pts · ${best.passed ? t.done : 'not passed yet'}</span>`
        : `<span class="pts">Not played yet</span>`;
      return `
        <button class="level" data-action="start" data-test="${t.id}" style="--l:${t.color}">
          <span class="lv-name">${t.label}</span>
          <span class="lv-blurb">${t.blurb} · ${qs.length} questions · pass with ${need}</span>
          <span class="lv-status">${state}</span>
        </button>`;
    }).join('');

    show(`
      ${head(s, `${esc(lvl.name)} · ${esc(lvl.tag)} ${statusBadge}`)}
      <div class="p-body">
        <p class="lead">${esc(s.summary)}</p>
        <h3>Key ideas</h3>
        <ul class="points">${s.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <h3>Example</h3>
        ${codeBlock(s.example, s.examplePlain)}
        <div class="challenge"><strong>Try it yourself</strong><p>${esc(s.challenge)}</p></div>
        <h3>Tests</h3>
        <p class="muted">Pass Practice to mark the skill learned. Pass Challenge to master it. Hints cost points.</p>
        <div class="levels">${cards}</div>
      </div>`);
  }

  function renderLevelPreview(num) {
    const lvl = levelOf(num);
    show(`
      ${head({ icon: '🗺️', color: lvl.color, title: `${lvl.name}: ${lvl.tag}` }, esc(lvl.weeks))}
      <div class="p-body">
        <p class="lead">These skills are planned for this level. They are not playable yet.</p>
        <h3>Planned skills</h3>
        <ul class="points planned">
          ${lvl.planned.map((p) => `<li><strong>${esc(p.title)}</strong>${p.note ? `<span class="muted"> · ${esc(p.note)}</span>` : ''}</li>`).join('')}
        </ul>
        <p class="muted small">Everything stays open, so you can start any skill at any time. Level 1 is ready now.</p>
      </div>`);
  }

  // ---------- Quiz ----------
  function startQuiz(testId) {
    const test = TESTS.find((t) => t.id === testId);
    // Questions keep their authored order (easier first). Only the answer options are shuffled.
    const qs = skill.tests[testId].map((q) => ({ ...q, options: shuffle([q.answer, ...q.wrong]) }));
    quiz = { test, qs, i: 0, correct: 0, points: 0, hints: 0, chosen: null, lastCorrect: false, results: [] };
    renderQuestion();
  }

  const questionPoints = () => Math.round(quiz.test.base * (1 - 0.25 * quiz.hints));

  function renderQuestion(focusSel = 'h2') {
    const q = quiz.qs[quiz.i];
    const answered = quiz.chosen !== null;
    const hintsShown = q.hints.slice(0, quiz.hints);
    const canHint = !answered && quiz.hints < q.hints.length;
    const gain = answered && quiz.lastCorrect ? questionPoints() : 0;

    const opts = q.options
      .map((o, idx) => {
        let cls = 'opt';
        if (answered) {
          if (o === q.answer) cls += ' right';
          else if (idx === quiz.chosen) cls += ' wrong';
        }
        return `<button class="${cls}${q.code ? ' mono' : ''}" data-action="choose" data-idx="${idx}" ${answered ? 'disabled' : ''}>
          <span class="key">${idx + 1}</span><span class="txt">${esc(o)}</span></button>`;
      })
      .join('');

    const isLast = quiz.i === quiz.qs.length - 1;
    const feedback = answered
      ? `<div class="feedback ${quiz.lastCorrect ? 'ok' : 'no'}" role="status">
           <strong>${quiz.lastCorrect ? `Correct! +${gain} pts` : 'Not quite.'}</strong>
           <p>${esc(q.why)}</p>
         </div>
         <button class="primary" data-action="next" data-focus-next>${isLast ? 'See results' : 'Next question'}</button>`
      : '';

    show(
      `
      ${head(skill, `<span class="badge" style="--l:${quiz.test.color}">${quiz.test.label}</span> Question ${quiz.i + 1} of ${quiz.qs.length}`)}
      <div class="p-body">
        <div class="progress" aria-hidden="true">${quiz.qs.map((_, k) => `<i class="${k < quiz.i ? 'done' : k === quiz.i ? 'cur' : ''}"></i>`).join('')}</div>
        <p class="q">${esc(q.q)}</p>
        ${q.code ? codeBlock(q.code, q.plain) : ''}
        ${q.code && !q.plain && !answered ? '<p class="muted small">Predict the result in your head first, then pick.</p>' : ''}
        <div class="opts">${opts}</div>
        ${hintsShown.map((h, k) => `<div class="hint"><strong>Hint ${k + 1}</strong> ${esc(h)}</div>`).join('')}
        ${
          canHint
            ? `<button class="ghost" data-action="hint" data-focus-hint>💡 ${quiz.hints === 0 ? 'Need a hint?' : 'Another hint'} <span class="muted">(−25% points)</span></button>`
            : ''
        }
        ${feedback}
      </div>`,
      focusSel,
    );
  }

  function choose(idx) {
    const q = quiz.qs[quiz.i];
    if (quiz.chosen !== null) return;
    quiz.chosen = idx;
    quiz.lastCorrect = q.options[idx] === q.answer;
    if (quiz.lastCorrect) {
      quiz.correct += 1;
      quiz.points += questionPoints();
    }
    quiz.results.push({ q, ok: quiz.lastCorrect });
    renderQuestion('[data-focus-next]');
  }

  function next() {
    quiz.i += 1;
    quiz.chosen = null;
    quiz.lastCorrect = false;
    quiz.hints = 0;
    if (quiz.i >= quiz.qs.length) renderResults();
    else renderQuestion('h2');
  }

  function renderResults() {
    const { test, correct, points, results } = quiz;
    const total = results.length;
    const outcome = record(skill.id, test.id, correct, total, points);
    refreshAll();

    const missed = results.filter((r) => !r.ok);
    const isPractice = test.id === 'practice';
    const nextSkill = SKILLS[SKILLS.findIndex((s) => s.id === skill.id) + 1];

    let headline;
    if (!outcome.passed) headline = `You need ${passMark(total)} of ${total} to pass. Review the notes below and try again.`;
    else if (outcome.firstPass) headline = isPractice ? 'Skill learned! A crystal lights up.' : 'Skill mastered! Both crystals are lit.';
    else headline = 'Passed again.';

    const followUp =
      outcome.passed && isPractice
        ? `<button class="secondary" data-action="start" data-test="challenge">Next: Challenge</button>`
        : outcome.passed && nextSkill
          ? `<button class="secondary" data-action="skill" data-id="${nextSkill.id}">Next skill: ${esc(nextSkill.title)}</button>`
          : '';

    show(`
      ${head(skill, `<span class="badge" style="--l:${test.color}">${test.label}</span> Results`)}
      <div class="p-body results">
        <div class="big-stars" role="img" aria-label="${correct} of ${total} correct" style="color:${test.color}">${stars(correct, total)}</div>
        <p class="score">${correct} / ${total} correct · ${points} pts${outcome.newBest ? ' · new best!' : ''}</p>
        <p class="lead">${esc(headline)}</p>
        ${
          missed.length
            ? `<h3>Worth another look</h3>${missed
                .map(
                  ({ q }) => `
              <div class="review">
                <p class="q">${esc(q.q)}</p>
                ${q.code ? codeBlock(q.code, q.plain) : ''}
                <p><strong>Answer:</strong> <code>${esc(q.answer)}</code></p>
                <p class="muted">${esc(q.why)}</p>
              </div>`,
                )
                .join('')}`
            : '<p class="muted">Flawless. Retry with fewer hints for a better score, or move on.</p>'
        }
        <div class="actions">
          <button class="primary" data-action="start" data-test="${test.id}">Try again</button>
          ${followUp}
          <button class="ghost" data-action="back">Back to lesson</button>
        </div>
      </div>`);
  }

  // ---------- Events ----------
  panel.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    switch (btn.dataset.action) {
      case 'close':
        return closePanel();
      case 'back':
        quiz = null;
        return renderSkill();
      case 'start':
        return startQuiz(btn.dataset.test);
      case 'skill':
        return onSelectSkill(btn.dataset.id);
      case 'choose':
        return choose(Number(btn.dataset.idx));
      case 'hint':
        quiz.hints += 1;
        return renderQuestion('[data-focus-hint]');
      case 'next':
        return next();
    }
  });

  skillList.addEventListener('click', (e) => {
    const skillBtn = e.target.closest('[data-skill]');
    if (skillBtn) return onSelectSkill(skillBtn.dataset.skill);
    const levelBtn = e.target.closest('[data-level]');
    if (levelBtn) onLevel(Number(levelBtn.dataset.level));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) return closePanel();
    // Number keys pick answers during a quiz.
    if (quiz && quiz.chosen === null && quiz.i < quiz.qs.length && /^[1-4]$/.test(e.key) && !e.metaKey && !e.ctrlKey) {
      const idx = Number(e.key) - 1;
      if (idx < quiz.qs[quiz.i].options.length) choose(idx);
    }
  });

  $('#resetBtn').addEventListener('click', () => {
    if (confirm('Reset all progress? This clears your XP and crystals.')) {
      resetProgress();
      refreshAll();
      if (skill) {
        quiz = null;
        renderSkill();
      }
    }
  });

  refreshAll();

  return {
    openSkill(id) {
      skill = SKILLS.find((s) => s.id === id);
      quiz = null;
      renderSidebar();
      renderSkill();
    },
    openLevelPreview(num) {
      skill = null;
      quiz = null;
      renderSidebar();
      renderLevelPreview(num);
    },
    closePanel,
  };
}
