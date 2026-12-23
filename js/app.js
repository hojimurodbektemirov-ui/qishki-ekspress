import { CREDITS, START, DAYS, REGIONS, SUBJECTS, BANDS, bandOf, TASKS, WORDS, PAIRS, ORDERS, letters, poolIds, question, quick, shuffle, rnd } from './data.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ALT = ["Andijon jome masjidi majmuasining yog'och ustunli ayvoni", "Namangan gullar festivalidagi gulzor", "Qo'qondagi Xudoyorxon o'rdasi", "Qishda qor bosgan Chimyon cho'qqisi", "Ko'l ortidagi Toshkent teleminorasi", "Sirdaryo ustida quyosh botishi", "Zomin milliy bog'idagi archazor va tog'lar", "Samarqanddagi Registon maydoni", "Shahrisabzdagi Oqsaroy qoldiqlari", "Fayoztepadagi stupa gumbazi", "Buxorodagi Minorai Kalon kechqurun", "Raboti Malik karvonsaroyi peshtoqi", "Xivadagi Kalta Minor tongda", "Mo'ynoqdagi qumda qolgan kema"];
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
function frame(p) { dlg.innerHTML = `<div class="pl"><div class="bar"><button class="x" type="button" aria-label="Yopish">×</button><div class="prog"><i></i></div></div><div class="body"></div></div>`; $('.x', dlg).onclick = () => dlg.close(); prog(p); if (!dlg.open) dlg.showModal(); return $('.body', dlg); }
const prog = p => { $('.prog i', dlg).style.width = p * 100 + '%'; };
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
  { id: 'hisob', n: "Tez hisob", d: "60 soniyada nechta misol yechasan?", w: '<div class="pv"><b>7</b>×<b>8</b>=<b class="y">?</b></div>', run: gHisob },
  { id: 'soz', n: "So'z yig'ish", d: "Aralashib ketgan harflardan so'z yig'.", w: '<div class="pv"><b class="y">b</b><b class="y">a</b><b>h</b><b>o</b><b>r</b></div>', run: gSoz },
  { id: 'juft', n: "Juftlik", d: "Yopiq kartalar ichidan bir-biriga mosini top.", w: '<div class="pv duo"><b>snow</b><b>qor</b><b class="y"></b><b class="y"></b></div>', run: gJuft },
  { id: 'tartib', n: "Tartib", d: "Voqea va sonlarni to'g'ri ketma-ketlikda joylashtir.", w: '<div class="pv col"><b>1336</b><b>1526</b><b class="y">1991</b></div>', run: gTartib },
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
    if (i === set.length) return endGame('tartib', clean, "Xatosiz tuzilgan qatorlar, 4 tadan", "Hammasi o'z joyida");
    const [title, seq] = set[i], mix = shuffle(seq); let n = 0, bad = false; const b = frame(i / set.length);
    b.innerHTML = `<div><h2>${t(title)}</h2><p class="lead">Birinchisidan boshlab, tartib bilan bos.</p></div><div class="ord">${mix.map(x => `<button type="button">${t(x)}</button>`).join('')}</div>`;
    $$('.ord button', b).forEach((e, k) => e.onclick = () => { if (e.dataset.n) return; if (mix[k] === seq[n]) { e.dataset.n = ++n; if (n === seq.length) { if (!bad) clean++; i++; const id = setTimeout(round, 900); cleanup = () => clearTimeout(id); } } else { bad = true; e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); } });
  }; round();
}
const gamesHTML = () => GAMES.map(g => `<article class="gm"><div aria-hidden="true">${g.w}</div><h3>${t(g.n)}</h3><p>${t(g.d)}${S.best[g.id] ? ` Rekording: ${S.best[g.id]}.` : ''}</p><button class="btn" type="button" data-play="${g.id}" aria-label="${t(g.n)} o‘yinini boshlash">O‘ynash</button></article>`).join('');
document.addEventListener('click', e => { const p = e.target.closest('[data-play]'); if (p) play(p.dataset.play, +p.dataset.day || 0); });

// ---------- platforma sahifalari ----------
const app = $('#app'); let viewDay = 0;
const VIEWS = {
  bugun() {
    const d = viewDay || today(), r = REGIONS[reg(d)], x = S.days[d] || {}, g = gameOf(d), k = TASKS[d - 1], due = dueList().length, late = d !== today(), n = stamps();
    const going = S.sess && S.sess.day === d;
    app.innerHTML = `<section class="banner"><img src="img/${reg(d)}.jpg" alt="${t(ALT[reg(d)])}" width="1600" height="1000" data-alt="img/${reg(d)}-s.jpg"><h1 class="hi">${late ? t(`${date(d)}, ${d}-kun`) : `Salom, ${t(S.name)}. ${t(`Bugun ${date(d)}, ${d}-kun`)}`}</h1><div class="bt"><h2>${t(r[0])}</h2><p>${t(r[2])}</p></div></section>
    <div class="jobs">
      <div class="job ${x.quiz != null ? 'done' : ''}"><h3>Esla</h3><p>${x.quiz != null ? `Natijang: 10 tadan ${x.quiz}.` : '10 ta savol, xatolari qayta so‘raladi.'}</p>${x.quiz != null ? '<span class="done-mark">Bajarildi</span>' : `<button class="btn" id="q" type="button">${going ? 'Davom etish' : 'Boshlash'}</button>`}</div>
      <div class="job ${x.game ? 'done' : ''}"><h3>O‘yna: ${t(g.n)}</h3><p>${t(g.d)}</p>${x.game ? '<span class="done-mark">Bajarildi</span>' : `<button class="btn" type="button" data-play="${g.id}" data-day="${d}">O‘ynash</button>`}</div>
      <div class="job ${x.task ? 'done' : ''}"><h3>Yasa: ${t(k[0])}</h3><p>${t(k[1])}</p>${x.task ? '<span class="done-mark">Bajarildi</span>' : '<button class="btn" id="tk" type="button">Bajardim</button>'}</div>
    </div>
    <div class="strip"><p><b>${n}/28</b>muhr yig‘ildi${full(d) ? `. ${t(r[0])} muhri senda.` : ''}</p><p><b>${due}</b>savol takror kutyapti</p>${late ? '<button class="btn line" id="back" type="button">Bugungi bekatga qaytish</button>' : '<button class="btn line" id="more" type="button">Qo‘shimcha mashq</button>'}</div>`;
    $('.banner img').onerror = e => { e.target.onerror = null; e.target.src = e.target.dataset.alt; };
    $('#q')?.addEventListener('click', () => startQuiz(d)); $('#more')?.addEventListener('click', () => startQuiz(0));
    $('#tk')?.addEventListener('click', () => { mark(d, 'task', true); VIEWS.bugun(); app.focus({ preventScroll: true }); });
    $('#back')?.addEventListener('click', () => { viewDay = 0; VIEWS.bugun(); });
  },
  oyinlar() { app.innerHTML = `<h1>O‘yinlar</h1><p class="lead">Bugungi bekat o‘yini: ${t(gameOf(today()).n)}. Savollar ${BANDS[gband()]} darajasida.</p><div class="games">${gamesHTML()}</div>`; },
  pasport() {
    const now = today();
    app.innerHTML = `<h1>${t(S.name)} pasporti</h1><p class="lead">${stamps() === DAYS ? 'Barcha 28 muhr yig‘ildi. Mo‘ynoqqa yetib kelding!' : `${stamps()} ta muhr bor, ${DAYS - stamps()} tasi yo‘lda. Qolib ketgan kunlarni ham bajarsa bo‘ladi.`}</p><div class="pp">${REGIONS.map((r, i) => { const ds = [i * 2 + 1, i * 2 + 2], got = ds.filter(full).length; return `<article class="${ds[0] > now ? 'locked' : ''}"><div class="ph"><img src="img/${i}-s.jpg" alt="${t(ALT[i])}" loading="lazy" width="900" height="600">${got ? `<span>${got} ta muhr</span>` : ''}</div><h3>${t(r[0])}</h3><p>${t(r[1])}</p><div class="d">${ds.map(d => `<button type="button" data-d="${d}" ${d > now ? 'disabled' : ''} class="${full(d) ? 'got' : d === now ? 'now-d' : ''}">${date(d)}</button>`).join('')}</div></article>`; }).join('')}</div>`;
    $$('[data-d]', app).forEach(b => b.onclick = () => { viewDay = +b.dataset.d === now ? 0 : +b.dataset.d; keepDay = true; location.hash = 'bugun'; });
  },
  natija() {
    const st = S.subs.map(s => { const all = poolIds(bandOf(S.grade), [s]), seen = all.filter(i => S.srs[i]), v = Math.round(all.reduce((a, i) => a + Math.min(4, S.srs[i]?.b || 0), 0) / all.length / 4 * 100); return [s, v, seen.length, all.length]; });
    const tot = Object.values(S.srs).reduce((a, c) => [a[0] + c.ok, a[1] + c.ok + c.no], [0, 0]);
    app.innerHTML = `<h1>Natija</h1><div class="stats"><section class="card"><h2>Mavzular qanchalik mustahkam</h2>${st.map(([s, v, a, b]) => `<div class="meter"><p><span>${t(SUBJECTS[s][0])}</span><span>${v}%</span></p><div><i style="width:${v}%"></i></div><small>${b} mavzudan ${a} tasi so‘ralgan</small></div>`).join('')}<p class="note">Foiz har to‘g‘ri takrorda o‘sadi. Savol oraliq bilan to‘rt marta to‘g‘ri topilsa, 100% hisoblanadi.</p>
    <div class="set"><button class="btn" id="copy" type="button">Hisobotni nusxalash</button><button class="link" id="edit" type="button">Sinf yoki fanni o‘zgartirish</button></div></section>
    <section class="card"><h2>Xatolar daftari</h2>${S.miss.length ? `<ul class="miss">${S.miss.slice(0, 12).map(m => `<li>${t(m.q)}<br><b>${t(m.a)}</b>. ${t(m.e)}</li>`).join('')}</ul>` : '<p class="lead">Hozircha bo‘sh. Xato qilgan savollaring javobi bilan shu yerda turadi, to‘g‘ri topsang o‘chadi.</p>'}</section></div>`;
    $('#copy').onclick = async () => { const s = uz(`Qishki Ekspress, ${date(today())}\n${S.name}, ${S.grade}-sinf\nMuhrlar: ${stamps()}/28\nTo'g'ri javoblar: ${tot[0]}/${tot[1]}\n${st.map(x => `${SUBJECTS[x[0]][0]}: ${x[1]}%`).join('\n')}`); try { await navigator.clipboard.writeText(s); toast("Hisobot nusxalandi. Endi uni guruhga qo'yish mumkin."); } catch { toast("Nusxalab bo'lmadi. Brauzer ruxsatini tekshir yoki ekranni suratga ol."); } };
    $('#edit').onclick = () => { fillForm(); location.hash = 'chipta'; };
  },
};

// ---------- yo'naltirish ----------
let scrollJ = () => { }, keepDay = false, last = '';
function route() {
  let h = location.hash.slice(1); const isApp = h in VIEWS && S.grade;
  if (h in VIEWS && !S.grade) { history.replaceState(null, '', '#chipta'); h = 'chipta'; }
  if (h === 'bugun' && !keepDay && last !== 'bugun') viewDay = 0; keepDay = false;
  document.body.classList.toggle('in-app', !!isApp); $('#land').hidden = !!isApp; app.hidden = !isApp;
  $$('.n-app a').forEach(a => a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $$('#go,[data-go]').forEach(a => { a.href = S.grade ? '#bugun' : '#chipta'; a.textContent = S.grade ? 'Davom etish' : 'Boshlash'; });
  if (isApp) { VIEWS[h](); if (last !== h) scrollTo({ top: 0, behavior: 'instant' }); } else { $('#games').innerHTML = gamesHTML(); cal(); if (h !== last || !last) document.getElementById(h)?.scrollIntoView(); scrollJ(); }
  last = h;
}
addEventListener('hashchange', () => { if (!isAppHash()) last = ''; route(); });
const isAppHash = () => location.hash.slice(1) in VIEWS;

// ---------- landing: bugungi kun namunasi ----------
{ const d = today(), k = TASKS[d - 1], g = gameOf(d), r = REGIONS[reg(d)];
  $('#now').innerHTML = `<img src="img/${reg(d)}-s.jpg" alt="" width="104" height="120"><div><small>Bugun, ${t(date(d))}</small><b>${t(r[0])}</b><span>Esla: 10 ta savol</span><span>O‘yna: ${t(g.n)}</span><span>Yasa: ${t(k[0])}</span></div>`;
  $('#demo').innerHTML = `<div class="b-q"></div><div class="b-t"><img src="img/2-s.jpg" alt="${t(ALT[2])}" loading="lazy" width="900" height="390"><p class="t">Yasa: ekransiz ish</p><h3>${t(TASKS[4][0])}</h3><p>${t(TASKS[4][1])}</p></div>
  <div class="b-g"><p class="t">O‘yna: har kuni boshqasi</p><h3>${t(g.n)}</h3><div aria-hidden="true">${g.w}</div><button class="btn white" type="button" data-play="${g.id}">O‘ynab ko‘rish</button></div>
  <div class="b-c"><p class="t">Pasport: 28 kun, 28 muhr</p><h3>Qolib ketgan kunni keyin ham bajarsa bo‘ladi</h3><div class="cal" id="cal" role="img"></div></div>`;
  const ask = () => { const q = question('mat:1:' + rnd(0, 4)), b = $('.b-q'); b.innerHTML = `<p class="t">Esla: 10 ta savol</p><h3>${t(q.q)}</h3><div class="opts">${q.o.map(o => `<button class="opt" type="button">${t(o)}</button>`).join('')}</div><div class="why" aria-live="polite">Javobni tanla, izohi shu yerda chiqadi.</div>`; $$('.opt', b).forEach(e => e.onclick = () => { reveal(b, q, e); $('.why', b).innerHTML = `${t(q.e)} <button class="link" type="button">Boshqa savol</button>`; $('.why .link', b).onclick = ask; }); }; ask(); }
function cal() { const n = today(); $('#cal').innerHTML = Array.from({ length: DAYS }, (_, i) => `<i class="${full(i + 1) ? 'got' : i + 1 === n ? 'is' : i + 1 < n ? 'past' : ''}">${dayAt(i + 1).getDate()}</i>`).join(''); $('#cal').setAttribute('aria-label', uz(`${stamps()} ta muhr yig'ilgan, bugun ${n}-kun`)); }
$('#credits').innerHTML = CREDITS.map(c => `<li>${t(c[0])}: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c[1].replace(/ /g, '_'))}">${c[2].replace(/</g, '&lt;')}</a>, ${c[4] ? `<a href="${c[4]}">${c[3]}</a>` : c[3]}${c[5] ? ', ' + t(c[5]) : ''}</li>`).join('') + '<li>Suratlar o‘lchami kichraytirilgan, ba’zilari kesilgan. Manba: Wikimedia Commons.</li>';

// ---------- landing: xotira modeli ----------
{ let rep = new Set(); const el = $('#bars'); el.innerHTML = Array.from({ length: DAYS }, (_, i) => `<button type="button"><i></i></button>`).join('');
  const draw = () => { let s = 12, from = 1, v = 1; $$('button', el).forEach((b, i) => { const d = i + 1; v = Math.exp(-(d - from) / s); if (rep.has(d)) { s *= 2.1; from = d; v = 1; } b.classList.toggle('rep', rep.has(d)); b.firstChild.style.height = Math.max(3, v * 100) + '%'; b.setAttribute('aria-pressed', rep.has(d)); b.setAttribute('aria-label', `${date(d)}: ${Math.round(v * 100)}% esda`); }); $('#keep').textContent = Math.round(v * 100) + '%'; };
  $$('button', el).forEach((b, i) => b.onclick = () => { const d = i + 1; if (d === 1) return toast("21-dekabr — mavzuni oxirgi marta o'rgangan kun."); rep.has(d) ? rep.delete(d) : rep.add(d); draw(); });
  $$('[data-mem]').forEach(b => b.onclick = () => { rep = new Set(b.dataset.mem === 'plan' ? [2, 5, 12, 26] : []); draw(); }); draw(); }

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
  Object.assign(S, { name, grade: g, subs }); save(); location.hash = 'bugun';
};

// ---------- yo'nalish: skroll bilan almashadigan suratlar ----------
{ const sec = $('#yol'), box = $('#shots'), pl = $('.place'), rt = $('#route'), top = $('#top'); let cur = -1; const N = REGIONS.length;
  rt.innerHTML = REGIONS.map(r => `<button type="button" aria-label="${t(r[0])}" title="${t(r[0])}"></button>`).join('');
  box.innerHTML = REGIONS.map((_, i) => `<img alt="" data-src="img/${i}.jpg" ${i ? 'style="clip-path:inset(0 0 0 100%)"' : ''}>`).join('');
  const im = $$('img', box), bt = $$('button', rt), span = () => sec.offsetHeight - innerHeight;
  const load = i => { const e = im[i]; if (e?.dataset.src) { e.src = e.dataset.src; delete e.dataset.src; } };
  bt.forEach((b, i) => b.onclick = () => scrollTo({ top: sec.offsetTop + (i + .3) / N * span(), behavior: calm ? 'instant' : 'smooth' }));
  scrollJ = () => {
    top.classList.toggle('over', !$('#land').hidden && scrollY < sec.offsetTop + sec.offsetHeight - 220); if ($('#land').hidden) return;
    const raw = (scrollY - sec.offsetTop) / span(); if (raw < -1.2 / 6.6 || raw > 1.2) return;
    const x = Math.min(N - .001, Math.max(0, raw * N)), f = Math.floor(x), q = x - f, k = f < N - 1 ? Math.max(0, (q - .58) / .42) : 0, e = k * k * (3 - 2 * k), i = e > .5 ? f + 1 : f;
    load(f); load(f + 1); load(f + 2);
    im.forEach((m, j) => { const v = j <= f ? 0 : j === f + 1 ? (calm ? (e > .5 ? 0 : 100) : (1 - e) * 100) : 100; m.style.clipPath = `inset(0 0 0 ${v}%)`; m.style.visibility = j < f || j > f + 1 ? 'hidden' : ''; if (!calm) m.style.transform = j === f + 1 ? `scale(${1.14 - .06 * e})` : `scale(${1.08 - .08 * q})`; });
    bt.forEach((b, j) => b.style.setProperty('--p', j < f ? 1 : j === f ? q : 0));
    if (i !== cur) { const was = cur; cur = i; const r = REGIONS[i]; $('#p-name').textContent = uz(r[0]); $('#p-where').textContent = uz(`${r[1]}, ${date(i * 2 + 1)} va ${date(i * 2 + 2)}`); $('#p-fact').textContent = uz(r[2]); bt.forEach((b, j) => j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); if (was >= 0) { pl.classList.remove('in'); void pl.offsetWidth; pl.classList.add('in'); } }
  };
  addEventListener('scroll', scrollJ, { passive: true }); addEventListener('resize', scrollJ); route();
}
if ('serviceWorker' in navigator && self === top && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
