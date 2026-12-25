const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ABC = 'ABCDEFGH', ORD = ['Pavyzdys', 'Pirmas pokalbis', 'Antras pokalbis', 'Trečias pokalbis', 'Ketvirtas pokalbis', 'Penktas pokalbis'];
const PASS = 60;

// task id: [number in the part, first question number, number of points]
const TASKS = {
  l1: [1, 1, 5], l2: [2, 6, 5], l3: [3, 11, 5], l4: [4, 16, 5],
  r1: [1, 1, 6], r2: [2, 7, 6], r3: [3, 13, 6], r4: [4, 19, 5], r5: [5, 24, 7], r6: [6, 31, 5], r7: [7, 36, 5], w1: [8, 0, 5], w2: [9, 0, 5]
};
const PARTS = {
  k: { name: 'Klausymas', head: 'I sandas. Klausymas', min: 30, max: 20, tasks: ['l1', 'l2', 'l3', 'l4'], info: 'Klausymo sandą sudaro 4 užduotys. 30 min.; 20 taškų.' },
  s: { name: 'Skaitymas ir rašymas', head: 'II sandas. Skaitymas ir rašymas', min: 90, max: 50, tasks: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'w1', 'w2'], info: 'Skaitymo ir rašymo sandą sudaro 9 užduotys. 1 val. 30 min.; 50 taškų: skaitymas – 40, rašymas – 10.' },
  b: { name: 'Kalbėjimas' }, z: { name: 'Žodžiai' }
};

/* ---------- saved answers ---------- */
const KEY = 'a2-exams:v1';
let db = {}; try { db = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
const st = n => db[n] = Object.assign({ a: {}, c: {}, g: {}, t: {} }, db[n]);

/* ---------- answer keys ---------- */
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const tidy = s => String(s || '').toLowerCase().trim().replace(/[.,!?;:]+$/, '').replace(/\s+/g, ' ');
const rightOf = (e, t, i) => ({
  l1: () => e.l1.items[i].a, l2: () => e.l2.items[i].a, l3: () => e.l3.items[i].a, l4: () => e.l4.items[i][1],
  r1: () => e.r1.items[i].a, r2: () => e.r2.a[i + 1], r3: () => e.r3.items[i][1], r4: () => e.r4.a[i + 1],
  r5: () => e.r5.gaps[i + 1][1], r6: () => e.r6.items[i][1] ? 0 : 1, r7: () => e.r7.items[i].a
}[t]());
function isRight(e, t, i) {
  const v = st(e.n).a[t + '-' + (i + 1)], k = rightOf(e, t, i);
  return t === 'l4' ? k.some(x => plain(tidy(x)) === plain(tidy(v))) : v === k;
}
const has = v => v !== undefined && String(v).trim() !== '';
const isW = t => t[0] === 'w';
function score(e, t) {
  if (isW(t)) return st(e.n).g[t];
  let n = 0; for (let i = 0; i < TASKS[t][2]; i++) n += isRight(e, t, i); return n;
}
function empty(e, t) {
  const a = st(e.n).a;
  if (t === 'w2') return has(a.w2) ? 0 : 1;
  let n = 0; for (let i = 1; i <= TASKS[t][2]; i++) n += !has(a[t + '-' + i]); return n;
}
function result(e, p) {
  const s = st(e.n), T = PARTS[p].tasks, sc = T.filter(t => s.c[t]).map(t => score(e, t));
  return {
    pts: sc.reduce((x, y) => x + (y || 0), 0), max: PARTS[p].max,
    full: sc.length === T.length && sc.every(x => x !== undefined),
    begun: T.some(t => s.c[t]) || Object.keys(s.a).some(k => T.includes(k.split('-')[0]))
  };
}
const pct = r => Math.round(100 * r.pts / r.max);

/* ---------- small pieces ---------- */
const radio = (e, t, i, v, cls, inner) => {
  const s = st(e.n), id = t + '-' + i, done = s.c[t], my = s.a[id] === v, k = i ? rightOf(e, t, i - 1) : -1;
  const mark = done ? (v === k ? ' right' : my ? ' wrong' : '') : '';
  return `<label class="${cls}${mark}"><input type="radio" name="${id}" value="${v}"${my ? ' checked' : ''}${done ? ' disabled' : ''}><span>${inner}</span></label>`;
};
const chips = (e, t, i, labels) => `<div class="chips" role="radiogroup">${labels.map((l, v) => radio(e, t, i, v, 'chip', esc(l))).join('')}</div>`;
const letters = n => [...ABC.slice(0, n)];
const clip = (id, label = 'Klausyti') => `<button class="play mini" data-clip="${id}">▶ ${label}</button>`;
const lines = s => s.split('\n').map(l => `<p><b>${l[0] === 'F' ? 'Moteris' : 'Vyras'}:</b> ${esc(l.slice(2))}</p>`).join('');
const script = (e, t, s) => st(e.n).c[t] ? `<details><summary>Įrašo tekstas</summary><div>${lines(s)}</div></details>` : '';
const legend = a => `<ul class="legend">${a.map((x, i) => `<li><b>${ABC[i]}.</b><span>${esc(x)}</span></li>`).join('')}</ul>`;
const egLetter = v => `<div class="eg">Pavyzdys: <b>${v}</b></div>`;

function abcRows(e, t, ex, items) {
  const row = (q, i) => `<div class="q"><span class="no">${i ? TASKS[t][1] + i - 1 : 0}.</span><div>${esc(q.q)}${i ? '' : ' <span class="eg">(pavyzdys)</span>'}</div>
    <div class="opts">${q.o.map((o, v) => i ? radio(e, t, i, v, 'opt', `<b>${ABC[v]}.</b><span>${esc(o)}</span>`)
      : `<div class="opt eg"><span><b>${ABC[v]}.</b><span>${v === q.a ? `<u><b>${esc(o)}</b></u>` : esc(o)}</span></span></div>`).join('')}</div></div>`;
  return row(ex, 0) + items.map((q, i) => row(q, i + 1)).join('');
}
const optHtml = (o, v) => `<b>${ABC[v]}.</b>` + (o[0] === '@' ? `<span class="pic">${o.slice(1)}</span>` : `<span class="txt">${esc(o)}</span>`);

/* ---------- tasks ---------- */
const TXT = {
  l1: () => 'Šioje užduotyje girdėsite penkis pokalbius. Kur vyksta šie pokalbiai? Perskaitykite vietų pavadinimus nuo A iki G. Pavadinimų yra daugiau. Kiekvieną pokalbį girdėsite du kartus.',
  l2: () => 'Šioje užduotyje girdėsite penkis pokalbius. Perskaitykite klausimus ir pažiūrėkite į paveikslėlius. Kiekvieną pokalbį girdėsite du kartus. Pažymėkite tinkamą atsakymą A, B ar C.',
  l3: e => `Šioje užduotyje girdėsite ${e.l3.about}. Perskaitykite 11–15 punktus. Pokalbį girdėsite du kartus. Pažymėkite teisingą atsakymą A, B ar C.`,
  l4: e => `Šioje užduotyje girdėsite skelbimą apie ${e.l4.about}. Perskaitykite 16–20 punktus. Skelbimą girdėsite du kartus. Įrašykite po vieną žodį arba skaičių.`,
  r1: () => 'Parinkite tinkamą atsakymą – A, B ar C.',
  r2: () => 'Perskaitykite 7–12 žodžius. Susiekite žodžius su aprašymais A–H. Aprašymų yra daugiau.',
  r3: () => 'Perskaitykite skelbimus A ir B. Pažymėkite tinkamą atsakymą.',
  r4: () => 'Perskaitykite 19–23 užrašus. Susiekite užrašus su aprašymais A–G. Aprašymų yra daugiau.',
  r5: e => `Perskaitykite ${e.r5.from} laišką. Kiekvienam 24–30 punktui parinkite tinkamą žodžio formą.`,
  r6: () => 'Perskaitykite pokalbį. Pažymėkite, kurie 31–35 teiginiai yra teisingi, kurie – neteisingi.',
  r7: e => `Perskaitykite tekstą apie ${e.r7.about}. Pažymėkite teisingą atsakymą – A, B ar C.`,
  w1: () => 'Perskaitykite skelbimą ir užpildykite anketą.',
  w2: e => `${e.w2.task} Parašykite ${e.w2.what} (20–30 žodžių) ir nurodykite:`
};
const gradeRow = (e, t, hint) => {
  const g = st(e.n).g[t];
  return `<div class="act"><b>Įvertinkite patys:</b> ${[0, 1, 2, 3, 4, 5].map(v => `<button class="mini${g === v ? ' pri' : ''}" data-grade="${t}" data-v="${v}" aria-pressed="${g === v}">${v}</button>`).join('')}</div><p class="muted small">${hint}</p>`;
};
const wordCount = s => (String(s || '').trim().match(/\S*[\p{L}\d]\S*/gu) || []).length;
const wcText = n => `Žodžių: ${n}` + (n >= 20 && n <= 30 ? ' ✓' : ' (reikia 20–30)');

const BODY = {
  l1: e => `<div class="two"><div>${[e.l1.ex, ...e.l1.items].map((q, i) => `<div class="li"><span class="no">${i}.</span><div>
      ${i ? ORD[i] + ' vyksta' : 'Pokalbis vyksta'} ${clip('l1-' + i)}${i ? chips(e, 'l1', i, letters(7)) : egLetter(ABC[q.a])}${script(e, 'l1', q.s)}</div></div>`).join('')}</div>${legend(e.l1.places)}</div>`,
  l2: e => [e.l2.ex, ...e.l2.items].map((q, i) => `<div class="q wide"><span class="no">${i ? i + 5 : 0}.</span><div>${esc(q.q)} ${clip('l2-' + i)}${i ? '' : ' <span class="eg">(pavyzdys)</span>'}</div>
      <div class="tiles">${q.o.map((o, v) => i ? radio(e, 'l2', i, v, 'tile', optHtml(o, v)) : `<div class="tile"><span${v === q.a ? ' style="border-color:var(--ok);background:var(--ok-soft)"' : ''}>${optHtml(o, v)}</span></div>`).join('')}</div>${script(e, 'l2', q.s)}</div>`).join(''),
  l3: e => `<p>${clip('l3')}</p>` + abcRows(e, 'l3', e.l3.ex, e.l3.items) + script(e, 'l3', e.l3.s),
  l4: e => {
    const s = st(e.n);
    return `<p>${clip('l4')}</p><h3 style="text-align:center">${esc(e.l4.title)}</h3>` +
      `<div class="li"><span class="no">0.</span><div>${esc(e.l4.ex[0])} <u><b>${esc(e.l4.ex[1])}</b></u>${tail(e.l4.ex[2])} <span class="eg">(pavyzdys)</span></div></div>` +
      e.l4.items.map((q, i) => {
        const id = 'l4-' + (i + 1), v = s.a[id] || '', done = s.c.l4, ok = done && isRight(e, 'l4', i);
        const exact = q[1].some(x => tidy(x) === tidy(v));
        return `<div class="li"><span class="no">${i + 16}.</span><div>${esc(q[0])} <input type="text" class="fill${done ? (ok ? ' okv' : ' badv') : ''}" data-text="${id}" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${i + 16} punktas"${done ? ' disabled' : ''}>${tail(q[2])}
          ${done && (!ok || !exact) ? `<span class="fix">${ok ? 'Rašyba: ' : ''}${esc(q[1].join(' / '))}</span>` : ''}</div></div>`;
      }).join('') + script(e, 'l4', e.l4.s);
  },
  r1: e => abcRows(e, 'r1', e.r1.ex, e.r1.items),
  r2: e => matchBody(e, 'r2', e.r2.words, e.r2.desc, e.r2.a, w => `<b>${esc(w)}</b>`),
  r3: e => {
    const n = x => { const d = e.r3[x]; return `<div class="note"><h3>${x}. ${d.icon ? d.icon + ' ' : ''}${esc(d.title)}</h3><table>${d.rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></div>`; };
    return `<div class="two" style="margin-bottom:12px">${n('A')}${n('B')}</div>` +
      `<div class="st eg"><span class="no">0.</span><span>${esc(e.r3.ex[0])}</span><span>Pavyzdys: <b>${'AB'[e.r3.ex[1]]}</b></span></div>` +
      e.r3.items.map((q, i) => `<div class="st"><span class="no">${i + 13}.</span><span>${esc(q[0])}</span>${chips(e, 'r3', i + 1, ['A', 'B'])}</div>`).join('');
  },
  r4: e => matchBody(e, 'r4', e.r4.signs, e.r4.desc, e.r4.a, w => `<span class="sign">${esc(w)}</span>`),
  r5: e => {
    const g = e.r5.gaps, done = st(e.n).c.r5;
    const html = e.r5.text.split('\n').map(p => `<div>${esc(p).replace(/\{(\d)\}/g, (_, i) => +i
      ? `<span class="gap"><b>${23 + +i}</b>${g[i][0].map((o, v) => radio(e, 'r5', +i, v, 'chip', esc(o))).join('')}</span>`
      : `<span class="gap"><b>0</b> <u><b>${esc(g[0][0][g[0][1]])}</b></u></span>`) || '&nbsp;'}</div>`).join('');
    return `<p class="eg">Pavyzdys (0): ${g[0][0].map((o, v) => v === g[0][1] ? `<u><b>${esc(o)}</b></u>` : esc(o)).join(' / ')}</p><div class="letter">${html}</div>` +
      (done ? `<h3>Kodėl taip?</h3><ul class="why">${g.slice(1).map((x, i) => `<li><b>${24 + i}.</b> ${isRight(e, 'r5', i) ? '✓' : '<span class="bad-t">✗</span>'} ${esc(x[2])}</li>`).join('')}</ul>` : '');
  },
  r6: e => `<div class="text">${e.r6.s.map(([n, t]) => `<p><b>${esc(n)}:</b> ${esc(t)}</p>`).join('')}</div>
      <div class="st eg"><span class="no">0.</span><span>${esc(e.r6.ex[0])}</span><span>Pavyzdys: <b>${e.r6.ex[1] ? 'teisingas' : 'neteisingas'}</b></span></div>` +
      e.r6.items.map((q, i) => `<div class="st"><span class="no">${i + 31}.</span><span>${esc(q[0])}</span>${chips(e, 'r6', i + 1, ['Teisingas', 'Neteisingas'])}</div>`).join(''),
  r7: e => `<div class="text"><h3 style="margin-top:0;text-align:center">${esc(e.r7.title)}</h3>${e.r7.p.map(x => `<p>${esc(x)}</p>`).join('')}</div>` + abcRows(e, 'r7', e.r7.ex, e.r7.items),
  w1: e => {
    const s = st(e.n), done = s.c.w1;
    return adHtml(e.w1) + `<h3 style="text-align:center">${esc(e.w1.title)}</h3><div class="form">${e.w1.q.map((q, i) => `<label for="w1-${i}"><b>${i}.</b> ${esc(q)}</label>
      <input type="text" id="w1-${i}" data-text="w1-${i}" value="${esc(s.a['w1-' + i] || '')}" autocomplete="off" spellcheck="false"${done ? ' readonly' : ''}>${done ? `<div class="m">${esc(e.w1.model[i])}</div>` : ''}`).join('')}</div>` +
      (done ? gradeRow(e, 'w1', 'Žalias tekstas – atsakymų pavyzdžiai. Siūlomas vertinimas: 1 taškas už kiekvieną aiškų atsakymą (1–5 klausimai).') : '');
  },
  w2: e => {
    const s = st(e.n), done = s.c.w2;
    return `<ul>${e.w2.bullets.map(b => `<li><b>${esc(b)}</b></li>`).join('')}</ul><textarea data-text="w2" spellcheck="false" aria-label="Jūsų tekstas"${done ? ' readonly' : ''}>${esc(s.a.w2 || '')}</textarea><p class="muted small" id="wc">${wcText(wordCount(s.a.w2))}</p>` +
      (done ? `<div class="model"><b>Teksto pavyzdys</b><p>${esc(e.w2.model)}</p></div>` + gradeRow(e, 'w2', 'Siūlomas vertinimas: po 1 tašką už kiekvieną punktą ir iki 2 taškų už taisyklingą kalbą.') : '');
  }
};
function tail(s) { return s ? (/^[.,!?]/.test(s) ? '' : ' ') + esc(s) : ''; }
const adHtml = x => `<div class="ad"><span class="i">${x.icon}</span><div>${x.ad.map(l => `<p>${esc(l)}</p>`).join('')}</div></div>`;
function matchBody(e, t, items, desc, keys, show) {
  return `<div class="two"><div>${items.map((w, i) => `<div class="li"><span class="no">${i ? TASKS[t][1] + i - 1 : 0}.</span><div>${show(w)}${i ? chips(e, t, i, letters(desc.length)) : egLetter(ABC[keys[0]])}</div></div>`).join('')}</div>${legend(desc)}</div>`;
}
const badge = (pts, max) => `<span class="badge ${100 * pts / max >= PASS ? 'good' : 'poor'}">${pts} / ${max}</span>`;
function taskHtml(e, t) {
  const [no, from, n] = TASKS[t], s = st(e.n), done = s.c[t], sc = done ? score(e, t) : undefined;
  return `<section class="card${done ? ' done' : ''}" id="${t}"><h2>${no} užduotis <small>${isW(t) ? '(5 taškai)' : `(${from}–${from + n - 1})`}</small>${sc !== undefined ? badge(sc, n) : ''}</h2>
    <p class="instr">${esc(TXT[t](e))}${isW(t) ? '' : ' 0 – pavyzdys.'}</p>${BODY[t](e)}
    <div class="act">${done ? `<button data-reset="${t}">Spręsti iš naujo</button>` : `<button class="pri" data-check="${t}">${isW(t) ? 'Palyginti su pavyzdžiu' : 'Tikrinti užduotį'}</button>`}</div></section>`;
}
function totalHtml(e, p) {
  const r = result(e, p), s = st(e.n), P = PARTS[p], left = P.tasks.filter(t => !s.c[t]).length;
  const wait = P.tasks.filter(t => isW(t) && s.c[t] && s.g[t] === undefined).length;
  const verdict = !r.full ? '' : pct(r) >= PASS ? `<p class="ok-t">Išlaikyta: ${pct(r)} % (reikia ${PASS} %).</p>` : `<p class="bad-t">Dar neišlaikyta: ${pct(r)} % (reikia ${PASS} %).</p>`;
  return `<section class="card" id="total"><h2>Rezultatas <small>${P.name}</small></h2>
    <p style="margin-top:8px"><b>${r.pts} / ${r.max}</b>${left ? ` <span class="muted">– nepatikrintų užduočių: ${left}</span>` : ''}${wait ? ` <span class="muted">– įvertinkite rašymo užduotis (8 ir 9)</span>` : ''}</p>${verdict}
    <div class="act">${left ? `<button class="pri" data-checkall="${p}">Tikrinti visą dalį</button>` : ''}<button data-resetall="${p}">Pradėti dalį iš naujo</button></div></section>`;
}

/* ---------- speaking and words ---------- */
const askRow = (id, q, a) => `<div class="ask"><button class="play mini" data-clip="${id}" aria-label="Klausyti klausimo">▶</button><span class="qt">${esc(q)}</span>${a ? `<details><summary>Atsakymo pavyzdys</summary><div>${esc(a)}</div></details>` : ''}</div>`;
function speakHtml(e) {
  const done = st(e.n).c.b;
  return `<section class="card"><h2>III sandas. Kalbėjimas</h2><p class="instr">Kalbėkite garsiai. Pirma klausykite klausimo, tada atsakykite. Po to žiūrėkite pavyzdį.</p>
      <label><input type="checkbox" id="showq"${db.hideq ? '' : ' checked'}> Rodyti klausimų tekstą</label></section>
    <div id="speak"${db.hideq ? ' class="hideq"' : ''}>
    <section class="card"><h2>Pirmoji dalis</h2><p class="instr">Pokalbis apie jus. Atsakykite į klausimus.</p>${e.s1.map((q, i) => askRow('s1-' + (i + 1), q)).join('')}</section>
    <section class="card"><h2>Antroji dalis</h2>
      <h3>1 užduotis</h3><p class="instr">Pažiūrėkite į paveikslėlius ir papasakokite, ką matote. Jūs turite 1 minutę pasiruošti.</p>
      <p><button data-prep>⏱ Pasiruošti: 1 min.</button></p>
      <div class="pics">${e.s2.pics.map((p, i) => `<figure><p><b>${['Pirmas', 'Antras'][i]} paveikslėlis</b></p><a href="pics/${p}.jpg" target="_blank"><img src="pics/${p}.jpg" alt="${['Pirmas', 'Antras'][i]} paveikslėlis"></a>
        <details><summary>Pasakojimo pavyzdys</summary><div><p>${esc(PICS[p].lt)}</p><details><summary>Перевод</summary><div lang="ru">${esc(PICS[p].ru)}</div></details></div></details></figure>`).join('')}</div>
      <h3>2 užduotis</h3><p class="instr">Atsakykite į 3 klausimus.</p>${e.s2.q.map((q, i) => askRow('s2-' + (i + 1), q)).join('')}
      <h3>3 užduotis</h3><p class="instr">Paklauskite egzaminuotojo 2 klausimų apie ${esc(e.s2.topic)}.</p><details><summary>Klausimų pavyzdžiai</summary><div>${e.s2.ask.map(x => `<p>${esc(x)}</p>`).join('')}</div></details></section>
    <section class="card"><h2>Trečioji dalis</h2><p class="instr">Perskaitykite skelbimą. Atsakykite į penkis klausimus apie ${esc(e.s3.about)}.</p>${adHtml(e.s3)}${e.s3.q.map((q, i) => askRow('s3-' + (i + 1), q, e.s3.a[i])).join('')}</section></div>
    <p><button class="${done ? '' : 'pri'}" data-spoken>${done ? '✓ Kalbėjimas atliktas (atšaukti)' : 'Pažymėti: kalbėjimas atliktas'}</button></p>`;
}
const wordsHtml = e => `<section class="card"><h2>Žodžiai <small>po testo pakartokite</small></h2><table class="lex" style="margin-top:12px">${e.lex.map(x => `<tr><td><b>${esc(x[0])}</b></td><td lang="ru">${esc(x[1])}</td></tr>`).join('')}</table></section>`;

/* ---------- pages ---------- */
let cur = null, tab = 'k';
function homeHtml() {
  const line = (e, p) => {
    const r = result(e, p), v = r.full ? `<span class="${pct(r) >= PASS ? 'ok-t' : 'bad-t'}">${r.pts} / ${r.max} (${pct(r)} %)</span>` : r.begun ? 'pradėta' : '–';
    return `<div class="l"><span>${PARTS[p].name}</span><span>${v}</span></div>`;
  };
  return `<h1>A2 egzaminai: ${EXAMS.length} variantų</h1>
    <p>Kiekvieną egzaminą sudaro klausymas (30 min., 20 taškų), skaitymas ir rašymas (1 val. 30 min., 50 taškų) ir kalbėjimas. Kiekvienoje dalyje surinkite bent ${PASS} % taškų. Atsakymai lieka šioje naršyklėje.</p>
    <div class="grid" style="margin-top:16px">${EXAMS.map(e => `<a class="ex" href="#${e.n}-k"><div class="t"><span>${e.icon}</span><span>${e.n}. ${esc(e.title)}</span></div>${line(e, 'k')}${line(e, 's')}<div class="l"><span>Kalbėjimas</span><span>${st(e.n).c.b ? '<span class="ok-t">atlikta</span>' : '–'}</span></div></a>`).join('')}</div>`;
}
function topHtml() {
  if (!cur) return '';
  return `<div class="in"><div class="row"><a href="#">← Visi</a><span class="name">${cur.icon} ${cur.n}. ${esc(cur.title)}</span><span class="timer" id="timer"></span></div>
    <nav class="tabs">${Object.entries(PARTS).map(([k, p]) => `<a href="#${cur.n}-${k}"${k === tab ? ' class="on" aria-current="page"' : ''}>${p.name}</a>`).join('')}</nav></div>`;
}
function render() {
  const m = location.hash.match(/^#(\d+)-([ksbz])$/), e = m && EXAMS.find(x => x.n === +m[1]);
  stop(); clearPrep(); cur = e || null; tab = e ? m[2] : 'k';
  document.title = e ? `${e.n}. ${e.title} – A2 egzaminai` : 'A2 egzaminai';
  $('#top').innerHTML = topHtml(); $('#top').hidden = !e;
  $('#main').innerHTML = !e ? homeHtml() : tab === 'b' ? speakHtml(e) : tab === 'z' ? wordsHtml(e)
    : `<h1>${PARTS[tab].head}</h1><p class="muted">${PARTS[tab].info}</p>` + PARTS[tab].tasks.map(t => taskHtml(e, t)).join('') + totalHtml(e, tab);
  scrollTo(0, 0); tick();
}
function redraw(t) { $('#' + t).outerHTML = taskHtml(cur, t); $('#total').outerHTML = totalHtml(cur, tab); tick(); }

/* ---------- timer ---------- */
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function tick() {
  const el = $('#timer'); if (!el) return;
  if (!PARTS[tab].min) { el.innerHTML = ''; return; }
  const end = st(cur.n).t[tab];
  if (!end) { if (!$('[data-start]', el)) el.innerHTML = `<button class="mini" data-start>⏱ ${PARTS[tab].min} min.</button>`; el.classList.remove('late'); return; }
  const left = Math.max(0, Math.round((end - Date.now()) / 1000));
  if (!$('b', el)) el.innerHTML = '<b></b><button class="mini" data-stop-time aria-label="Sustabdyti laiką">✕</button>';
  $('b', el).textContent = left ? clock(left) : 'Laikas baigėsi'; el.classList.toggle('late', left < 60);
}
setInterval(tick, 500);
let prep = null;
function clearPrep() { clearInterval(prep); prep = null; }
function startPrep(btn) {
  if (prep) { clearPrep(); btn.textContent = '⏱ Pasiruošti: 1 min.'; return; }
  const end = Date.now() + 60000;
  const show = () => { const s = Math.round((end - Date.now()) / 1000); btn.textContent = s > 0 ? `⏱ ${clock(s)} – stabdyti` : 'Laikas! Pasakokite.'; if (s <= 0) clearPrep(); };
  prep = setInterval(show, 250); show();
}

/* ---------- player: one clip at a time ---------- */
const au = new Audio(); let P = null;
const RATES = [1, 1.05, 1.1, 1.15, 1.2], rateText = () => String(db.rate).replace('.', ',') + '×';
if (!RATES.includes(db.rate)) db.rate = 1;
// A new src resets playbackRate to defaultPlaybackRate, so set both.
const setRate = () => { au.defaultPlaybackRate = au.playbackRate = db.rate; };
setRate();
const src = id => `audio/e${String(cur.n).padStart(2, '0')}/${id}.mp3`;
const clipName = id => /^l[12]/.test(id) ? ORD[id.slice(3)] : id[0] === 'l' ? TASKS[id][0] + ' užduotis' : 'Klausimas';
function start(id) { P = { f: src(id), l: clipName(id), paused: false }; au.src = P.f; au.play().catch(() => {}); $('#player').hidden = false; playerUi(); }
function stop() { P = null; au.pause(); au.removeAttribute('src'); $('#player').hidden = true; }
au.onended = stop;
au.ontimeupdate = () => { const b = $('#player .bar i'); if (P && b && au.duration) b.style.width = 100 * au.currentTime / au.duration + '%'; };
au.onerror = () => { if (P) { $('#player').innerHTML = `<div class="in"><span class="lab bad-t">Nerandu garso failo: ${esc(P.f)}</span><button data-pl="stop">✕</button></div>`; P = null; } };
function playerUi() {
  $('#player').innerHTML = `<div class="in"><button data-pl="pause" aria-label="${P.paused ? 'Tęsti' : 'Pauzė'}">${P.paused ? '▶' : '⏸'}</button>
    <div class="lab"><b>${esc(P.l)}</b><div class="bar"><i></i></div></div>
    <button data-pl="rate" class="rate" aria-label="Kalbos greitis">${rateText()}</button><button data-pl="stop" aria-label="Stabdyti">✕</button></div>`;
  au.ontimeupdate();
}
function playerBtn(k) {
  if (k === 'stop' || !P) return stop();
  if (k === 'rate') { db.rate = RATES[(RATES.indexOf(db.rate) + 1) % RATES.length]; save(); setRate(); $('#player .rate').textContent = rateText(); return; }
  P.paused = !P.paused; P.paused ? au.pause() : au.play().catch(() => {}); playerUi();
}

/* ---------- events ---------- */
// The first click on a destructive or incomplete action only arms the button.
function armed(b, text) { if (b.dataset.armed) return true; b.dataset.armed = 1; b.textContent = text; return false; }
function wipe(t) { const s = st(cur.n); delete s.c[t]; delete s.g[t]; Object.keys(s.a).filter(k => k.split('-')[0] === t).forEach(k => delete s.a[k]); }
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset, s = cur && st(cur.n);
  if (d.clip) start(d.clip);
  else if (d.pl) playerBtn(d.pl);
  else if (d.check) {
    const n = empty(cur, d.check); if (n && !armed(b, isW(d.check) ? 'Dar ne viską parašėte. Vis tiek rodyti?' : `Neatsakyta: ${n}. Vis tiek tikrinti?`)) return;
    s.c[d.check] = 1; save(); redraw(d.check);
  } else if (d.checkall) {
    const T = PARTS[d.checkall].tasks.filter(t => !s.c[t]), n = T.reduce((x, t) => x + empty(cur, t), 0);
    if (n && !armed(b, `Neatsakyta: ${n}. Vis tiek tikrinti?`)) return;
    T.forEach(t => s.c[t] = 1); delete s.t[d.checkall]; save(); T.forEach(redraw); $('#total').scrollIntoView({ block: 'center' });
  } else if (d.reset) { wipe(d.reset); save(); redraw(d.reset); $('#' + d.reset).scrollIntoView(); }
  else if (d.resetall) { if (!armed(b, 'Ištrinti šios dalies atsakymus?')) return; PARTS[d.resetall].tasks.forEach(wipe); delete s.t[d.resetall]; save(); render(); }
  else if (d.grade) { s.g[d.grade] = +d.v; save(); redraw(d.grade); }
  else if ('start' in d) { s.t[tab] = Date.now() + PARTS[tab].min * 60000; save(); tick(); }
  else if ('stopTime' in d) { delete s.t[tab]; save(); $('#timer').innerHTML = ''; tick(); }
  else if ('prep' in d) startPrep(b);
  else if ('spoken' in d) { s.c.b ? delete s.c.b : s.c.b = 1; save(); b.className = s.c.b ? '' : 'pri'; b.textContent = s.c.b ? '✓ Kalbėjimas atliktas (atšaukti)' : 'Pažymėti: kalbėjimas atliktas'; }
});
document.addEventListener('change', ev => {
  const x = ev.target;
  if (x.type === 'radio' && cur) { st(cur.n).a[x.name] = +x.value; save(); }
  if (x.id === 'showq') { db.hideq = !x.checked; save(); $('#speak').classList.toggle('hideq', db.hideq); }
});
document.addEventListener('input', ev => {
  const id = ev.target.dataset.text; if (!id || !cur) return;
  st(cur.n).a[id] = ev.target.value; save(); if (id === 'w2') $('#wc').textContent = wcText(wordCount(ev.target.value));
});
addEventListener('hashchange', render);
render();
