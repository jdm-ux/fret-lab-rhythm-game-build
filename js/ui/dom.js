// Tiny element builder. Text always goes through text nodes, so song titles and credits
// from files or the web can never inject markup.
export function h(tag, props = {}, ...kids) {
  const [name, ...cls] = tag.split('.'), el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') el.className += ' ' + v;
    else if (k === 'style' && typeof v === 'object') for (const [p, q] of Object.entries(v)) el.style.setProperty(p, q);
    else if (k in el && !['list', 'role', 'form'].includes(k) && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}
export const $ = (s, r = document) => r.querySelector(s);
export const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
export const pct = (x) => { const v = x * 100; return v === 100 ? '100%' : `${(Math.floor(v * 10) / 10).toFixed(1)}%`; };
export const ms = (s) => `${Math.round(s * 1000)} ms`;
export function starRow(n, cls = '') { return h('span.stars', { class: cls, role: 'img', 'aria-label': `${n} of 5 stars` }, [1, 2, 3, 4, 5].map((i) => h('i', { class: i <= n ? 'on' : '' }))); }
export function toggle(label, value, on, hint) { const i = h('input', { type: 'checkbox', checked: value, onchange: () => on(i.checked) }); return h('label.toggle', {}, i, h('span.sw'), h('span.lb', {}, label, hint && h('small', {}, hint))); }
export function slider(label, { min, max, step, value, fmt = String, on }) { const out = h('output', {}, fmt(value)), i = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), 'aria-label': label, oninput: () => { out.textContent = fmt(Number(i.value)); on(Number(i.value)); } }); i.value = value; const el = h('label.slider', {}, h('span.lb', {}, label), i, out); el.set = (v) => { i.value = v; out.textContent = fmt(v); }; return el; }
export function segmented(opts, value, on, label) { const el = h('div.seg', { role: 'radiogroup', 'aria-label': label }); opts.forEach(([v, text, extra]) => el.append(h('button', { type: 'button', role: 'radio', 'aria-checked': String(v === value), 'data-v': v, onclick: () => { for (const b of el.children) b.setAttribute('aria-checked', String(b.dataset.v === String(v))); on(v); } }, text, extra))); return el; }
let toastT;
export function toast(msg) { let t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200); }
export const download = async (name, text) => {
  if (window.top !== window) { // shared pages may not start downloads
    try { await navigator.clipboard.writeText(text); toast('Chart copied. Paste it into a file ending in .json.'); } catch { toast('This page can’t save files. Use the desktop version to export.'); } return;
  }
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
