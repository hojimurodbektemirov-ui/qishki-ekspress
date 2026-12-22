import { START, DAYS, REGIONS, SUBJECTS, BANDS, bandOf, TASKS, WORDS, PAIRS, ORDERS, letters, poolIds, question, quick, shuffle, rnd } from './data.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uz = s => String(s).replace(/([oOgG])'/g, '$1‘').replace(/"([^"]*)"/g, '“$1”').replace(/'/g, '’');
const t = s => uz(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// HTML ichidagi oddiy apostroflarni to'g'ri belgiga almashtirish
for (const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); w.nextNode();) if (/['"]/.test(w.currentNode.data)) w.currentNode.data = uz(w.currentNode.data);

// ---------- holat ----------
const KEY = 'qishki-ekspress-1';
let S = { name: '', grade: 0, subs: [], days: {}, srs: {}, miss: [], best: {}, sess: null };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { }
let warned = false;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (!warned) { warned = true; toast("Bu brauzer natijani saqlay olmayapti. Maxfiy rejimni o'chirib ko'r."); } } };
const dayAt = d => new Date(START[0], START[1], START[2] + d - 1);
const serial = () => { const n = new Date(); return Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(...START)) / 864e5) + 1; };
const today = () => Math.min(DAYS, Math.max(1, serial()));
const MONTH = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const date = d => { const x = dayAt(d); return `${x.getDate()}-${MONTH[x.getMonth()]}`; };
const reg = d => Math.floor((d - 1) / 2);
const D = d => S.days[d] ??= {};
const full = d => { const x = S.days[d]; return !!(x && x.quiz != null && x.game && x.task); };
const stamps = () => Object.keys(S.days).filter(full).length;
let toastT; function toast(m) { const e = $('#toast'); e.textContent = uz(m); e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 3200); }

// ---------- oraliqli takrorlash (Leitner) ----------
const GAPS = [1, 3, 7, 14, 30];
function grade(q, ok) {
  const c = S.srs[q.id] ??= { b: 0, ok: 0, no: 0 };
  if (ok) { c.due = serial() + GAPS[Math.min(c.b, 4)]; c.b = Math.min(5, c.b + 1); c.ok++; S.miss = S.miss.filter(m => m.id !== q.id); }
  else { c.b = 0; c.no++; c.due = serial() + 1; S.miss = [{ id: q.id, q: q.q, a: q.a, e: q.e }, ...S.miss.filter(m => m.id !== q.id)].slice(0, 30); }
}
const myPool = () => poolIds(bandOf(S.grade), S.subs);
const dueList = () => myPool().filter(i => S.srs[i] && S.srs[i].due <= serial());
function pick(n = 10) {
  const pool = myPool(), due = shuffle(dueList()).sort((a, b) => S.srs[a].b - S.srs[b].b), out = due.slice(0, 6);
  const fresh = S.subs.map(s => shuffle(pool.filter(i => i.startsWith(s + ':') && !S.srs[i])));
  while (out.length < n && fresh.some(f => f.length)) for (const f of shuffle(fresh)) if (f.length && out.length < n) out.push(f.pop());
  const rest = [...due.slice(6), ...pool.filter(i => S.srs[i]).sort((a, b) => S.srs[a].due - S.srs[b].due)];
  for (const i of rest) if (out.length < n && !out.includes(i)) out.push(i);
  return shuffle(out);
}

// ---------- mashq oynasi ----------
const dlg = $('#play'); let cleanup = null;
const loco = '<svg viewBox="0 0 34 24" aria-hidden="true"><path d="M5 4h4v5h9V2h13v3h-2v12H3V9h2z" fill="currentColor"/><circle cx="9" cy="19" r="4" fill="#17205c"/><circle cx="24" cy="19" r="4" fill="#17205c"/></svg>';
function frame(p) { dlg.innerHTML = `<div class="pl"><div class="bar"><button class="x" type="button" aria-label="Yopish">×</button><div class="prog">${loco}</div></div><div class="body"></div></div>`; $('.x', dlg).onclick = () => dlg.close(); prog(p); if (!dlg.open) dlg.showModal(); return $('.body', dlg); }
const prog = p => { $('.prog svg', dlg).style.left = `calc(${p} * (100% - 44px))`; };
const stopGame = () => { cleanup?.(); cleanup = null; };
dlg.addEventListener('close', () => { stopGame(); route(); });
function finish(big, title, text, buttons) {
  stopGame(); const b = frame(1); b.innerHTML = `<p class="huge">${t(big)}</p><h2 tabindex="-1">${t(title)}</h2><p class="lead" style="margin:0">${t(text)}</p><div class="row">${buttons.map((x, i) => `<button class="btn ${i ? 'ghost' : ''}" type="button">${t(x[0])}</button>`).join('')}</div>`;
  $$('.btn', b).forEach((e, i) => e.onclick = buttons[i][1]); $('.btn', b).focus();
}
function mark(day, k, v) { const was = full(day); D(day)[k] = v; save(); if (!was && full(day)) setTimeout(() => toast(`${REGIONS[reg(day)][0]} muhri pasportingga tushdi!`), 300); }

function startQuiz(day) {
  if (!(S.sess && S.sess.day === day && S.sess.i < S.sess.qs.length)) S.sess = { day, i: 0, ok: 0, n: 0, qs: pick().map(question) };
  save(); step();
}
function step() {
  const s = S.sess, q = s.qs[s.i];
  if (!q) {
    const { day, ok, n } = s; S.sess = null; if (day) mark(day, 'quiz', Math.max(D(day).quiz ?? 0, ok)); save();
    return finish(`${ok}/${n}`, ok === n ? "Bittasini ham unutmabsan" : ok >= n * .6 ? "Yaxshi, xotirang joyida" : "Endi nimani takrorlash kerakligi ma'lum", ok === n ? "Bu savollar endi kechroq qaytadi." : "Xato qilgan savollaring ertaga yana chiqadi, qolganlari kechroq.", [["Davom etish", () => dlg.close()], ["Yana 10 ta savol", () => startQuiz(0)]]);
  }
  const b = frame(s.i / s.qs.length);
  b.innerHTML = `<p class="sub">${t(SUBJECTS[q.s][0])}${q.r ? ", qayta urinish" : ""}</p><h2 tabindex="-1">${t(q.q)}</h2><div class="opts">${q.o.map(o => `<button class="opt" type="button">${t(o)}</button>`).join('')}</div><div class="after" aria-live="polite"></div>`;
  $('h2', b).focus({ preventScroll: true });
  $$('.opt', b).forEach((e, i) => e.onclick = () => {
    const ok = q.o[i] === q.a; reveal(b, q, e);
    if (!q.r) { s.n++; if (ok) s.ok++; grade(q, ok); if (!ok) s.qs.push({ ...question(q.id), r: 1 }); }
    s.i++; save(); prog(s.i / s.qs.length);
    $('.after', b).innerHTML = `<p><b>${ok ? "To‘g‘ri." : "Javob: " + t(q.a) + "."}</b> ${t(q.e)}</p><button class="btn" type="button">Keyingisi</button>`;
    $('.after .btn', b).onclick = step; $('.after .btn', b).focus();
  });
}
function reveal(b, q, e) { $$('.opt', b).forEach((x, i) => { x.disabled = true; if (q.o[i] === q.a) x.classList.add('ok'); }); if (!e.classList.contains('ok')) e.classList.add('no'); }
dlg.addEventListener('keydown', e => { const o = $$('.opt:not([disabled])', dlg)[+e.key - 1]; if (o && !e.repeat) { e.preventDefault(); o.click(); } });

// ---------- o'yinlar ----------
const GAMES = [
  { id: 'hisob', n: "Tez hisob", d: "60 soniyada nechta misol yechasan?", c: '#1b35a8', w: '<b>7</b>×<b>8</b>=<b class="y">?</b>', run: gHisob },
  { id: 'soz', n: "So'z vagonlari", d: "Aralashib ketgan harflardan so'z yig'.", c: '#d3193a', w: '<b>r</b><b>o</b><b>b</b><b>h</b><b class="y">a</b>', run: gSoz },
  { id: 'juft', n: "Juftlik", d: "Yopiq kartalar ichidan bir-biriga mosini top.", c: '#0a7571', w: '<b class="y">snow</b><b class="y">qor</b><b>?</b>', run: gJuft },
  { id: 'tartib', n: "Tartib", d: "Vagonlarni to'g'ri ketma-ketlikda ula.", c: '#ffc72e', f: '#17205c', w: '<b>1336</b><b>1526</b><b class="y">1991</b>', run: gTartib },
];
const gband = () => S.grade ? bandOf(S.grade) : 1;
const gameOf = d => GAMES[(d - 1) % 4];
let gameDay = 0;
function play(id, day = 0) { gameDay = day; stopGame(); GAMES.find(g => g.id === id).run(); }
function endGame(id, score, unit, title, text) {
  const rec = score > (S.best[id] || 0); if (rec) S.best[id] = score;
  const d = gameDay || (S.grade && gameOf(today()).id === id ? today() : 0); if (d) mark(d, 'game', true); save();
  finish(score, title, `${unit}. ${rec ? "Bu sening yangi rekording!" : `Rekording: ${S.best[id]}.`} ${text || ''}`, [["Yana o'ynash", () => play(id, gameDay)], ["Yopish", () => dlg.close()]]);
}
function gHisob() {
  const b = frame(0), T = 60, end = performance.now() + T * 1000; let sc = 0, lock = false;
  b.innerHTML = `<p class="sub"></p><h2></h2><div class="opts"></div>`;
  const next = () => { const q = quick(gband()), o = shuffle([q.a, ...q.w]); lock = false; $('h2', b).textContent = uz(q.q); $('.opts', b).innerHTML = o.map(x => `<button class="opt" type="button">${t(x)}</button>`).join(''); $$('.opt', b).forEach((e, i) => e.onclick = () => { if (lock) return; lock = true; const ok = o[i] === q.a; e.classList.add(ok ? 'ok' : 'no'); if (ok) sc++; else $$('.opt', b)[o.indexOf(q.a)].classList.add('ok'); const id = setTimeout(next, ok ? 180 : 900); later.push(id); }); };
  const later = [], tick = setInterval(() => { const l = Math.max(0, (end - performance.now()) / 1000); $('.sub', b).textContent = `${Math.ceil(l)} soniya qoldi, ${sc} ta to‘g‘ri`; prog(1 - l / T); if (!l) endGame('hisob', sc, "To'g'ri javoblar soni", "Vaqt tugadi"); }, 200);
  cleanup = () => { clearInterval(tick); later.forEach(clearTimeout); }; next();
}
function gSoz() {
  const set = shuffle(WORDS[gband()]).slice(0, 6); let i = 0, clean = 0;
  const round = () => {
    if (i === set.length) return endGame('soz', clean, "Yordamsiz topilgan so'zlar, 6 tadan", "Hamma so'z joyida");
    const [w, hint] = set[i], L = letters(w); let mix; do mix = shuffle(L); while (mix.join() === L.join()); let got = [], help = false;
    const b = frame(i / set.length);
    b.innerHTML = `<h2>${t(hint)}</h2><div class="slots" aria-live="polite"></div><div class="tiles">${mix.map(x => `<button class="tile" type="button">${t(x)}</button>`).join('')}</div><div class="row"><button class="link" data-a="undo" type="button">Harfni qaytarish</button><button class="link" data-a="hint" type="button">Bitta harf ko‘rsatish</button></div>`;
    const tiles = $$('.tile', b);
    const draw = () => { $('.slots', b).innerHTML = L.map((_, k) => `<span class="slot ${got[k] != null ? 'on' : ''}">${got[k] != null ? t(mix[got[k]]) : ''}</span>`).join(''); tiles.forEach((e, k) => e.disabled = got.includes(k)); };
    const check = () => { draw(); if (got.length < L.length) return; if (got.map(k => mix[k]).join() === L.join()) { b.classList.add('good'); if (!help) clean++; i++; const id = setTimeout(round, 850); cleanup = () => clearTimeout(id); } else { const s = $('.slots', b); s.classList.add('shake'); setTimeout(() => { s.classList.remove('shake'); got = []; draw(); }, 420); } };
    tiles.forEach((e, k) => e.onclick = () => { if (got.length < L.length) { got.push(k); check(); } });
    $('[data-a=undo]', b).onclick = () => { if (got.length < L.length) { got.pop(); draw(); } };
    $('[data-a=hint]', b).onclick = () => { if (got.length >= L.length) return; help = true; let k = 0; while (k < got.length && mix[got[k]] === L[k]) k++; got.length = k; got.push(mix.findIndex((x, j) => x === L[k] && !got.includes(j))); check(); };
    draw();
  }; round();
}
function gJuft() {
  const p = shuffle(PAIRS[gband()]).slice(0, 6), cards = shuffle(p.flatMap((x, i) => x.map(v => [v, i]))); let open = [], hit = 0, moves = 0, id;
  const b = frame(0); b.innerHTML = `<h2>Mos juftliklarni top</h2><div class="mem">${cards.map((c, i) => `<button type="button" aria-label="${i + 1}-karta, yopiq"></button>`).join('')}</div><p class="sub" aria-live="polite">Urinishlar: 0</p>`;
  const bs = $$('.mem button', b); cleanup = () => clearTimeout(id);
  const flip = (i, on) => { bs[i].classList.toggle('up', on); bs[i].textContent = on ? uz(cards[i][0]) : ''; bs[i].setAttribute('aria-label', on ? uz(cards[i][0]) : `${i + 1}-karta, yopiq`); };
  bs.forEach((e, i) => e.onclick = () => {
    if (open.length === 2 || open.includes(i) || e.classList.contains('hit')) return; flip(i, true); open.push(i); if (open.length < 2) return;
    moves++; $('.sub', b).textContent = `Urinishlar: ${moves}`; const [x, y] = open;
    if (cards[x][1] === cards[y][1]) { bs[x].classList.add('hit'); bs[y].classList.add('hit'); open = []; prog(++hit / 6); if (hit === 6) id = setTimeout(() => endGame('juft', Math.max(1, 30 - moves), `Ochko. ${moves} ta urinishda topding`, "Oltala juftlik topildi"), 700); }
    else id = setTimeout(() => { flip(x, false); flip(y, false); open = []; }, 950);
  });
}
function gTartib() {
  const set = shuffle(ORDERS[gband()]).slice(0, 4); let i = 0, clean = 0;
  const round = () => {
    if (i === set.length) return endGame('tartib', clean, "Xatosiz ulangan sostavlar, 4 tadan", "Poyezd yo'lga tayyor");
    const [title, seq] = set[i], mix = shuffle(seq); let n = 0, bad = false; const b = frame(i / set.length);
    b.innerHTML = `<div><h2>${t(title)}</h2><p class="lead">Birinchisidan boshlab, tartib bilan bos.</p></div><div class="ord">${mix.map(x => `<button type="button">${t(x)}</button>`).join('')}</div>`;
    $$('.ord button', b).forEach((e, k) => e.onclick = () => { if (e.dataset.n) return; if (mix[k] === seq[n]) { e.dataset.n = ++n; if (n === seq.length) { if (!bad) clean++; i++; const id = setTimeout(round, 900); cleanup = () => clearTimeout(id); } } else { bad = true; e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); } });
  }; round();
}
const trainHTML = () => GAMES.map(g => `<article class="car" style="--c:${g.c};--f:${g.f || '#fff'}"><div class="in"><div class="win" aria-hidden="true">${g.w}</div><h3>${t(g.n)}</h3><p>${t(g.d)}${S.best[g.id] ? ` Rekording: ${S.best[g.id]}.` : ''}</p><button class="btn" type="button" data-play="${g.id}" aria-label="${t(g.n)} o‘yinini boshlash">O‘ynash</button></div></article>`).join('');
document.addEventListener('click', e => { const p = e.target.closest('[data-play]'); if (p) play(p.dataset.play, +p.dataset.day || 0); });

// ---------- platforma sahifalari ----------
const app = $('#app'); let viewDay = 0;
const VIEWS = {
  bugun() {
    const d = viewDay || today(), r = REGIONS[reg(d)], x = S.days[d] || {}, g = gameOf(d), k = TASKS[d - 1], due = dueList().length, late = d !== today(), n = stamps();
    const going = S.sess && S.sess.day === d;
    app.innerHTML = `<h1>${late ? t(`${date(d)}, ${d}-kun`) : `Salom, ${t(S.name)}`}</h1>
    <div class="today"><article class="card pc"><img src="img/${reg(d)}.jpg" alt="${t(r[0])} manzarasi" width="720" height="448"><div><h2>${t(r[0])}</h2><p><b>${t(`${r[1]}, ${date(d)}, ${d}-kun`)}</b></p><p>${t(r[2])}</p></div></article>
    <div class="card jobs">
      <div class="job"><h3>Esla</h3><p>${x.quiz != null ? `Natijang: 10 tadan ${x.quiz}.` : '10 ta savol, xatolari qayta so‘raladi.'}</p>${x.quiz != null ? '<span class="done-mark">Bajarildi</span>' : `<button class="btn" id="q" type="button">${going ? 'Davom etish' : 'Boshlash'}</button>`}</div>
      <div class="job"><h3>O‘yna: ${t(g.n)}</h3><p>${t(g.d)}</p>${x.game ? '<span class="done-mark">Bajarildi</span>' : `<button class="btn" type="button" data-play="${g.id}" data-day="${d}">O‘ynash</button>`}</div>
      <div class="job"><h3>Yasa: ${t(k[0])}</h3><p>${t(k[1])}</p>${x.task ? '<span class="done-mark">Bajarildi</span>' : '<button class="btn" id="tk" type="button">Bajardim</button>'}</div>
    </div></div>
    <div class="strip"><p><b>${n}/28</b>muhr yig‘ildi${full(d) ? `. ${t(r[0])} muhri senda.` : ''}</p><p><b>${due}</b>savol takror kutyapti</p>${late ? '<button class="btn yellow" id="back" type="button">Bugungi bekatga qaytish</button>' : '<button class="btn yellow" id="more" type="button">Qo‘shimcha mashq</button>'}</div>`;
    $('#q')?.addEventListener('click', () => startQuiz(d)); $('#more')?.addEventListener('click', () => startQuiz(0));
    $('#tk')?.addEventListener('click', () => { mark(d, 'task', true); VIEWS.bugun(); app.focus({ preventScroll: true }); });
    $('#back')?.addEventListener('click', () => { viewDay = 0; VIEWS.bugun(); });
  },
  oyinlar() { app.innerHTML = `<h1>O‘yinlar</h1><p class="lead">Bugungi bekat o‘yini: ${t(gameOf(today()).n)}. Savollar ${BANDS[gband()]} darajasida.</p><div class="apptrain"><div class="train" tabindex="0" aria-label="O‘yinlar">${trainHTML()}</div><div class="trackline"></div></div>`; },
  pasport() {
    const now = today();
    app.innerHTML = `<h1>${t(S.name)} pasporti</h1><p class="lead">${stamps() === DAYS ? 'Barcha 28 muhr yig‘ildi. Mo‘ynoqqa yetib kelding!' : `${stamps()} ta muhr bor, ${DAYS - stamps()} tasi yo‘lda. Qolib ketgan kunlarni ham bajarsa bo‘ladi.`}</p><div class="pp">${REGIONS.map((r, i) => { const ds = [i * 2 + 1, i * 2 + 2]; return `<article class="card ${ds[0] > now ? 'locked' : ''}"><img src="img/${i}.jpg" alt="" loading="lazy" width="720" height="448">${ds.map((d, k) => full(d) ? `<div class="stamp ${k ? 's2' : ''}" aria-hidden="true"><small>kun</small>${d}</div>` : '').join('')}<div class="b"><h3>${t(r[0])}</h3><p>${t(r[1])}</p><div class="d">${ds.map(d => `<button type="button" data-d="${d}" ${d > now ? 'disabled' : ''} class="${full(d) ? 'got' : d === now ? 'now' : ''}">${date(d)}</button>`).join('')}</div></div></article>`; }).join('')}</div>`;
    $$('[data-d]', app).forEach(b => b.onclick = () => { viewDay = +b.dataset.d === now ? 0 : +b.dataset.d; keepDay = true; location.hash = 'bugun'; });
  },
  natija() {
    const st = S.subs.map(s => { const all = poolIds(bandOf(S.grade), [s]), seen = all.filter(i => S.srs[i]), v = Math.round(all.reduce((a, i) => a + Math.min(4, S.srs[i]?.b || 0), 0) / all.length / 4 * 100); return [s, v, seen.length, all.length]; });
    const tot = Object.values(S.srs).reduce((a, c) => [a[0] + c.ok, a[1] + c.ok + c.no], [0, 0]);
    app.innerHTML = `<h1>Natija</h1><div class="stats"><section class="card"><h2 style="font-size:28px">Mavzular qanchalik mustahkam</h2>${st.map(([s, v, a, b]) => `<div class="meter"><p><span>${t(SUBJECTS[s][0])}</span><span>${v}%</span></p><div><i style="width:${v}%;background:${SUBJECTS[s][1]}"></i></div><small>${b} mavzudan ${a} tasi so‘ralgan</small></div>`).join('')}<p class="note" style="color:var(--soft)">Foiz har to‘g‘ri takrorda o‘sadi. Savol oraliq bilan to‘rt marta to‘g‘ri topilsa, 100% hisoblanadi.</p>
    <div class="set"><button class="btn" id="copy" type="button">Hisobotni nusxalash</button><button class="link" id="edit" type="button">Sinf yoki fanni o‘zgartirish</button></div></section>
    <section class="card"><h2 style="font-size:28px">Xatolar daftari</h2>${S.miss.length ? `<ul class="miss">${S.miss.slice(0, 12).map(m => `<li>${t(m.q)}<br><b>${t(m.a)}</b>. ${t(m.e)}</li>`).join('')}</ul>` : '<p class="lead">Hozircha bo‘sh. Xato qilgan savollaring javobi bilan shu yerda turadi, to‘g‘ri topsang o‘chadi.</p>'}</section></div>`;
    $('#copy').onclick = async () => { const s = uz(`Qishki Ekspress, ${date(today())}\n${S.name}, ${S.grade}-sinf\nMuhrlar: ${stamps()}/28\nTo'g'ri javoblar: ${tot[0]}/${tot[1]}\n${st.map(x => `${SUBJECTS[x[0]][0]}: ${x[1]}%`).join('\n')}`); try { await navigator.clipboard.writeText(s); toast("Hisobot nusxalandi. Endi uni guruhga qo'yish mumkin."); } catch { toast("Nusxalab bo'lmadi. Brauzer ruxsatini tekshir yoki ekranni suratga ol."); } };
    $('#edit').onclick = () => { fillForm(); location.hash = 'chipta'; };
  },
};

// ---------- yo'naltirish ----------
let journey = null, scrollJ = () => { }, keepDay = false, last = '';
function route() {
  let h = location.hash.slice(1); const isApp = h in VIEWS && S.grade;
  if (h in VIEWS && !S.grade) { history.replaceState(null, '', '#chipta'); h = 'chipta'; }
  if (h === 'bugun' && !keepDay && last !== 'bugun') viewDay = 0; keepDay = false;
  document.body.classList.toggle('in-app', !!isApp); $('#land').hidden = !!isApp; app.hidden = !isApp;
  $$('.n-app a').forEach(a => a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $$('#go,[data-go]').forEach(a => { a.href = S.grade ? '#bugun' : '#chipta'; a.textContent = S.grade ? 'Davom etish' : 'Chipta olish'; });
  if (isApp) { VIEWS[h](); if (last !== h) scrollTo({ top: 0, behavior: 'instant' }); journey?.stop(); } else { $('#train').innerHTML = trainHTML(); if (h !== last || !last) document.getElementById(h)?.scrollIntoView(); scrollJ(); }
  last = h;
}
addEventListener('hashchange', () => { if (!isAppHash()) last = ''; route(); });
const isAppHash = () => location.hash.slice(1) in VIEWS;

// ---------- landing: chipta namunasi ----------
{ const d = today(), k = TASKS[d - 1], g = gameOf(d);
  const ask = () => { const q = question('mat:1:' + rnd(0, 4)); const b = $('#demo>div'); b.innerHTML = `<p class="t">Esla: 10 ta savol</p><h3 style="font-size:clamp(22px,2.500vw,30px)">${t(q.q)}</h3><div class="opts">${q.o.map(o => `<button class="opt" type="button">${t(o)}</button>`).join('')}</div><div class="why" aria-live="polite">Javobni tanla, izohi shu yerda chiqadi.</div>`; $$('.opt', b).forEach(e => e.onclick = () => { reveal(b, q, e); $('.why', b).innerHTML = `${t(q.e)} <button class="link" type="button">Boshqa savol</button>`; $('.why .link', b).onclick = ask; }); };
  $('#demo').innerHTML = `<div></div><div><p class="t">O‘yna: har kuni boshqasi</p><h3>${t(g.n)}</h3><p>${t(g.d)}</p><button class="btn small" type="button" data-play="${g.id}">O‘ynab ko‘rish</button></div><div><p class="t">Yasa: ekransiz ish</p><h3>${t(k[0])}</h3><p>${t(k[1])}</p></div>`; ask(); }

// ---------- landing: xotira modeli ----------
{ let rep = new Set(); const el = $('#bars'); el.innerHTML = Array.from({ length: DAYS }, (_, i) => `<button type="button"><i></i></button>`).join('');
  const draw = () => { let s = 12, from = 1, v = 1; $$('button', el).forEach((b, i) => { const d = i + 1; v = Math.exp(-(d - from) / s); if (rep.has(d)) { s *= 2.1; from = d; v = 1; } b.classList.toggle('rep', rep.has(d)); b.firstChild.style.height = Math.max(3, v * 100) + '%'; b.setAttribute('aria-pressed', rep.has(d)); b.setAttribute('aria-label', `${date(d)}: ${Math.round(v * 100)}% esda`); }); $('#keep').textContent = Math.round(v * 100) + '%'; };
  $$('button', el).forEach((b, i) => b.onclick = () => { const d = i + 1; if (d === 1) return toast("21-dekabr — mavzuni oxirgi marta o'rgangan kun."); rep.has(d) ? rep.delete(d) : rep.add(d); draw(); });
  $$('[data-mem]').forEach(b => b.onclick = () => { rep = new Set(b.dataset.mem === 'plan' ? [2, 5, 12, 26] : []); draw(); }); draw(); }
$('#train').insertAdjacentHTML('afterend', '<div class="trackline"></div>');

// ---------- chipta formasi ----------
$('#grades').innerHTML = Array.from({ length: 11 }, (_, i) => `<label><input type="radio" name="grade" id="grade-${i + 1}" value="${i + 1}" ${i === 4 ? 'checked' : ''}>${i + 1}</label>`).join('');
$('#subs').innerHTML = Object.entries(SUBJECTS).map(([k, v]) => `<label><input type="checkbox" id="sub-${k}" value="${k}" checked>${t(v[0])}</label>`).join('');
const form = $('#form'), nameI = $('#name');
function fillForm() { nameI.value = S.name; $(`#grade-${S.grade}`).checked = true; $$('#subs input').forEach(i => i.checked = S.subs.includes(i.value)); }
if (S.grade) fillForm(); else try { nameI.value = sessionStorage.getItem('qe-name') || ''; } catch { }
nameI.oninput = () => { if (nameI.value.trim()) $('#name-e').hidden = true; try { sessionStorage.setItem('qe-name', nameI.value); } catch { } };
$('#subs').onchange = () => { if ($('#subs :checked')) $('#subs-e').hidden = true; };
form.onsubmit = e => {
  e.preventDefault(); const name = nameI.value.trim(), subs = $$('#subs :checked').map(i => i.value);
  $('#name-e').hidden = !!name; $('#subs-e').hidden = !!subs.length; if (!name) return nameI.focus(); if (!subs.length) return $('#subs input').focus();
  const g = +$('#grades :checked').value; if (g !== S.grade || subs.join() !== S.subs.join()) S.sess = null;
  Object.assign(S, { name, grade: g, subs }); save(); form.classList.add('punched'); whistle(); setTimeout(() => { form.classList.remove('punched'); location.hash = 'bugun'; }, calm ? 0 : 650);
};

// ---------- hushtak ----------
let ac; function whistle() { journey?.whistle(); try { ac ??= new AudioContext(); const n = ac.currentTime, g = ac.createGain(); g.connect(ac.destination); g.gain.setValueAtTime(0, n); for (const [a, b] of [[0, .22], [.34, .75]]) { g.gain.linearRampToValueAtTime(.07, n + a + .04); g.gain.setValueAtTime(.07, n + b); g.gain.linearRampToValueAtTime(0, n + b + .09); } for (const f of [523, 659, 784]) { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(f * .97, n); o.frequency.linearRampToValueAtTime(f, n + .1); o.connect(g); o.start(n); o.stop(n + 1); } } catch { } }
$('#whistle').onclick = whistle; $('#scene').onclick = whistle;

// ---------- 3D sayohat ----------
{ const sec = $('#bosh'), stage = $('.stage'), card = $('#station'), rt = $('#route'); let cur = -1;
  card.hidden = false;
  rt.innerHTML = REGIONS.map((r, i) => `<button type="button" aria-label="${t(r[0])}" title="${t(r[0])}"></button>`).join('');
  const span = () => sec.offsetHeight - innerHeight, HEAD = .05; // boshida sarlavha turadi
  $$('button', rt).forEach((b, i) => b.onclick = () => scrollTo({ top: sec.offsetTop + (i ? HEAD + i / 13 * (1 - HEAD) : HEAD * .9) * span(), behavior: calm ? 'instant' : 'smooth' }));
  scrollJ = () => {
    if ($('#land').hidden) return; const raw = (scrollY - sec.offsetTop) / span(), on = raw < 1 + innerHeight / span();
    if (on && !document.hidden) journey?.start(); else journey?.stop();
    const p = Math.min(1, Math.max(0, (raw - HEAD) / (1 - HEAD))); stage.classList.toggle('moving', raw > HEAD * .6);
    // har bekatda bir oz sekinlashadi
    const x = p * 13, f = Math.floor(x), q = x - f, e = q * q * q * (q * (q * 6 - 15) + 10); journey?.set((f + e * .75 + q * .25) / 13);
    const i = Math.min(13, Math.round(x)); if (i !== cur) { cur = i; const r = REGIONS[i]; $('h2', card).textContent = uz(r[0]); $('.where', card).textContent = uz(`${r[1]}, ${date(i * 2 + 1)} va ${date(i * 2 + 2)}`); $('.fact', card).textContent = uz(r[2]); $$('button', rt).forEach((b, k) => { b.classList.toggle('past', k <= i); k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); if (stage.dataset.flat) stage.style.backgroundImage = `url(img/${i}.jpg)`; }
  };
  const flat = () => { journey = null; stage.dataset.flat = 1; $('#scene').hidden = true; stage.style.backgroundImage = `url(img/${Math.max(0, cur)}.jpg)`; };
  addEventListener('scroll', scrollJ, { passive: true }); addEventListener('resize', scrollJ); document.addEventListener('visibilitychange', scrollJ);
  if (!calm) stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') journey?.point(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); });
  route();
  import('./scene.js').then(m => { journey = m.createJourney($('#scene'), { still: calm, onLost: flat }); scrollJ(); }).catch(e => { console.warn('3D ishlamadi, rasm ko‘rsatiladi', e); flat(); });
}
if ('serviceWorker' in navigator && self === top && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
