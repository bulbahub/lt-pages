EXAMS.push({
n: 9, icon: '❄️', title: 'Žiema ir šventės',
l1: {
  places: ['čiuožykloje', 'Kalėdų mugėje', 'mokykloje', 'slidinėjimo trasoje', 'autobusų stotelėje', 'namie', 'bažnyčioje'],
  ex: { a: 2, s: `F Vaikai jau ruošia Kalėdų spektaklį.
M Mano sūnus bus Kalėdų Senelis! Kelintą valandą pradžia?
F Penktą, po pamokų, antro aukšto salėje.
M Ar tėvai turi ką nors atnešti?
F Taip, sausainių visai klasei.` },
  items: [
    { a: 1, s: `M Karšta arbata, prašom! Skanūs meduoliai!
F O kiek kainuoja ši žvakė?
M Šešis eurus. Pats dariau!
F Gerai, imu. Ir dar dvi medines žvaigždes eglutei.` },
    { a: 5, s: `F Padėk man papuošti eglutę.
M O kur dėžė su žaisliukais?
F Miegamajame, po lova.
M Radau. Tuoj padėsiu ir lėkštes ant stalo. Kada ateis svečiai?
F Po valandos.` },
    { a: 0, s: `M Laikyk mane už rankos, bijau nukristi!
F Nebijok, važiuok lėčiau.
M Ledas labai slidus! Ir mano pačiūžos per didelės.
F Kasoje galima pasiimti kitas.` },
    { a: 4, s: `F Ar seniai laukiate?
M Jau dvidešimt minučių. Penkioliktas vėluoja, nes daug sniego.
F Gal geriau eiti pėsčiomis?
M Palaukite, štai jis jau atvažiuoja!` },
    { a: 3, s: `M Šis kalnas nedidelis, čia lengva mokytis.
F O kaip sustoti?
M Taip, kaip aš. Žiūrėkite į mano slides. Ir laikykite lazdas!
F Gerai. O kaip grįžti į viršų?
M Yra keltuvas, ten, kairėje.` }
  ]
},
l2: {
  ex: { q: 'Kiek laipsnių bus naktį?', o: ['–5 °C', '–10 °C', '–15 °C'], a: 2, s: `F Kaip šalta! Penki laipsniai šalčio.
M Naktį bus dar šalčiau, penkiolika.
F Oi! O rytoj?
M Rytoj dieną – dešimt.` },
  items: [
    { q: 'Ką moters sūnus gavo per Kalėdas?', o: ['@🛷', '@🎿', '@⛸️'], a: 0, s: `M Ką tavo sūnus gavo per Kalėdas? Slides, kaip norėjo?
F Slidės per brangios. Nupirkome rogutes.
M Puiku! O mano dukra gavo pačiūžas.` },
    { q: 'Kada atvažiuos vyro tėvai?', o: ['gruodžio 23 d.', 'gruodžio 24 d.', 'gruodžio 25 d.'], a: 2, s: `F Ar tavo tėvai atvažiuos per Kūčias?
M Ne, per Kūčias jie bus pas sesę. Atvažiuos kitą dieną, gruodžio dvidešimt penktą.
F Gerai. Aš viską nupirksiu gruodžio dvidešimt trečią.` },
    { q: 'Ką dar reikia nupirkti?', o: ['@🐟', '@🍞', '@🍎'], a: 1, s: `F Žuvį nupirkau, obuolių yra.
M O duona?
F Duoną pamiršau! Ar parduotuvė dar dirba?
M Dirba iki ketvirtos, tuoj nueisiu.` },
    { q: 'Ką vyras pamiršo namie?', o: ['@🧣', '@🧤', '@🧢'], a: 1, s: `F Kodėl tavo rankos tokios šaltos?
M Pamiršau pirštines. Šaliką turiu, kepurę turiu, o pirštinės liko ant stalo.
F Imk mano, turiu dar vienerias.` },
    { q: 'Kur šeima švęs Naujuosius metus?', o: ['@🏔️', '@🏙️', '@🏠'], a: 2, s: `M Kur švęsite Naujuosius metus? Vėl kalnuose?
F Ne, šiemet kalnuose per brangu.
M Tai mieste, prie didžiosios eglutės?
F Ne, vaikai dar maži, jie anksti eina miegoti. Švęsime namie.` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį apie Kalėdų vakarėlį darbe',
  s: `F Tadai, gruodžio aštuonioliktą bus mūsų įmonės Kalėdų vakarėlis. Ar padėsi man?
M Mielai, Egle! Kur švęsime? Vėl biure?
F Ne, biure per mažai vietos. Šiemet švęsime sodyboje prie Trakų.
M Puiku! O kaip ten nuvažiuosime?
F Užsakiau autobusą. Jis išvyks nuo biuro ketvirtą valandą.
M Kiek žmonių bus?
F Trisdešimt penki. Pernai buvo tik dvidešimt.
M O ką valgysime?
F Maistą gamins sodyboje. Tortą atveš kepykla. O tu nupirk gėrimų: sulčių, vandens ir truputį vyno.
M Gerai. O dovanos?
F Kiekvienas atneš vieną dovaną. Ji gali kainuoti ne daugiau kaip dešimt eurų.
M Gal reikia muzikos? Mano brolis groja akordeonu.
F Ačiū, bet muziką jau turime. Geriau būk Kalėdų Seneliu!
M Aš? Bet aš neturiu barzdos!
F Barzdą ir raudoną kostiumą duosiu aš.
M Na gerai, sutinku!`,
  ex: { q: 'Vakarėlis vyks', o: ['biure.', 'sodyboje.', 'restorane.'], a: 1 },
  items: [
    { q: 'Kolegos į vakarėlį važiuos', o: ['autobusu.', 'traukiniu.', 'automobiliais.'], a: 0 },
    { q: 'Šiemet vakarėlyje bus', o: ['20 žmonių.', '25 žmonės.', '35 žmonės.'], a: 2 },
    { q: 'Vyras turi nupirkti', o: ['tortą.', 'gėrimų.', 'maisto.'], a: 1 },
    { q: 'Dovana gali kainuoti', o: ['iki 5 eurų.', 'iki 10 eurų.', 'iki 20 eurų.'], a: 1 },
    { q: 'Vyras vakarėlyje bus', o: ['virėjas.', 'muzikantas.', 'Kalėdų Senelis.'], a: 2 }
  ]
},
l4: {
  about: 'Užgavėnių šventę', title: 'Žiema, bėk iš kiemo!',
  s: `F Kviečiame visus į Užgavėnes! Vasario devintą dieną švęsime miesto parke. Šventės pradžia – penktą valandą vakaro. Visi ateikite su kaukėmis! Geriausia kaukė gaus prizą – didelį šokoladinį tortą. Vaikai galės važinėtis arkliais. Močiutės keps blynus su uogiene. Septintą valandą sudeginsime Morę. Tada žiema tikrai bėgs iš kiemo! Apsirenkite šiltai ir nepamirškite pirštinių.`,
  ex: ['Užgavėnes švęsime miesto', 'parke', '.'],
  items: [
    ['Šventė prasidės', ['penktą', '5', '17'], 'valandą.'],
    ['Geriausia kaukė gaus prizą – šokoladinį', ['tortą'], '.'],
    ['Vaikai galės važinėtis', ['arkliais'], '.'],
    ['Močiutės keps blynus su', ['uogiene'], '.'],
    ['Morę sudegins', ['septintą', '7', '19'], 'valandą.']
  ]
},
r1: {
  ex: { q: 'Su Naujaisiais metais!', o: ['Ačiū, ir jus taip pat!', 'Labas rytas!', 'Nieko tokio.'], a: 0 },
  items: [
    { q: 'Ką dovanosite mamai?', o: ['Per Kalėdas.', 'Šiltą skarą.', 'Ji labai gera.'], a: 1 },
    { q: 'Ar lauke slidu?', o: ['Taip, eikite atsargiai.', 'Taip, labai karšta.', 'Ne, namie.'], a: 0 },
    { q: 'Kiek šiandien laipsnių šalčio?', o: ['Labai šaltas.', 'Vasario mėnesį.', 'Dvylika.'], a: 2 },
    { q: 'Kada Lietuvoje švenčia Kūčias?', o: ['Gruodžio 24 dieną.', 'Su šeima.', 'Dvylika patiekalų.'], a: 0 },
    { q: 'Kodėl jūsų striukė tokia šlapia?', o: ['Ji labai šilta.', 'Nes lauke sninga.', 'Ant kėdės.'], a: 1 },
    { q: 'Gal norite karštos arbatos?', o: ['Arbata žalia.', 'Ne, šiandien.', 'Su malonumu, man labai šalta.'], a: 2 }
  ]
},
r2: {
  words: ['Sniegas', 'Eglutė', 'Rogutės', 'Žvakė', 'Sausis', 'Kūčios', 'Atvirukas'],
  desc: ['Šią vakarienę valgome be mėsos.', 'Jomis vaikai važiuoja nuo kalno.', 'Jis baltas ir krinta iš dangaus.', 'Pirmas metų mėnuo.', 'Ją puošiame per Kalėdas.', 'Ji dega ir šviečia.', 'Jį rašome draugams per šventes.', 'Paskutinis metų mėnuo.'],
  a: [2, 4, 1, 5, 3, 0, 6]
},
r3: {
  A: { icon: '🎿', title: 'SLIDINĖJIMAS LENKIJOJE', rows: [['Trukmė', '6 dienos'], ['Kaina', '480 Eur'], ['Veikla', 'slidinėjimas kalnuose, čiuožimas'], ['Kambarys', '4 žmonėms'], ['Maistas', 'tik vakarienė'], ['Kas gali važiuoti', 'nuo 12 metų'], ['Ko reikia', 'šiltų drabužių, sveikatos draudimo']] },
  B: { icon: '🛁', title: 'SAVAITGALIS DRUSKININKUOSE', rows: [['Trukmė', '2 dienos'], ['Kaina', '160 Eur'], ['Veikla', 'baseinas, masažas, pirtis'], ['Kambarys', '2 žmonėms'], ['Maistas', 'pusryčiai ir vakarienė'], ['Kas gali važiuoti', 'visi'], ['Ko reikia', 'maudymosi kostiumo']] },
  cols: ['Lenkija', 'Druskininkai'],
  ex: ['Kuris poilsis yra užsienyje?', 0],
  items: [['Kuris poilsis yra trumpesnis?', 1], ['Kur geriau važiuoti, jeigu skauda nugarą?', 1], ['Kuris poilsis tinka žmonėms, kurie mėgsta žiemos sportą?', 0], ['Kur nereikia pirkti pusryčių?', 1], ['Kur reikia turėti sveikatos draudimą?', 0], ['Kur negalima važiuoti su šešerių metų vaiku?', 0]]
},
r4: {
  signs: ['Atsargiai, slidu!', 'Per Kalėdas nedirbame', 'Ant ledo lipti draudžiama!', 'Nuo stogo krinta sniegas', 'Pačiūžų nuoma', 'Dovanas supakuojame nemokamai'],
  desc: ['Nestovėkite prie namo.', 'Gražaus popieriaus pirkti nereikia.', 'Eikite lėtai.', 'Švenčių dienomis durys uždarytos.', 'Šiandien pamokų nebus.', 'Norite čiuožti? Užeikite čia.', 'Vaikščioti ežeru pavojinga.'],
  a: [2, 3, 6, 0, 5, 1]
},
r5: {
  from: 'draugės Aušros',
  text: `Brangi Kornelija,
greitai Kalėdos! Vakar mes su vaikais {0} eglutę.

Šiemet žiema tikra: vakar visą dieną {1}, todėl dabar kieme viskas balta. Mano vaikai {2} didelį sniego senį. Jie labai {3}, kad Kalėdų Senelis atneš jiems pačiūžas.

Per Kūčias mes visada {4} pas mano tėvus. Mama {5} žuvį ir grybus, o aš iškepsiu pyragą su aguonomis.

O kur tu {6} šventes? Gal sausio mėnesį jūs su Pauliumi {7} pas mus?

Gražių švenčių!
Aušra`,
  gaps: [[['papuošiau', 'papuošėme', 'papuošė'], 1, 'mes → papuošėme'], [['snigo', 'sninga', 'snigs'], 0, 'vakar → snigo'], [['nulipdžiau', 'nulipdė', 'nulipdėme'], 1, 'vaikai (jie) → nulipdė'], [['tikiu', 'tikime', 'tiki'], 2, 'jie → tiki'], [['važiuojame', 'važiuoju', 'važiuoja'], 0, 'mes → važiuojame'], [['paruošiu', 'paruoši', 'paruoš'], 2, 'mama (ji) → paruoš'], [['švęs', 'švęsi', 'švęsiu'], 1, 'tu → švęsi'], [['atvažiuosime', 'atvažiuosi', 'atvažiuosite'], 2, 'jūs → atvažiuosite']]
},
r6: {
  s: [['Saulė', 'Benai, ar tai tiesa, kad tu žiemą maudaisi ežere?'], ['Benas', 'Tiesa! Kiekvieną sekmadienį, jau antrus metus.'], ['Saulė', 'Ar tau nešalta?'], ['Benas', 'Pirmą minutę šalta, o paskui labai gera. Vandenyje būnu tik dvi minutes.'], ['Saulė', 'Ar eini vienas?'], ['Benas', 'Ne, vienam negalima, tai pavojinga. Mūsų grupėje yra dvylika žmonių. Vienam vyrui – jau septyniasdešimt metų!'], ['Saulė', 'O ką darote paskui?'], ['Benas', 'Greitai apsirengiame, geriame karštą arbatą ir einame į pirtį.'], ['Saulė', 'O aš žiemą labiausiai mėgstu sėdėti namie ir skaityti...'], ['Benas', 'Ateik bent pažiūrėti! Gausi arbatos.'], ['Saulė', 'Gerai, ateisiu, bet maudytis tikrai nenoriu!']],
  ex: ['Benas maudosi ežere žiemą.', true],
  items: [['Benas pradėjo maudytis tik šią žiemą.', false], ['Benas vandenyje būna trumpai.', true], ['Grupėje yra tik jauni žmonės.', false], ['Po maudynių visi eina į pirtį.', true], ['Saulė nori maudytis kartu su Benu.', false]]
},
r7: {
  about: 'Kūčias', title: 'Kūčios Lietuvoje',
  p: ['Gruodžio 24 dienos vakarą Lietuvoje švenčiame Kūčias. Tai labai svarbi šeimos šventė. Visi sėda prie stalo, kai danguje pasirodo pirma žvaigždė.', 'Prieš Kūčias reikia gražiai sutvarkyti namus. Ant stalo dedame šieno, o ant jo – baltą staltiesę.', 'Ant stalo turi būti dvylika patiekalų. Kūčių vakarienė yra be mėsos, be pieno ir be kiaušinių. Žmonės valgo silkę, grybus, žuvį ir kūčiukus. Kūčiukai – tai maži sausi sausainiai. Juos valgome su aguonų pienu.', 'Po vakarienės visi žaidžia. Pavyzdžiui, traukia šieno stiebelį: ilgas stiebelis – ilgas gyvenimas. Seni žmonės sako, kad šią naktį gyvūnai kalba kaip žmonės. Bet klausytis jų negalima!', 'Kalėdų rytą vaikai bėga prie eglutės ir ieško dovanų. Tada jau galima valgyti mėsą, tortą ir kitus skanius patiekalus.'],
  ex: { q: 'Kūčias lietuviai švenčia', o: ['gruodžio 24 d.', 'gruodžio 25 d.', 'gruodžio 31 d.'], a: 0 },
  items: [
    { q: 'Šeima sėda prie stalo, kai', o: ['ateina svečiai.', 'pasirodo pirma žvaigždė.', 'baigiasi darbas.'], a: 1 },
    { q: 'Po staltiese yra', o: ['pinigų.', 'duonos.', 'šieno.'], a: 2 },
    { q: 'Per Kūčias žmonės nevalgo', o: ['mėsos.', 'žuvies.', 'grybų.'], a: 0 },
    { q: 'Kūčiukai yra', o: ['gėrimas.', 'maži sausainiai.', 'šventinė duona.'], a: 1 },
    { q: 'Ilgas stiebelis rodo, kad žmogus', o: ['turės daug pinigų.', 'greitai ves.', 'ilgai gyvens.'], a: 2 }
  ]
},
w1: {
  icon: '🎅', ad: ['Kalėdų Senelis – į jūsų namus!', 'Gruodžio 20–25 dienomis aplankysime jūsų vaikus.', 'Užsakymo anketa: senelis-atvaziuoja.lt'], title: 'UŽSAKYMO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kada Kalėdų Senelis turi atvažiuoti?', 'Kiek vaikų bus šventėje? Kiek jiems metų?', 'Ką mėgsta veikti vaikai?', 'Kokių dovanų jie nori?', 'Koks jūsų adresas?'],
  model: ['Ivanas Petrovas.', 'Gruodžio 24 dieną, šeštą valandą vakaro.', 'Bus du vaikai: dukrai aštuoneri metai, o sūnėnui – ketveri.', 'Jie mėgsta piešti, šokti ir žaisti lauke.', 'Dukra nori pačiūžų, o sūnėnas – didelio automobilio.', 'Mūsų adresas – Antakalnio gatvė 20–12, Vilnius.']
},
w2: {
  task: 'Artėja Naujieji metai.', what: 'atviruką draugams',
  bullets: ['su kokia švente sveikinate;', 'ko linkite;', 'kada ir kur norite susitikti.'],
  model: 'Brangūs draugai! Sveikiname jus su Naujaisiais metais! Linkime sveikatos, meilės, laimės ir įdomių kelionių. Kviečiame pas mus į svečius sausio 9 dieną, penktą valandą. Kepsime picą! Ivanas ir Irina'
},
s1: ['Kokią šventę labiausiai mėgstate? Kodėl?', 'Kaip švenčiate Naujuosius metus?', 'Ką veikiate žiemą?', 'Kokia žiema yra jūsų šalyje?', 'Kokias dovanas mėgstate dovanoti?'],
s2: { pics: ['P03', 'P36'], topic: 'žiemą ir šventes', q: ['Ar jums patinka žiema? Kodėl?', 'Ką dovanojate savo šeimai per Kalėdas?', 'Kokius žiemos žaidimus žinote?'], ask: ['Kaip jūs švenčiate Kalėdas?', 'Ar jūs mokate slidinėti?'] },
s3: {
  icon: '⛸️', about: 'čiuožyklą',
  ad: ['Čiuožykla Rotušės aikštėje jau atidaryta!', 'Dirbame iki vasario 28 d.', 'Darbo dienomis – 14–21 val., savaitgaliais – 10–22 val.', 'Bilietas 1 valandai – 7 Eur, vaikams – 4 Eur.', 'Pačiūžų nuoma – 3 Eur.', 'Penktadieniais – šokiai ant ledo!'],
  q: ['Kur yra čiuožykla?', 'Iki kada ji dirbs?', 'Kelintą valandą čiuožykla atsidaro šeštadienį?', 'Kiek mokės suaugęs žmogus, jeigu jis neturi pačiūžų?', 'Kas vyksta penktadieniais?'],
  a: ['Čiuožykla yra Rotušės aikštėje.', 'Ji dirbs iki vasario dvidešimt aštuntos dienos.', 'Šeštadienį čiuožykla atsidaro dešimtą valandą.', 'Jis mokės dešimt eurų: septynis už bilietą ir tris už pačiūžas.', 'Penktadieniais vyksta šokiai ant ledo.']
},
lex: [['čiuožykla', 'каток'], ['pačiūžos', 'коньки'], ['slidės', 'лыжи'], ['rogutės', 'санки'], ['meduolis', 'пряник'], ['žvakė', 'свеча'], ['papuošti', 'украсить'], ['sodyba', 'усадьба (для отдыха)'], ['kaukė', 'маска'], ['šlapias', 'мокрый'], ['šienas', 'сено'], ['silkė', 'селёдка']]
});
