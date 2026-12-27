const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ABC = 'ABCDEFGH', ORD = ['Pavyzdys', 'Pirmas pokalbis', 'Antras pokalbis', 'Trečias pokalbis', 'Ketvirtas pokalbis', 'Penktas pokalbis'];
const PASS = 60;

// task id: [number in the part, first question number, number of points]
const TASKS = {
  l1: [1, 1, 5], l2: [2, 6, 5], l3: [3, 11, 5], l4: [4, 16, 5],
  r1: [1, 1, 6], r2: [2, 7, 6], r3: [3, 13, 6], r4: [4, 19, 5], r5: [5, 24, 7], r6: [6, 31, 5], r7: [7, 36, 5], r8: [8, 41, 6], w1: [9, 0, 5], w2: [10, 0, 5],
  l5: [1, 1, 5], l6: [2, 6, 5], r9: [3, 11, 6], r10: [4, 17, 5], r11: [5, 22, 6], r12: [6, 28, 6], r13: [7, 34, 6], r14: [8, 40, 6], w3: [9, 0, 5]
};
const PARTS = {
  k: { name: 'Klausymas', head: 'I sandas. Klausymas', min: 30, max: 20, tasks: ['l1', 'l2', 'l3', 'l4'], info: 'Klausymo sandą sudaro 4 užduotys. 30 min.; 20 taškų.' },
  s: { name: 'Skaitymas ir rašymas', head: 'II sandas. Skaitymas ir rašymas', min: 90, max: 56, tasks: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'w1', 'w2'], info: 'Skaitymo ir rašymo sandą sudaro 10 užduočių. 1 val. 30 min.; 56 taškai: skaitymas – 46, rašymas – 10.' },
  p: { name: 'Papildomos užduotys', head: 'Papildomos užduotys', min: 90, max: 50, tasks: ['l5', 'l6', 'r9', 'r10', 'r11', 'r12', 'r13', 'r14', 'w3'], info: 'Tokių užduočių yra kituose oficialiuose NŠA testuose. 9 užduotys. 1 val. 30 min.; 50 taškų: klausymas – 10, skaitymas – 35, rašymas – 5.' },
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
  r5: () => e.r5.gaps[i + 1][1], r8: () => e.r8.gaps[i + 1][1], r6: () => e.r6.items[i][1] ? 0 : 1, r7: () => e.r7.items[i].a,
  l5: () => e.l5.a[i + 1], l6: () => e.l6.items[i][1] ? 0 : 1, r9: () => i + 1, r10: () => e.r10.a[i + 1], r11: () => e.r11.items[i][1],
  r12: () => e.r12.gaps[i + 1], r13: () => e.r13.items[i].a, r14: () => e.r14.gaps[i + 1][1]
}[t]());
function isRight(e, t, i) {
  const v = st(e.n).a[t + '-' + (i + 1)], k = rightOf(e, t, i);
  return Array.isArray(k) ? k.some(x => plain(tidy(x)) === plain(tidy(v))) : v === k;
}
const has = v => v !== undefined && String(v).trim() !== '';
const isW = t => t[0] === 'w';
const WORDS = { w2: [20, 30], w3: [25, 30] };
function score(e, t) {
  if (isW(t)) return st(e.n).g[t];
  let n = 0; for (let i = 0; i < TASKS[t][2]; i++) n += isRight(e, t, i); return n;
}
function empty(e, t) {
  const a = st(e.n).a;
  if (WORDS[t]) return has(a[t]) ? 0 : 1;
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
  const row = (q, i) => `<div class="q"><span class="no">${i ? TASKS[t][1] + i - 1 : 0}.</span><div>${esc(q.q)}${q.lead ? `<br><b>${esc(q.lead)}:</b>` : ''}${i ? '' : ' <span class="eg">(pavyzdys)</span>'}</div>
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
  r8: () => 'Perskaitykite tekstą. Kiekvienam 41–46 punktui parinkite tinkamą variantą.',
  w1: () => 'Perskaitykite skelbimą ir užpildykite anketą.',
  w2: e => `${e.w2.task} Parašykite ${e.w2.what} (20–30 žodžių) ir nurodykite:`,
  l5: e => `Šioje užduotyje girdėsite pokalbį apie ${e.l5.about}. Perskaitykite abu sąrašus. Atsakymų yra daugiau. Pokalbį girdėsite du kartus. Prie 1–5 punktų pažymėkite teisingo atsakymo raidę A–G.`,
  l6: e => `Šioje užduotyje girdėsite ${e.l6.about}. Perskaitykite 6–10 teiginius. Įrašą girdėsite du kartus. Pažymėkite, kurie teiginiai yra teisingi, kurie – neteisingi.`,
  r9: () => 'Perskaitykite laiškus. Kiekvienam 11–16 tarpui parinkite kortelę su tinkamu žodžiu. Kortelių yra daugiau.',
  r10: e => `Sudarykite dialogą. ${e.r10.ask} Prie 17–21 punktų pasirinkite tinkamo atsakymo raidę A–G. Viena fraze yra daugiau.`,
  r11: e => ({ ad: 'Perskaitykite skelbimus A, B ir C. Kuriame skelbime yra ši informacija?', msg: 'Perskaitykite draugų žinutes A, B ir C. Apie kurį draugą arba draugę yra šis teiginys?', film: 'Perskaitykite filmų aprašymus A, B ir C. Apie kurį filmą yra šis teiginys?' }[e.r11.kind]),
  r12: () => 'Perskaitykite laiškus. Į kiekvieną 28–33 tarpą įrašykite vieną tinkamą žodį.',
  r13: () => 'Perskaitykite 34–39 tekstus. Pažymėkite, kuris teiginys – A, B ar C – yra teisingas.',
  r14: () => 'Perskaitykite laišką. Kiekvienam 40–45 tarpui parinkite tinkamą žodį.',
  w3: e => `Pažiūrėkite į paveikslėlį. ${e.w3.task} (25–30 žodžių) ir nurodykite:`
};
const gradeRow = (e, t, hint) => {
  const g = st(e.n).g[t];
  return `<div class="act"><b>Įvertinkite patys:</b> ${[0, 1, 2, 3, 4, 5].map(v => `<button class="mini${g === v ? ' pri' : ''}" data-grade="${t}" data-v="${v}" aria-pressed="${g === v}">${v}</button>`).join('')}</div><p class="muted small">${hint}</p>`;
};
const wordCount = s => (String(s || '').trim().match(/\S*[\p{L}\d]\S*/gu) || []).length;
const wcText = (n, [min, max]) => `Žodžių: ${n}` + (n >= min && n <= max ? ' ✓' : ` (reikia ${min}–${max})`);

const BODY = {
  l1: e => `<div class="two"><div>${[e.l1.ex, ...e.l1.items].map((q, i) => `<div class="li"><span class="no">${i}.</span><div>
      ${i ? ORD[i] + ' vyksta' : 'Pokalbis vyksta'} ${clip('l1-' + i)}${i ? chips(e, 'l1', i, letters(7)) : egLetter(ABC[q.a])}${script(e, 'l1', q.s)}</div></div>`).join('')}</div>${legend(e.l1.places)}</div>`,
  l2: e => [e.l2.ex, ...e.l2.items].map((q, i) => `<div class="q wide"><span class="no">${i ? i + 5 : 0}.</span><div>${esc(q.q)} ${clip('l2-' + i)}${i ? '' : ' <span class="eg">(pavyzdys)</span>'}</div>
      <div class="tiles">${q.o.map((o, v) => i ? radio(e, 'l2', i, v, 'tile', optHtml(o, v)) : `<div class="tile"><span${v === q.a ? ' style="border-color:var(--ok);background:var(--ok-soft)"' : ''}>${optHtml(o, v)}</span></div>`).join('')}</div>${script(e, 'l2', q.s)}</div>`).join(''),
  l3: e => `<p>${clip('l3')}</p>` + abcRows(e, 'l3', e.l3.ex, e.l3.items) + script(e, 'l3', e.l3.s),
  l4: e => {
    return `<p>${clip('l4')}</p><h3 style="text-align:center">${esc(e.l4.title)}</h3>` +
      `<div class="li"><span class="no">0.</span><div>${esc(e.l4.ex[0])} <u><b>${esc(e.l4.ex[1])}</b></u>${tail(e.l4.ex[2])} <span class="eg">(pavyzdys)</span></div></div>` +
      e.l4.items.map((q, i) => {
        const [input, fix] = typed(e, 'l4', i);
        return `<div class="li"><span class="no">${i + 16}.</span><div>${esc(q[0])} ${input}${tail(q[2])} ${fix}</div></div>`;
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
  r5: e => gapBody(e, 'r5'),
  r6: e => `<div class="text">${e.r6.s.map(([n, t]) => `<p><b>${esc(n)}:</b> ${esc(t)}</p>`).join('')}</div>
      <div class="st eg"><span class="no">0.</span><span>${esc(e.r6.ex[0])}</span><span>Pavyzdys: <b>${e.r6.ex[1] ? 'teisingas' : 'neteisingas'}</b></span></div>` +
      e.r6.items.map((q, i) => `<div class="st"><span class="no">${i + 31}.</span><span>${esc(q[0])}</span>${chips(e, 'r6', i + 1, ['Teisingas', 'Neteisingas'])}</div>`).join(''),
  r7: e => `<div class="text"><h3 style="margin-top:0;text-align:center">${esc(e.r7.title)}</h3>${e.r7.p.map(x => `<p>${esc(x)}</p>`).join('')}</div>` + abcRows(e, 'r7', e.r7.ex, e.r7.items),
  r8: e => gapBody(e, 'r8'),
  w1: e => {
    const s = st(e.n), done = s.c.w1;
    return adHtml(e.w1) + `<h3 style="text-align:center">${esc(e.w1.title)}</h3><div class="form">${e.w1.q.map((q, i) => `<label for="w1-${i}"><b>${i}.</b> ${esc(q)}</label>
      <input type="text" id="w1-${i}" data-text="w1-${i}" value="${esc(s.a['w1-' + i] || '')}" autocomplete="off" spellcheck="false"${done ? ' readonly' : ''}>${done ? `<div class="m">${esc(e.w1.model[i])}</div>` : ''}`).join('')}</div>` +
      (done ? gradeRow(e, 'w1', 'Žalias tekstas – atsakymų pavyzdžiai. Siūlomas vertinimas: 1 taškas už kiekvieną aiškų atsakymą (1–5 klausimai).') : '');
  },
  w2: e => textBody(e, 'w2'),
  l5: e => `<p>${clip('l5')}</p><h3>${esc(e.l5.q)}</h3>` + matchBody(e, 'l5', e.l5.who, e.l5.opts, e.l5.a, esc) + script(e, 'l5', e.l5.s),
  l6: e => `<p>${clip('l6')}</p>` + pickRows(e, 'l6', ['Teisingas', 'Neteisingas'], e.l6.ex[1] ? 'teisingas' : 'neteisingas') + script(e, 'l6', e.l6.s),
  r9: e => {
    const C = e.r9.cards, s = st(e.n), done = s.c.r9, list = C.map((_, i) => i).sort((x, y) => C[x].localeCompare(C[y], 'lt'));
    return `<div class="cards">${list.map(i => `<span data-card="${i}">${esc(C[i])}</span>`).join('')}</div>` + letters2(e.r9.l, i => {
      if (!i) return `<u><b>${esc(C[0])}</b></u>`;
      const my = s.a['r9-' + i], ok = done && my === i;
      return `<select data-gap="r9-${i}" aria-label="${i + 10} tarpas"${done ? ` disabled class="${ok ? 'okv' : 'badv'}"` : ''}><option value="">…</option>${list.filter(x => x).map(x => `<option value="${x}"${my === x ? ' selected' : ''}>${esc(C[x])}</option>`).join('')}</select>${done && !ok ? ` <span class="fix">${esc(C[i])}</span>` : ''}`;
    }, TASKS.r9[1]) + whyHtml(e, 'r9', e.r9.why);
  },
  r10: e => {
    const { who, q, opts, a } = e.r10, done = st(e.n).c.r10;
    return `<div class="two"><div>${q.map((line, i) => `<p class="say"><b>${esc(who[0])}:</b> ${esc(line)}</p>` + (i > 5 ? '' : `<div class="li"><span class="no">${i ? i + 16 : 0}.</span><div><b>${esc(who[1])}:</b> ${i ? chips(e, 'r10', i, letters(7)) : `<span class="eg"><b>${ABC[a[0]]}</b> – ${esc(opts[a[0]])}</span>`}${i && done ? `<div class="fix">${ABC[a[i]]} – ${esc(opts[a[i]])}</div>` : ''}</div></div>`)).join('')}</div>${legend(opts)}</div>`;
  },
  r11: e => `<div class="three">${e.r11.t.map(([h, x], i) => `<div class="note"><h3>${ABC[i]}. ${esc(h)}</h3><p>${esc(x)}</p></div>`).join('')}</div>` + pickRows(e, 'r11', letters(3), ABC[e.r11.ex[1]]),
  r12: e => letters2(e.r12.l, i => i ? typed(e, 'r12', i - 1, ' short').join(' ') : `<u><b>${esc(e.r12.gaps[0][0])}</b></u>`, TASKS.r12[1]) + whyHtml(e, 'r12', e.r12.why),
  r13: e => abcRows(e, 'r13', e.r13.ex, e.r13.items),
  r14: e => gapBody(e, 'r14'),
  w3: e => textBody(e, 'w3')
};
// One text field: [the field, the right answer when it is needed after the check]
function typed(e, t, i, cls = '') {
  const s = st(e.n), id = `${t}-${i + 1}`, v = s.a[id] || '', done = s.c[t], k = rightOf(e, t, i), ok = done && isRight(e, t, i), exact = k.some(x => tidy(x) === tidy(v));
  return [`<input type="text" class="fill${cls}${done ? (ok ? ' okv' : ' badv') : ''}" data-text="${id}" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${TASKS[t][1] + i} punktas"${done ? ' disabled' : ''}>`,
    done && (!ok || !exact) ? `<span class="fix">${ok ? 'Rašyba: ' : ''}${esc(k.join(' / '))}</span>` : ''];
}
const pickRows = (e, t, labels, eg) => `<div class="st eg"><span class="no">0.</span><span>${esc(e[t].ex[0])}</span><span>Pavyzdys: <b>${eg}</b></span></div>` +
  e[t].items.map((q, i) => `<div class="st"><span class="no">${TASKS[t][1] + i}.</span><span>${esc(q[0])}</span>${chips(e, t, i + 1, labels)}</div>`).join('');
const letters2 = (l, gap, from) => `<div class="two">${l.map(x => `<div class="letter">${x.split('\n').map(p => `<div>${esc(p).replace(/\{(\d)\}/g, (_, i) => `<span class="gap"><b>${+i && from - 1 + +i}</b> ${gap(+i)}</span>`)}</div>`).join('')}</div>`).join('')}</div>`;
const whyHtml = (e, t, w) => st(e.n).c[t] ? `<h3>Kodėl taip?</h3><ul class="why">${w.map((x, i) => `<li><b>${TASKS[t][1] + i}.</b> ${isRight(e, t, i) ? '✓' : '<span class="bad-t">✗</span>'} ${esc(x)}</li>`).join('')}</ul>` : '';
function textBody(e, t) {
  const s = st(e.n), done = s.c[t], w = e[t], more = 5 - w.bullets.length;
  return (w.pic ? `<a class="one" href="pics/${w.pic}.jpg" target="_blank"><img src="pics/${w.pic}.jpg" alt="Paveikslėlis"></a>` : '') +
    `<ul>${w.bullets.map(b => `<li><b>${esc(b)}</b></li>`).join('')}</ul><textarea data-text="${t}" spellcheck="false" aria-label="Jūsų tekstas"${done ? ' readonly' : ''}>${esc(s.a[t] || '')}</textarea><p class="muted small" id="wc">${wcText(wordCount(s.a[t]), WORDS[t])}</p>` +
    (done ? `<div class="model"><b>Teksto pavyzdys</b><p>${esc(w.model)}</p></div>` + gradeRow(e, t, `Siūlomas vertinimas: po 1 tašką už kiekvieną punktą ir iki ${more} ${more > 1 ? 'taškų' : 'taško'} už taisyklingą kalbą.`) : '');
}
function gapBody(e, t) {
  const g = e[t].gaps, from = TASKS[t][1];
  const html = e[t].text.split('\n').map(p => `<div>${esc(p).replace(/\{(\d)\}/g, (_, i) => +i
    ? `<span class="gap"><b>${from - 1 + +i}</b>${g[i][0].map((o, v) => radio(e, t, +i, v, 'chip', esc(o))).join('')}</span>`
    : `<span class="gap"><b>0</b> <u><b>${esc(g[0][0][g[0][1]])}</b></u></span>`) || '&nbsp;'}</div>`).join('');
  return `<p class="eg">Pavyzdys (0): ${g[0][0].map((o, v) => v === g[0][1] ? `<u><b>${esc(o)}</b></u>` : esc(o)).join(' / ')}</p><div class="letter">${e[t].title ? `<h3>${esc(e[t].title)}</h3>` : ''}${html}</div>` + whyHtml(e, t, g.slice(1).map(x => x[2]));
}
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
    <p style="margin-top:8px"><b>${r.pts} / ${r.max}</b>${left ? ` <span class="muted">– nepatikrintų užduočių: ${left}</span>` : ''}${wait ? ` <span class="muted">– įvertinkite rašymo užduotis (${P.tasks.filter(isW).map(t => TASKS[t][0]).join(' ir ')})</span>` : ''}</p>${verdict}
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
    <p>Kiekvieną egzaminą sudaro klausymas (30 min., 20 taškų), skaitymas ir rašymas (1 val. 30 min., 56 taškai), papildomos užduotys (1 val. 30 min., 50 taškų) ir kalbėjimas. Papildomos užduotys – tai užduočių tipai iš kitų oficialių NŠA testų. Kiekvienoje dalyje surinkite bent ${PASS} % taškų. Atsakymai lieka šioje naršyklėje.</p>
    <div class="grid" style="margin-top:16px">${EXAMS.map(e => `<a class="ex" href="#${e.n}-k"><div class="t"><span>${e.icon}</span><span>${e.n}. ${esc(e.title)}</span></div>${line(e, 'k')}${line(e, 's')}${line(e, 'p')}<div class="l"><span>Kalbėjimas</span><span>${st(e.n).c.b ? '<span class="ok-t">atlikta</span>' : '–'}</span></div></a>`).join('')}</div>`;
}
function topHtml() {
  if (!cur) return '';
  return `<div class="in"><div class="row"><a href="#">← Visi</a><span class="name">${cur.icon} ${cur.n}. ${esc(cur.title)}</span><span class="timer" id="timer"></span></div>
    <nav class="tabs">${Object.entries(PARTS).map(([k, p]) => `<a href="#${cur.n}-${k}"${k === tab ? ' class="on" aria-current="page"' : ''}>${p.name}</a>`).join('')}</nav></div>`;
}
function render() {
  const m = location.hash.match(/^#(\d+)-([kspbz])$/), e = m && EXAMS.find(x => x.n === +m[1]);
  stop(); clearPrep(); cur = e || null; tab = e ? m[2] : 'k';
  document.title = e ? `${e.n}. ${e.title} – A2 egzaminai` : 'A2 egzaminai';
  $('#top').innerHTML = topHtml(); $('#top').hidden = !e;
  $('#main').innerHTML = !e ? homeHtml() : tab === 'b' ? speakHtml(e) : tab === 'z' ? wordsHtml(e)
    : `<h1>${PARTS[tab].head}</h1><p class="muted">${PARTS[tab].info}</p>` + PARTS[tab].tasks.map(t => taskHtml(e, t)).join('') + totalHtml(e, tab);
  $('.tabs .on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  scrollTo(0, 0); tick(); markCards();
}
function redraw(t) { $('#' + t).outerHTML = taskHtml(cur, t); $('#total').outerHTML = totalHtml(cur, tab); tick(); markCards(); }
function markCards() { const used = ['0', ...$$('select[data-gap]').map(x => x.value)]; $$('[data-card]').forEach(x => x.classList.toggle('used', used.includes(x.dataset.card))); }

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
  if (x.dataset.gap) {
    const a = st(cur.n).a, v = x.value;
    // One card fits one gap: take it out of the gap that had it.
    if (v) $$('select[data-gap]').filter(o => o !== x && o.value === v).forEach(o => { o.value = ''; delete a[o.dataset.gap]; });
    if (v) a[x.dataset.gap] = +v; else delete a[x.dataset.gap];
    save(); markCards();
  }
  if (x.id === 'showq') { db.hideq = !x.checked; save(); $('#speak').classList.toggle('hideq', db.hideq); }
});
document.addEventListener('input', ev => {
  const id = ev.target.dataset.text; if (!id || !cur) return;
  st(cur.n).a[id] = ev.target.value; save(); if (WORDS[id]) $('#wc').textContent = wcText(wordCount(ev.target.value), WORDS[id]);
});
addEventListener('hashchange', render);
render();
