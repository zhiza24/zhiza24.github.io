'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '../game_commercial');
const context = { console, Date, Math, JSON, Object, Array, Number, String };
context.window = context;
vm.runInNewContext(fs.readFileSync(path.join(root, 'background-state-16-data.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'background-state-16-engine.js'), 'utf8'), context);
const D = context.GBGS16;
const E = context.GBackgroundState16;
const engine = fs.readFileSync(path.join(root, 'background-state-16-engine.js'), 'utf8');

// The current commercial study is v5: 21 situations across five life spheres,
// six protective states and seven resource states. Keep tests tied to this data,
// not to the retired 16-question/five-label model.
assert.equal(D.version, 5, 'commercial background-state data version');
assert.equal(D.Q.length, 21, 'commercial study must contain 21 situations');
assert.equal(D.SPHERES.length, 5, 'commercial study must cover five life spheres');
assert.deepEqual(Object.keys(D.PROFILES).sort(),
  ['NT','P1','P2','P3','P4','P5','P6','P7','RZ','SR','TI','ZH','ZS'].sort());
const groups = {};
for (const [id, profile] of Object.entries(D.PROFILES)) {
  (groups[profile.group] ||= []).push(id);
}
assert.equal(groups.protective.length, 6);
assert.equal(groups.resource.length, 7);

const perSphere = {};
const available = {};
for (const id of Object.keys(D.PROFILES)) available[id] = new Set();
for (const q of D.Q) {
  perSphere[q[1]] = (perSphere[q[1]] || 0) + 1;
  assert.ok(q[0] && typeof q[2] === 'string', 'each situation has an id and prompt');
  assert.equal(q[3].length, 8, q[0] + ' must have eight response options');
  for (const option of q[3]) {
    assert.ok(D.PROFILES[option[1]], q[0] + ' option must map to a known state: ' + option[1]);
    available[option[1]].add(q[1]);
  }
}
assert.deepEqual(Object.values(perSphere).sort((a,b)=>a-b), [4,4,4,4,5]);
assert.equal(Object.keys(perSphere).length, 5);

function answersFor(id) {
  const answers = {};
  D.Q.forEach(q => {
    const opt = q[3].findIndex(x => x[1] === id);
    if (opt >= 0) answers[q[0]] = { primary: id, opt };
  });
  return answers;
}

// Each of the 13 states must be capable of becoming a leader when its
// available responses repeat across the spheres represented in the study.
for (const id of Object.keys(D.PROFILES)) {
  const answers = answersFor(id);
  const result = E.calculate(answers, {});
  const group = D.PROFILES[id].group === 'resource' ? result.groups.resource : result.groups.protective;
  assert.ok(group.leaders.includes(id), id + ' must be eligible as a leading state');
  assert.ok(available[id].size >= 2, id + ' must occur across at least two spheres');
  const scored = E.calculate(answers, { ['c_' + id]: D.ECHO_OPTS[0] });
  const family = scored.families.find(x => x.id === id);
  const grouped = (D.PROFILES[id].group === 'resource' ? scored.groups.resource : scored.groups.protective).families.find(x => x.id === id);
  assert.ok(family.maxPoints > 0, id + ' must have a positive state-specific scoring ceiling');
  assert.equal(family.intensity, Math.max(0, Math.min(100, Math.round(family.points / family.maxPoints * 100))));
  assert.equal(grouped.intensity, family.intensity, id + ' group summary must expose the same independent intensity');
}

// A selected first response contributes two evidence points; a secondary
// response contributes one, while the result keeps both roles explicit.
const first = D.Q[0];
const primaryId = first[3][0][1];
const secondaryId = first[3].find(x => x[1] !== primaryId)[1];
const weighted = E.calculate({
  [first[0]]: { primary: primaryId, opt: 0, secondary: secondaryId }
}, {});
assert.ok(weighted.evidence.some(x => x.family === primaryId && x.role === 'primary' && x.points === 2));
assert.ok(weighted.evidence.some(x => x.family === secondaryId && x.role === 'secondary' && x.points === 1));

// Protective and resource groups are scored independently.
const mixed = {};
D.Q.forEach(q => {
  const si = q[1];
  if ([0,2].includes(si)) {
    const opt = q[3].findIndex(x => x[1] === 'NT');
    if (opt >= 0) mixed[q[0]] = { primary: 'NT', opt };
  } else if ([1,3].includes(si)) {
    const opt = q[3].findIndex(x => x[1] === 'P1');
    if (opt >= 0) mixed[q[0]] = { primary: 'P1', opt };
  }
});
const split = E.calculate(mixed, {});
assert.ok(split.groups.protective.leaders.includes('NT'));
assert.ok(split.groups.resource.leaders.includes('P1'));

// The legacy map compares each protective state with the strongest one;
// it does not distribute a shared 100% pool across the states.
const ratioAnswers = {};
D.Q.forEach((q, i) => {
  const id = i % 2 ? 'RZ' : 'SR';
  const opt = q[3].findIndex(x => x[1] === id);
  if (opt >= 0) ratioAnswers[q[0]] = { primary: id, opt };
});
const relative = E.calculate(ratioAnswers, {});
const protective = relative.groups.protective.families;
const maxProtective = Math.max(...protective.map(x => x.points));
assert.equal(Math.max(...protective.map(x => x.sharePercent)), 100);
assert.equal(Math.max(...protective.map(x => x.sharePercent)), 100);
assert.ok(engine.includes('finalMaxProtectivePoints') && engine.indexOf('finalMaxProtectivePoints') > engine.indexOf('stratTo[sid]='), 'shared background map must be recalculated after all score additions');
for (const state of protective) {
  assert.equal(state.sharePercent, maxProtective ? Math.round(state.points / maxProtective * 1000) / 10 : 0);
}
assert.ok(protective.reduce((sum, x) => sum + x.sharePercent, 0) > 100,
  'relative state percentages must not be normalized to a shared 100%');

const skipped = {};
D.Q.forEach(q => { skipped[q[0]] = { skipped: true }; });
const empty = E.calculate(skipped, {});
assert.equal(empty.coverage.answered, 0);
assert.equal(empty.coverage.skipped, 21);
assert.equal(empty.status, 'preliminary');

const styleOption = D.STYLE[0][2][0][0];
const style = E.style({ [D.STYLE[0][0]]: styleOption });
assert.equal(style.answered, 1);

const ui = fs.readFileSync(path.join(root, 'background-state-16.js'), 'utf8');
new Function(ui);
assert.ok(ui.includes("function topStatesHtml(r)"), 'three leading states must render as percentage sliders');
assert.ok(ui.includes("bg16-scorehead") && ui.includes("bg16-scoretrack") && ui.includes("'+pct+'%</strong>"),
  'each leading state must show its percentage and slider');
assert.ok(ui.includes("topStatesHtml(r)+fullStateMapHtml(r)+groupResult(r,'protective','Главное, что показали ответы')"),
  'top three sliders and complete map must appear before the detailed interpretation');
assert.ok(!ui.includes("topHtml(r)"), 'remove the old relative bars without percentages');
assert.ok(ui.includes("function fullStateMapHtml(r)"), 'full map must rank every protective and resource state');
assert.ok(ui.includes("ordered('protective')") && ui.includes("ordered('resource')"),
  'protective and resource states must be ranked separately');
assert.ok(ui.includes(`width:'+pct+'%\"></b>`), 'map bars must use the same percentage as their labels');
assert.ok(ui.includes("subsHtml(id)"), 'intermediate manifestations must be shown under each protective state');

for (const phrase of [
  'Твое ведущее фоновое состояние',
  'Твой ресурс',
  'Куда направить внимание',
  'Вопрос для дальнейшего исследования',
  'Карта фоновых состояний'
]) {
  assert.ok(ui.includes(phrase), 'result UI must include: ' + phrase);
}

const tasks = fs.readFileSync(path.join(root, 'tasks.html'), 'utf8');
const practice = fs.readFileSync(path.join(root, 'background-state-practice.js'), 'utf8');
const tracker = fs.readFileSync(path.join(root, 'proto/circle.js'), 'utf8');
assert.ok(tasks.includes('background-state-practice.js?v=36'), 'tasks must load the shared state-practice screen');

assert.ok(practice.includes('migrate=d.progressSeedVersion!==5'), 'practice slider seed migration must correct the inverted initial position');
assert.ok(practice.includes("r.style.setProperty('--sp-split',v+'%')"), 'practice slider track color must change at the thumb position');
assert.ok(practice.includes('step="0.1"'), 'practice slider must preserve decimal source percentages');
assert.ok(practice.includes('Number(source.version)<11') && practice.includes('version:11,'), 'practice state map must refresh to the decimal-precision source');
assert.ok(practice.includes('Math.round(pct*10)/10'), 'practice map must preserve tenths from the shared result');
assert.ok(practice.includes('Math.round((Number(value)||0)*10)/10'), 'slider percentages must be rounded to tenths and avoid floating-point tails');
assert.ok(practice.includes('formatPercent(100-v)'), 'slider labels must display clean percentages');
assert.ok(practice.includes('Нужно заслужить'), 'practice labels must avoid gendered slash forms');
assert.ok(practice.includes("location.hash==='#background-practice'"), 'the shared practice screen must open from the tracker deep link');
assert.ok(tracker.includes("if(d.openPractice==='states'){location.href='tasks.html?from=tracker#background-practice';return}"), 'tracker must open the shared tasks practice instead of rendering a duplicate');
console.log('PASS: commercial background state v5 — 21 situations, five spheres, 13 states, evidence weighting, independent protective/resource scoring, skip handling, recovery style, and result UI.');
