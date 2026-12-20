{
const QS = window.QUESTIONS || [];
const SUBJECTS = window.SUBJECTS || [...new Set(QS.map(q => q.subject))];
const BY_ID = Object.fromEntries(QS.map(q => [q.id, q]));
const KEY = 'gatepyq.v1';
const LET = ['A', 'B', 'C', 'D'];
const $ = id => document.getElementById(id);

// ---------- storage (per device; safe if unavailable) ----------
let store = { seen: [], att: {}, bm: [], sub: '', year: '' };
try { Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
const seen = () => new Set(store.seen);

// ---------- session state ----------
let deck = [], pos = 0;
let S = {};        // answered this session: id -> {sel:[...], nat:'', ok:bool}
let drafts = {};   // unsubmitted picks: id -> {sel:[...], nat:''}

const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function pool() {
  let p = QS;
  if (store.sub === '__saved') { const b = new Set(store.bm); p = p.filter(q => b.has(q.id)); }
  else if (store.sub) p = p.filter(q => q.subject === store.sub);
  if (store.year) p = p.filter(q => String(q.year) === store.year);
  return p.map(q => q.id);
}

// Random order, no repeats until every question in the filter has been answered.
function buildDeck() {
  const ids = pool();
  if (store.sub === '__saved') { deck = shuffle(ids); }
  else {
    const s = seen();
    let fresh = ids.filter(id => !s.has(id));
    if (!fresh.length && ids.length) {
      const drop = new Set(ids);
      store.seen = store.seen.filter(id => !drop.has(id));
      save();
      fresh = ids;
    }
    deck = shuffle(fresh);
  }
  pos = 0; S = {}; drafts = {};
}

// ---------- text rendering: code blocks, `code`, $math$, **bold**, lists, tables ----------
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function tex(t, display) {
  try { if (window.katex) return katex.renderToString(t, { throwOnError: false, displayMode: !!display }); } catch (e) {}
  return '<code>' + esc(t) + '</code>';
}
function inline(s) {
  const keep = [];
  s = String(s).replace(/`([^`]+)`|\$([^$]+)\$/g, (m, code, math) => {
    keep.push(code != null ? '<code>' + esc(code) + '</code>' : tex(math));
    return '\u0000' + (keep.length - 1) + '\u0000';
  });
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<i>$2</i>');
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[i]);
}
const KW = /^(int|char|bool|void|return|if|else|while|for|do|static|float|double|struct|const|unsigned|long|switch|case|break|continue|SELECT|FROM|WHERE|COUNT|DISTINCT|GROUP|BY|HAVING|ORDER|AS|JOIN|ON|AND|OR|NOT|NULL|true|false)$/;
function hl(code) {
  const re = /(\/\/.*|\/\*[\s\S]*?\*\/|--.*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/g;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const t = esc(m[0]);
    out += m[1] ? `<span class="cm">${t}</span>` : m[2] ? `<span class="s">${t}</span>` : m[3] ? `<span class="n">${t}</span>` : KW.test(m[4]) ? `<span class="k">${t}</span>` : t;
    last = re.lastIndex;
  }
  return out + esc(code.slice(last));
}
function blocks(text) {
  let html = '';
  for (const blk of text.split(/\n\s*\n/)) {
    const lines = blk.split('\n').filter(l => l.trim() !== '');
    let i = 0;
    while (i < lines.length) {
      const l = lines[i].trim();
      if (l.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++].trim());
        const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        const body = rows.filter(r => !/^\|[\s:|-]+\|$/.test(r));
        html += '<div class="scroll"><table><thead><tr>' + cells(body[0]).map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
          body.slice(1).map(r => '<tr>' + cells(r).map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
      } else if (l.startsWith('- ')) {
        const items = [];
        while (i < lines.length && lines[i].trim().startsWith('- ')) items.push(lines[i++].trim().slice(2));
        html += '<ul>' + items.map(t => `<li>${inline(t)}</li>`).join('') + '</ul>';
      } else {
        const para = [];
        while (i < lines.length && !/^\s*(\||- )/.test(lines[i])) para.push(lines[i++]);
        html += '<p>' + para.map(inline).join('<br>') + '</p>';
      }
    }
  }
  return html;
}
function md(s) {
  const parts = String(s || '').split(/```(\w*)\n?([\s\S]*?)```/);
  let html = '';
  for (let i = 0; i < parts.length; i += 3) {
    html += blocks(parts[i]);
    if (i + 2 < parts.length) html += `<pre><code>${hl(parts[i + 2].replace(/\n$/, ''))}</code></pre>`;
  }
  return '<div class="md">' + html + '</div>';
}

// ---------- answer checking ----------
const ranges = q => Array.isArray(q.answer[0]) ? q.answer : [q.answer];
function check(q, sel, nat) {
  if (q.type === 'NAT') {
    const v = parseFloat(nat);
    return !isNaN(v) && ranges(q).some(r => v >= r[0] - 1e-9 && v <= r[1] + 1e-9);
  }
  const key = a => [].concat(a).sort().join();
  const got = key(sel);
  return [q.answer, ...(q.alt || [])].some(a => key(a) === got);
}
function answerText(q) {
  if (q.type === 'NAT') return ranges(q).map(r => r[0] === r[1] ? String(r[0]) : `${r[0]} to ${r[1]}`).join(' or ');
  const f = a => [].concat(a).map(i => LET[i]).join(', ');
  return [q.answer, ...(q.alt || [])].map(f).join(' or ');
}
const isRight = (q, i) => q.type === 'MSQ' ? q.answer.includes(i) : q.answer === i;

// ---------- rendering ----------
const main = $('main');
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" stroke-linejoin="round"/></svg>';

function fillFilters() {
  const n = s => QS.filter(q => q.subject === s).length;
  $('fSub').innerHTML = `<option value="">All subjects (${QS.length})</option>` +
    SUBJECTS.filter(n).map(s => `<option value="${esc(s)}">${esc(s)} (${n(s)})</option>`).join('') +
    `<option value="__saved">★ Saved (${store.bm.length})</option>`;
  const years = [...new Set(QS.map(q => String(q.year)))].sort((a, b) => (a === 'Practice') - (b === 'Practice') || b.localeCompare(a, undefined, { numeric: true }));
  $('fYear').innerHTML = '<option value="">All years</option>' + years.map(y => `<option value="${esc(y)}">${esc(y)}</option>`).join('');
  if (![...$('fSub').options].some(o => o.value === store.sub)) store.sub = '';
  if (![...$('fYear').options].some(o => o.value === store.year)) store.year = '';
  $('fSub').value = store.sub; $('fYear').value = store.year;
}

function progress() {
  const ids = pool();
  const done = ids.filter(id => store.att[id]);
  const ok = done.filter(id => store.att[id].c).length;
  $('prog').innerHTML = ids.length ? `${done.length}/${ids.length} done · <i>${ok} ✓</i>` : '';
}

function render() {
  progress();
  $('prev').disabled = pos <= 0;
  $('next').disabled = pos >= deck.length;
  $('pos').textContent = deck.length ? `${Math.min(pos + 1, deck.length)} / ${deck.length}` : '0 / 0';

  if (!deck.length) {
    const saved = store.sub === '__saved';
    main.innerHTML = `<div class="empty"><h2>${saved ? 'No saved questions yet' : 'No questions here'}</h2><p>${saved ? 'Tap the star on any question to save it for revision.' : 'Try another subject or year.'}</p></div>`;
    return;
  }
  if (pos >= deck.length) {
    const ans = Object.values(S), ok = ans.filter(a => a.ok).length;
    main.innerHTML = `<div class="empty"><h2>Round complete</h2><p>You answered ${ans.length} of ${deck.length} this round, with ${ok} correct.</p><button class="submit" id="again">Start a new shuffled round</button></div>`;
    $('again').onclick = () => { buildDeck(); render(); };
    return;
  }

  const q = BY_ID[deck[pos]];
  const done = S[q.id];
  const d = drafts[q.id] || (drafts[q.id] = { sel: [], nat: '' });
  const sel = new Set(done ? done.sel : d.sel);
  const bm = store.bm.includes(q.id);

  let h = `<div class="tags"><div class="tl"><span class="tag y">${q.year === 'Practice' ? 'Practice' : 'GATE ' + esc(q.year)}${q.qno ? ' · ' + esc(typeof q.qno === 'number' ? 'Q' + q.qno : String(q.qno).replace(/^GA/, 'GA Q')) : ''}</span><span class="tag">${esc(q.subject)}</span><span class="tag t">${esc(q.type)}</span><span class="tag m">${q.marks} mark${q.marks > 1 ? 's' : ''}</span></div>
    <button class="star${bm ? ' on' : ''}" id="star" aria-label="${bm ? 'Remove from saved' : 'Save question'}" aria-pressed="${bm}">${STAR}</button></div>
    <div class="qcard" id="qcard"><div class="qhead"><div class="qb">Q</div><div class="qtext">${md(q.q)}</div></div>`;

  if (q.type === 'NAT') {
    const cls = done ? (done.ok ? 'right' : 'wrong') : '';
    h += `<p class="hint">Numerical answer: type a number</p><div class="nat"><input id="natIn" class="${cls}" inputmode="decimal" placeholder="Your answer" autocomplete="off" aria-label="Numerical answer" value="${esc(done ? done.nat : d.nat)}" ${done ? 'disabled' : ''}></div>`;
  } else {
    if (q.type === 'MSQ') h += '<p class="hint">Multiple select: one or more options can be correct</p>';
    h += `<div class="opts${q.type === 'MSQ' ? ' msq' : ''}">` + q.options.map((o, i) => {
      let c = '';
      if (done) c = isRight(q, i) ? (sel.has(i) ? 'right' : (q.type === 'MSQ' ? 'missed' : 'right')) : (sel.has(i) ? 'wrong' : '');
      else if (sel.has(i)) c = 'sel';
      return `<button class="opt ${c}" data-i="${i}" ${done ? 'disabled' : ''} aria-pressed="${sel.has(i)}"><span class="ob c${i}">${LET[i]}</span><span>${inline(o)}</span></button>`;
    }).join('') + '</div>';
  }

  if (!done) {
    const ready = q.type === 'NAT' ? d.nat.trim() !== '' && !isNaN(parseFloat(d.nat)) : sel.size > 0;
    h += `<button class="submit" id="submit" ${ready ? '' : 'disabled'}>Submit</button>`;
  } else {
    h += `<div class="result ${done.ok ? 'ok' : 'no'}">${done.ok ? 'Correct!' : 'Incorrect'}<span>Answer: ${esc(answerText(q))}</span></div>
      <div class="exp"><h3>Explanation</h3>${md(q.exp)}</div>`;
  }
  h += '</div>';
  h += q.year === 'Practice' ? '<p class="sample">Original GATE-style practice question</p>' : (q.note ? `<p class="sample">${esc(q.note)}</p>` : '');
  main.innerHTML = h;
  bind(q);
}

function bind(q) {
  $('star').onclick = () => {
    const i = store.bm.indexOf(q.id);
    i >= 0 ? store.bm.splice(i, 1) : store.bm.push(q.id);
    save(); fillFilters(); render();
  };
  if (S[q.id]) return;
  const d = drafts[q.id];
  main.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(q, +b.dataset.i));
  const nat = $('natIn');
  if (nat) nat.oninput = () => {
    d.nat = nat.value;
    $('submit').disabled = !(d.nat.trim() !== '' && !isNaN(parseFloat(d.nat)));
  };
  $('submit').onclick = () => submit(q);
}

function pick(q, i) {
  const d = drafts[q.id];
  if (q.type === 'MSQ') d.sel = d.sel.includes(i) ? d.sel.filter(x => x !== i) : [...d.sel, i];
  else d.sel = [i];
  render();
}

function submit(q) {
  const d = drafts[q.id];
  if (q.type === 'NAT' ? (d.nat.trim() === '' || isNaN(parseFloat(d.nat))) : !d.sel.length) return;
  const ok = check(q, d.sel, d.nat);
  S[q.id] = { sel: d.sel.slice(), nat: d.nat, ok };
  if (!store.seen.includes(q.id)) store.seen.push(q.id);
  store.att[q.id] = { c: ok, t: Date.now() };
  save();
  render();
  const r = main.querySelector('.result');
  if (r) r.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
}

function go(step) {
  const np = pos + step;
  if (np < 0 || np > deck.length || !deck.length) return;
  const card = $('qcard');
  pos = np;
  if (card && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    card.style.transform = `translateX(${step > 0 ? -40 : 40}px)`; card.style.opacity = '0';
    setTimeout(() => { render(); scrollTo(0, 0); }, 140);
  } else { render(); scrollTo(0, 0); }
}

// ---------- controls ----------
$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);
$('fSub').onchange = e => { store.sub = e.target.value; save(); buildDeck(); render(); };
$('fYear').onchange = e => { store.year = e.target.value; save(); buildDeck(); render(); };

addEventListener('keydown', e => {
  if (e.target.tagName === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
  const q = BY_ID[deck[pos]];
  const typing = e.target.tagName === 'INPUT';
  if (e.key === 'Enter' && q && !S[q.id] && $('submit') && !$('submit').disabled) { e.preventDefault(); submit(q); return; }
  if (typing) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  else if (q && q.type !== 'NAT' && !S[q.id]) {
    const k = e.key.toLowerCase();
    const i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
    if (i >= 0) pick(q, i);
  }
});

let tx = null, ty = 0;
main.addEventListener('touchstart', e => {
  if (e.touches.length !== 1 || e.target.closest('pre, .scroll, input, .katex-display')) { tx = null; return; }
  tx = e.touches[0].clientX; ty = e.touches[0].clientY;
}, { passive: true });
main.addEventListener('touchend', e => {
  if (tx == null) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  tx = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
}, { passive: true });

// ---------- start (keeps place if the page reloads mid-session) ----------
function start(data) {
  fillFilters();
  if (data && Array.isArray(data.deck) && data.deck.every(id => BY_ID[id])) {
    deck = data.deck; pos = Math.min(data.pos | 0, deck.length); S = data.S || {}; drafts = data.drafts || {};
  } else buildDeck();
  render();
}
const hot = window.claude && window.claude.hot;
if (hot) hot.snapshot(() => ({ deck, pos, S, drafts }));
hot && hot.ready ? hot.ready(start) : start(hot && hot.data || {});

// Offline support when installed to the home screen (ignored where not allowed)
try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !location.hostname.endsWith('claude.ai')) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
