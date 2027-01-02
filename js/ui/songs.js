// Setlist, the song panel shared by every music mode, and the results page.
import { h, fmtTime, pct, starRow, toggle, slider, segmented, toast } from './dom.js';
import { SETLIST, getSong } from '../songs/arranger.js';
import { DIFFS, DIFF_NAMES, LANES } from '../core/chart.js';
import { settings, setSetting, getScores, scoreKey, scoreDiff, TOUCH } from '../core/store.js';
import { drumChart } from '../core/drum.js';
import { keyName } from '../input/input.js';
import { connectedPads, mapFor } from '../input/gamepad.js';

const bestStars = (id, scores) => Math.max(0, ...[...DIFFS, 'adaptive'].flatMap((d) => ['tap', 'drum'].map((m) => scores[scoreKey(id, scoreDiff(d, m))]?.stars || 0)));

export function setlistScreen(app, el, pick) {
  const scores = getScores(), list = h('ol.setlist'), detail = h('div.detail');
  const select = (id) => { app.lastSong = id; for (const b of list.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.id === id)); const def = SETLIST.find((s) => s.id === id), song = getSong(id); detail.replaceChildren(songPanel(app, { song, def, launch: (o) => app.play({ song, ...o, back: () => app.go('setlist', id) }), tools: h('button.btn.two', { onclick: () => app.duelSetup({ song, back: () => app.go('setlist', id) }) }, 'Two players') })); };
  for (const s of SETLIST) list.append(h('li', {}, h('button', { 'data-id': s.id, 'data-no': s.no, onclick: () => { select(s.id); if (innerWidth <= 900) detail.scrollIntoView({ behavior: settings.reduced ? 'auto' : 'smooth' }); }, ondblclick: () => detail.querySelector('.go')?.click() }, h('span.t', {}, s.title), s.tag && h('em', {}, s.tag), h('small', {}, s.by, bestStars(s.id, scores) ? starRow(bestStars(s.id, scores), 'mini') : null))));
  // find a song: by kind, by typing, or both
  const plain = (x) => x.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase(), none = h('p.dim.none', { hidden: true }, 'No song matches.');
  const filter = () => { const q = plain(find.value.trim()); let n = 0; for (const li of list.children) { const s = SETLIST.find((x) => x.id === li.firstChild.dataset.id), kind = app.kind === 'all' || s.style === app.kind || (app.kind === 'jazz' && s.style === 'new'); li.hidden = !(kind && plain(`${s.title} ${s.by}`).includes(q)); n += !li.hidden; } none.hidden = n > 0; };
  const find = h('input.find', { type: 'search', placeholder: 'Find a song', 'aria-label': 'Find a song', oninput: filter }); app.kind ||= 'all';
  const kinds = h('div.kinds', { role: 'group', 'aria-label': 'Kind of music' }, [['all', 'All'], ['classical', 'Classical'], ['folk', 'Folk'], ['jazz', 'Jazz & blues'], ['new', 'New in 2027']].map(([v, text]) => h('button', { type: 'button', 'data-kind': v, 'aria-pressed': String(app.kind === v), onclick: (e) => { app.kind = v; for (const b of kinds.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); filter(); } }, text)));
  el.append(h('div.cols', {}, h('section.paper', {}, h('h2', {}, 'Tonight'), find, kinds, list, none), detail)); filter();
  select(SETLIST.some((s) => s.id === pick) ? pick : app.lastSong && SETLIST.some((s) => s.id === app.lastSong) ? app.lastSong : 'ode');
}

/** Everything you choose before playing a song. */
export function songPanel(app, { song, def = {}, launch, tools }) {
  const scores = getScores(), has = (d) => d === 'adaptive' || song.charts[d]?.length > 0; let diff = has(settings.diff) ? settings.diff : DIFFS.find(has) || 'easy';
  let auto = false, practice = false, loop = true, speed = 0.75, a = 0, b = song.sections.length - 1;
  const best = h('p.best'), keys = h('p.keys'), levels = h('div');
  const drawLevels = () => levels.replaceChildren(segmented([...DIFFS, 'adaptive'].filter(has).map((d) => { const r = scores[scoreKey(song.id, scoreDiff(d))]; return [d, DIFF_NAMES[d], r ? starRow(r.stars, 'mini') : null]; }), diff, (v) => { diff = v; setSetting('diff', v); info(); }, 'Difficulty'));
  const info = () => {
    const drum = settings.input === 'drum', r = scores[scoreKey(song.id, scoreDiff(diff))], adapt = diff === 'adaptive', n = adapt ? 0 : song.charts[diff].length, rolls = drum && !adapt ? drumChart(song, diff).rolls.length : 0;
    best.replaceChildren(r ? h('span', {}, starRow(r.stars), ` ${r.score.toLocaleString('en-US')} · ${pct(r.accuracy)} · longest streak ${r.streak}${r.fc ? ' · full combo' : ''}`) : 'No score yet', h('small', {}, adapt ? 'Gets harder while you play well and easier when you struggle. Can’t fail.' : `${n} notes, ${drum ? `${rolls} roll${rolls === 1 ? '' : 's'}` : `${LANES[diff]} lanes`}${diff === 'easy' ? ', can’t fail' : ''}`));
    const k = settings.keys, L = LANES[diff], pad = connectedPads().find(mapFor);
    if (drum && TOUCH) { keys.textContent = 'Hit the drum head for solid gold notes and the rim for violet rings. Use both hands on big notes, and keep hitting through a roll.'; return; }
    if (drum) { keys.replaceChildren(k1frag([k.drum1[0], k.drum2[0]]), ' center, ', k1frag([k.drum0[0], k.drum3[0]]), ' rim', ...(settings.autoStar ? [] : [', ', k1frag([k.drumStar[0]]), ' star power']), '. Use both hands on big notes, and keep hitting through a roll.'); return; }
    if (TOUCH && settings.input === 'tap') { keys.textContent = 'Tap a pad as its note reaches the line. Hold for long notes, and slide that finger up or down to bend them.' + (settings.autoStar ? '' : ' Tap the star when it lights up.'); return; }
    keys.replaceChildren(...[(settings.input === 'tap' ? [k1(Array.from({ length: L }, (_, i) => k['tap' + i][0])), ' hit notes directly.', ...(settings.autoStar ? [] : [' ', k1([k.tapStar[0]]), ' star power.'])] : ['Hold ', k1(Array.from({ length: L }, (_, i) => k['fret' + i][0])), ' then strum with ', k1([k.strum[0]]), '. ', ...(settings.autoStar ? [] : [k1([k.star[0]]), ' star power, ']), k1([k.whammy[0]]), ' whammy.']), pad ? ' Your guitar works too.' : ''].flat(2));
  };
  const k1frag = (codes) => h('span', {}, k1(codes));
  const k1 = (codes) => codes.map((c) => h('kbd', {}, keyName(c)));
  const sel = (v, on) => { const s = h('select', { onchange: () => on(Number(s.value)) }, song.sections.map((x, i) => h('option', { value: String(i), selected: i === v }, x.name))); return s; };
  const from = sel(a, (v) => { a = v; if (b < a) { b = a; to.value = b; } }), to = sel(b, (v) => { b = v; if (b < a) { a = b; from.value = a; } });
  const prac = h('div.practice', { hidden: true }, h('div.row', {}, h('label.f', {}, 'From', from), h('label.f', {}, 'To', to)), slider('Speed', { min: 50, max: 100, step: 5, value: speed * 100, fmt: (v) => v + '%', on: (v) => (speed = v / 100) }), toggle('Loop the section', loop, (v) => (loop = v)), h('p.dim', {}, 'Practice runs can’t fail and don’t save scores.'));
  const go = h('button.btn.main.go', { onclick: async () => {
    go.disabled = true;
    try { await launch({ diff, auto, practice: practice ? { from: song.sections[a].t0, to: song.sections[b].t1, speed, loop } : null }); }
    catch (e) { console.error(e); toast(e.message); } finally { go.disabled = false; }
  } }, 'Play');
  info(); drawLevels();
  return h('section.panel', {},
    h('div.ttl', {}, h('h2', {}, song.title), h('p', {}, song.by, h('span.dim', {}, `${song.by ? ' · ' : ''}${fmtTime(song.duration)}`)), def.blurb && h('p.blurb', {}, def.blurb), def.source && h('p.dim.source', {}, `Melody adapted from a score by ${def.source[0]}, `, h('a', { href: 'https://www.mutopiaproject.org', target: '_blank', rel: 'noopener' }, 'Mutopia Project'), ', ', h('a', { href: `https://creativecommons.org/licenses/${def.source[1]}/`, target: '_blank', rel: 'noopener' }, `CC ${def.source[1].toUpperCase().replace('/', ' ')}`)), song.credit && h('p.credit', {}, song.credit)),
    levels, best,
    h('div.opts', {}, segmented(!TOUCH || connectedPads().length > 0 ? [['strum', 'Frets + strum'], ['tap', 'No strum'], ['drum', 'Drums']] : [['tap', 'Frets'], ['drum', 'Drums']], settings.input, (v) => { setSetting('input', v); info(); drawLevels(); }, 'Play style'), keys,
      slider('Note speed', { min: 1, max: 10, step: 0.5, value: settings.noteSpeed, on: (v) => setSetting('noteSpeed', v) }),
      h('div.row', {}, toggle('No-fail', settings.noFail, (v) => setSetting('noFail', v)), toggle('Practice', false, (v) => { practice = v; prac.hidden = !v; }), toggle('Autoplay', false, (v) => (auto = v))), prac),
    h('div.acts', {}, go, tools));
}

export function resultsScreen(app, el, { r, rec, o, back }) {
  const { song, diff } = o, late = Math.round(r.meanDelta * 1000);
  const head = o.practice ? 'Practice run' : o.auto ? 'Autoplay' : r.fullCombo ? 'Full combo!' : ['Rough night', 'Rough night', 'Warming up', 'Solid set', 'Great set', 'Encore!'][r.stars];
  const row = (k, v) => h('div', {}, h('dt', {}, k), h('dd', {}, v));
  el.append(h('section.paper.results', {},
    h('h2', {}, head), h('p.song', {}, song.title, h('small', {}, `${song.by ? song.by + ' · ' : ''}${DIFF_NAMES[diff]}${r.mode === 'drum' ? ' drums' : ''}`)), song.credit && h('p.credit', {}, song.credit),
    r.adapt && h('p.reach', {}, `Reached ${DIFF_NAMES[r.adapt.top]}`, h('small', {}, Object.entries(r.adapt.by).filter(([, v]) => v > 0).map(([d, v]) => `${DIFF_NAMES[d]} ${Math.round(v * 100)}%`).join(' · '))),
    starRow(r.stars, 'big'), h('p.score', {}, r.score.toLocaleString('en-US'), rec?.best && h('em', {}, rec.previous === null ? 'First score' : 'New best')),
    h('dl', {}, row('Accuracy', pct(r.accuracy)), row('Longest streak', `${r.maxStreak} of ${r.total}`), row('Perfect', r.counts.perfect), row('Great', r.counts.great), row('Good', r.counts.good), row('Missed', r.counts.miss), r.rollHits != null && row('Roll hits', r.rollHits), r.bigs > 0 && row('Big hits, both hands', `${r.bigHits} of ${r.bigs}`)),
    !o.auto && Math.abs(late) >= 15 && r.total > 20 && r.accuracy > 0.5 && h('p.hint', {}, `You were ${Math.abs(late)} ms ${late > 0 ? 'late' : 'early'} on average. `, h('button.link', { onclick: (e) => { setSetting('audioOffset', Math.max(-0.3, Math.min(0.4, settings.audioOffset + r.meanDelta))); e.target.replaceWith('Timing adjusted.'); } }, 'Adjust my timing to match')),
    h('div.acts', {}, h('button.btn.main', { onclick: () => app.play(o) }, 'Play again'), h('button.btn', { 'data-back': true, onclick: back }, 'Back to songs'))));
  el.querySelector('.btn.main').focus();
}
