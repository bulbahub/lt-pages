EXAMS.push({
n: 6, icon: '🌲', title: 'Gamta ir gyvūnai',
l1: {
  places: ['miške', 'prie ežero', 'zoologijos sode', 'veterinarijos klinikoje', 'gėlių parduotuvėje', 'ūkyje', 'kino teatre'],
  ex: { a: 2, s: `M Žiūrėk, lokys miega!
F O kur liūtai?
M Liūtai ten, už beždžionių. Antrą valandą jiems duos mėsos.
F Eime greičiau, noriu pamatyti!` },
  items: [
    { a: 3, s: `F Kas atsitiko jūsų katinui?
M Jis dvi dienas nieko neėda ir tik guli.
F Padėkite jį ant stalo, pamatuosiu temperatūrą.
M Ar jam reikės vaistų?
F Taip, duosiu tablečių.` },
    { a: 0, s: `M Radau! Didelis baravykas!
F Kur? Aš randu tik voveraites.
M Čia, po egle. Žiūrėk, dar vienas!
F Krepšys jau pilnas. Kur mūsų takas?` },
    { a: 4, s: `F Norėčiau puokštės mamai.
M Kokios spalvos jai patinka?
F Geltona. Gal turite tulpių?
M Turime. Penkiolika tulpių – dvylika eurų.
F Puiku. Ir atviruką, prašom.` },
    { a: 1, s: `F Ar vanduo šaltas?
M Truputį, bet maudytis galima.
F Aš geriau pasėdėsiu ant kranto. Ar daug žuvų pagavai?
M Tik vieną. Po pietų paimsiu valtį ir plauksiu toliau.` },
    { a: 5, s: `M Kiek karvių turite?
F Dvidešimt. Jos duoda pieno visam kaimui.
M O kur vištos?
F Vištos už namo. Ar norite šviežių kiaušinių?
M Su malonumu! O kas vairuoja traktorių?
F Mano vyras.` }
  ]
},
l2: {
  ex: { q: 'Kokio gyvūno dabar nori vaikas?', o: ['@🐰', '@🐹', '@🐢'], a: 2, s: `M Ko nori Tomukas gimtadieniui? Triušio?
F Norėjo triušio, bet dabar nori vėžlio.
M O žiurkėno?
F Žiurkėną jau turi.` },
  items: [
    { q: 'Koks oras bus rytoj?', o: ['@☀️', '@🌧️', '@⛈️'], a: 0, s: `F Ar rytoj važiuosime prie ežero? Šiandien visą dieną lyja.
M Rytoj lietaus nebus, švies saulė.
F O audra? Girdėjau per radiją.
M Audra bus tik sekmadienį.` },
    { q: 'Ką draugai rado miške?', o: ['@🍄', '@🫐', '@🌰'], a: 1, s: `M Ar radote grybų?
F Grybų dar nėra, per sausa. Bet radome daug mėlynių!
M O riešutų?
F Riešutų bus tik rudenį.` },
    { q: 'Kiek metų yra vyro šuniui?', o: ['3', '6', '13'], a: 1, s: `F Koks gražus šuo! Ar jam treji metai?
M Ne, jis jau suaugęs. Jam šešeri.
F O mano šuniui trylika, jis labai senas.` },
    { q: 'Ką moteris sodina šiandien?', o: ['@🌳', '@🥕', '@🌹'], a: 2, s: `M Ar jau pasėjai morkas?
F Morkas pasėjau balandį. Šiandien sodinu rožes.
M O kada sodinsi obelį?
F Obelį sodinsiu rudenį.` },
    { q: 'Ko bijo vyras?', o: ['@🐝', '@🐍', '@🕷️'], a: 0, s: `F Eikime į mišką! Ar bijai gyvačių?
M Ne, gyvačių čia mažai. Vorų irgi nebijau.
F Tai ko tu bijai?
M Bičių! Man alergija.` }
  ]
},
l3: {
  about: 'vyro ir moters pokalbį apie šunį iš gyvūnų prieglaudos',
  s: `M Laba diena! Ar čia gyvūnų prieglauda? Internete mačiau šunį Riką. Ar jis dar pas jus?
F Laba diena! Rikas jau rado namus. Bet turime daug kitų šunų. Ar jums reikia didelio, ar mažo?
M Mažo, nes gyvename bute.
F Tada jums tiks Pupa. Ji maža, ruda, labai draugiška. Jai dveji metai.
M Ar ji mėgsta vaikus? Turiu dvi dukras.
F Labai! Bet ji nemėgsta kačių.
M Kačių neturime, tik žuvytes. Kiek kartų per dieną reikia eiti su ja į lauką?
F Tris kartus. Ir vakare reikia ilgai pavaikščioti.
M Gerai. Kada galime atvažiuoti susipažinti?
F Šiandien prieglauda jau nedirba. Atvažiuokite rytoj nuo vienuoliktos iki ketvirtos.
M Rytoj tinka. Atvažiuosime visa šeima. Ar reikia mokėti?
F Šuo nieko nekainuoja, bet prašome nupirkti kitiems šunims maisto.
M Žinoma! Ar dar ko nors reikia?
F Pasiimkite pavadėlį ir gerą nuotaiką!`,
  ex: { q: 'Šuo Rikas', o: ['serga.', 'jau turi namus.', 'yra labai senas.'], a: 1 },
  items: [
    { q: 'Vyras nori mažo šuns, nes', o: ['gyvena bute.', 'turi mažą automobilį.', 'didelis šuo brangus.'], a: 0 },
    { q: 'Pupa nemėgsta', o: ['vaikų.', 'žuvų.', 'kačių.'], a: 2 },
    { q: 'Su Pupa į lauką reikia eiti', o: ['2 kartus per dieną.', '3 kartus per dieną.', '4 kartus per dieną.'], a: 1 },
    { q: 'Vyras į prieglaudą važiuos', o: ['šiandien.', 'rytoj.', 'savaitgalį.'], a: 1 },
    { q: 'Prieglaudai vyras nupirks', o: ['žaislų.', 'vaistų.', 'maisto.'], a: 2 }
  ]
},
l4: {
  about: 'miško sodinimą', title: 'Pasodinkime mišką kartu!',
  s: `F Mylite gamtą? Padėkite pasodinti mišką! Balandžio dvidešimtą dieną kviečiame visus į Dzūkiją. Susitinkame devintą valandą ryto prie Varėnos stoties. Sodinsime berželius ir pušis. Įrankius duosime mes, o jūs pasiimkite guminius batus ir pirštines. Po darbo visi valgysime karštos sriubos. Iš Vilniaus važiuos nemokamas autobusas. Praėjusiais metais pasodinome tris tūkstančius medžių. Šiemet norime dar daugiau!`,
  ex: ['Visi kartu sodins', 'mišką', '.'],
  items: [
    ['Susitikimas prie stoties bus', ['devintą', '9'], 'valandą.'],
    ['Žmonės sodins berželius ir', ['pušis'], '.'],
    ['Reikia pasiimti guminius batus ir', ['pirštines'], '.'],
    ['Po darbo visi valgys karštos', ['sriubos'], '.'],
    ['Iš Vilniaus važiuos nemokamas', ['autobusas'], '.']
  ]
},
r1: {
  ex: { q: 'Koks šiandien oras?', o: ['Šiandien penktadienis.', 'Šilta ir saulėta.', 'Taip, einu.'], a: 1 },
  items: [
    { q: 'Koks jūsų šuns vardas?', o: ['Rudas ir didelis.', 'Margis.', 'Treji metai.'], a: 1 },
    { q: 'Ar jūsų katė pikta?', o: ['Ne, ji labai gera.', 'Taip, ji pilka.', 'Ne, vakar.'], a: 0 },
    { q: 'Kur randate tiek grybų?', o: ['Rugsėjį.', 'Labai skanūs.', 'Miške prie kaimo.'], a: 2 },
    { q: 'Kada žydi vyšnios?', o: ['Sode.', 'Gegužę.', 'Baltos.'], a: 1 },
    { q: 'Kas čia taip gražiai gieda?', o: ['Paukštis.', 'Ryte.', 'Medyje.'], a: 0 },
    { q: 'Pasiimk skėtį!', o: ['Nėra už ką.', 'Skėtis mėlynas.', 'Gerai. Ar lis?'], a: 2 }
  ]
},
r2: {
  words: ['Lapė', 'Ąžuolas', 'Upė', 'Debesis', 'Bitė', 'Ruduo', 'Sodas'],
  desc: ['Iš jo lyja lietus.', 'Ji ruda, gudri ir gyvena miške.', 'Čia auga obelys ir vyšnios.', 'Šis medis stiprus ir gyvena šimtus metų.', 'Tada lapai tampa geltoni ir krinta.', 'Ji skraido nuo gėlės prie gėlės.', 'Jis naktį šviečia danguje.', 'Ji teka į jūrą.'],
  a: [1, 3, 7, 0, 5, 4, 2]
},
r3: {
  A: { icon: '🐈', title: 'PADOVANOSIME KATINĄ', rows: [['Vardas', 'Rainis'], ['Amžius', '7 metai'], ['Spalva', 'pilka'], ['Kaina', '0 Eur'], ['Mėgsta', 'miegoti ir tylą'], ['Vaikai', 'nemėgsta mažų vaikų'], ['Namai', 'tinka mažas butas']] },
  B: { icon: '🐕', title: 'PARDUODAME ŠUNIUKĄ', rows: [['Vardas', 'Džekis'], ['Amžius', '3 mėnesiai'], ['Spalva', 'juoda ir balta'], ['Kaina', '350 Eur'], ['Mėgsta', 'bėgioti ir žaisti'], ['Vaikai', 'labai mėgsta vaikus'], ['Namai', 'reikia didelio kiemo']] },
  cols: ['Katinas Rainis', 'Šuniukas Džekis'],
  ex: ['Kuris gyvūnas yra vyresnis?', 0],
  items: [['Už kurį gyvūną reikia mokėti?', 1], ['Kuris gyvūnas tinka šeimai su mažais vaikais?', 1], ['Kuris gyvūnas yra ramesnis?', 0], ['Kuris gyvūnas yra vienos spalvos?', 0], ['Kuriam gyvūnui dar nėra vienų metų?', 1], ['Kuris gyvūnas gali gyventi mažame bute?', 0]]
},
r4: {
  signs: ['Maudytis draudžiama!', 'Nemaitinti gyvūnų!', 'Laužo vieta', 'Saugokite gamtą', 'Šunis vedžioti tik su pavadėliu', 'Dviračių takas'],
  desc: ['Čia galima kurti ugnį.', 'Čia augintinis negali bėgioti laisvas.', 'Čia galima nusipirkti medaus.', 'Neikite čia pėsčiomis.', 'Neduokite jiems valgyti.', 'Čia neplaukiokite.', 'Nepalikite šiukšlių miške.'],
  a: [5, 4, 0, 6, 1, 3]
},
r5: {
  from: 'draugės Vaidos',
  text: `Labas, Jurga,
rašau tau iš {0}!

Jau savaitę gyvenu pas {1}. Čia labai gražu: už namo yra didelis {2}. Kiekvieną rytą aš {3} vištas ir renku kiaušinius. Močiutė turi du {4} ir vieną seną šunį.

Vakar su pusbroliu buvome {5}. Radome daug {6}! Rytoj mes {7} prie ežero ir žvejosime.

Atvažiuok ir tu!
Vaida`,
  gaps: [[['kaimas', 'kaimo', 'kaimą'], 1, 'iš ko? → iš kaimo'], [['močiutę', 'močiutės', 'močiutė'], 0, 'pas ką? → pas močiutę'], [['sodą', 'sodo', 'sodas'], 2, 'yra kas? → sodas'], [['maitini', 'maitinu', 'maitina'], 1, 'aš → maitinu'], [['katinai', 'katinų', 'katinus'], 2, 'turi ką? → du katinus'], [['mišką', 'miške', 'miško'], 1, 'buvome kur? → miške'], [['uogų', 'uogas', 'uogos'], 0, 'daug ko? → uogų'], [['važiuosime', 'važiavome', 'važiuosite'], 0, 'rytoj mes → važiuosime']]
},
r6: {
  s: [['Rūta', 'Gediminai, kas čia, tavo balkone? Paukščių namelis?'], ['Gediminas', 'Taip, inkilas. Padariau jį pats kovo mėnesį.'], ['Rūta', 'Ir ar jau kas nors jame gyvena?'], ['Gediminas', 'Gyvena! Du paukščiai ir penki maži paukščiukai.'], ['Rūta', 'Kaip gražu! Ar jie tavęs nebijo?'], ['Gediminas', 'Pirmas dienas bijojo, o dabar jau ne. Ryte geriu kavą ir žiūriu, kaip jie skraido.'], ['Rūta', 'Ar duodi jiems duonos?'], ['Gediminas', 'Ne, duona paukščiams nesveika. Žiemą duodu saulėgrąžų, o vasarą jie patys randa maisto.'], ['Rūta', 'Aš irgi noriu tokio namelio, bet nemoku nieko padaryti iš medžio.'], ['Gediminas', 'Šeštadienį ateik pas mane, padarysime kartu!']],
  ex: ['Gediminas turi balkoną.', true],
  items: [['Gediminas nusipirko inkilą parduotuvėje.', false], ['Inkile gyvena paukščių šeima.', true], ['Paukščiai vis dar bijo Gedimino.', false], ['Žiemą Gediminas duoda paukščiams maisto.', true], ['Rūta moka daryti daiktus iš medžio.', false]]
},
r7: {
  about: 'elgesį miške', title: 'Ką reikia žinoti, kai einate į mišką?',
  p: ['Maždaug trečdalis Lietuvos yra miškas. Žmonės čia vaikšto, renka uogas ir grybus, žiūri į paukščius. Tačiau miške reikia būti atsargiems.', 'Prieš kelionę pasakykite šeimai, kur einate ir kada grįšite. Pasiimkite telefoną. Apsirenkite ryškiais drabužiais, pavyzdžiui, raudona striuke. Tada jus bus lengva pamatyti.', 'Miške gyvena erkės. Apsiaukite aukštus batus ir apsimaukite ilgas kelnes. Kai grįšite namo, gerai apžiūrėkite kūną.', 'Nevalgykite uogų ir grybų, kurių nepažįstate. Jeigu pamatėte mažą stirniuką, nelieskite jo. Jo mama yra netoli ir tuoj grįš.', 'Jeigu pasiklydote, nebėkite. Sustokite, pailsėkite ir skambinkite telefonu 112. Laukite vienoje vietoje, tada jus bus lengviau rasti.'],
  ex: { q: 'Miškų Lietuvoje yra', o: ['labai mažai.', 'maždaug trečdalis šalies.', 'daugiau kaip pusė šalies.'], a: 1 },
  items: [
    { q: 'Prieš kelionę reikia', o: ['pasakyti, kur einate.', 'nusipirkti žemėlapį.', 'gerai pamiegoti.'], a: 0 },
    { q: 'Į mišką geriausia apsirengti', o: ['žaliais drabužiais.', 'šortais.', 'ryškiais drabužiais.'], a: 2 },
    { q: 'Kai grįžtate iš miško, reikia', o: ['gerti vaistus.', 'apžiūrėti kūną.', 'plauti batus.'], a: 1 },
    { q: 'Jeigu radote mažą stirniuką,', o: ['paimkite jį namo.', 'duokite jam pieno.', 'nelieskite jo.'], a: 2 },
    { q: 'Jeigu pasiklydote, reikia', o: ['laukti vienoje vietoje.', 'bėgti prie kelio.', 'garsiai dainuoti.'], a: 0 }
  ]
},
r8: {
  title: 'Gandras – Lietuvos paukštis',
  text: `Gandras yra Lietuvos nacionalinis paukštis. Jis baltas su juodais sparnais, o jo kojos ilgos ir raudonos. Pavasarį gandrai grįžta iš {0} kraštų. Dažniausiai jie atskrenda kovo {1}. Žmonės džiaugiasi, kai pamato pirmą gandrą.

Gandrai mėgsta gyventi šalia {2}. Savo lizdą jie stato {3} medyje arba ant stulpo. Gandrai gaudo varles, peles ir {4} vabzdžius. Vasarą jie visą dieną neša maistą {5} gandriukams.

Rugpjūčio pabaigoje gandrai, {6} vasarą gyveno Lietuvoje, vėl skrenda į Afriką. Kelionė ilga ir sunki, bet kitais metais jie dažnai grįžta į tą patį lizdą.`,
  gaps: [[['šilti', 'šiltų', 'šiltus'], 1, 'iš kokių kraštų? → iš šiltų'], [['mėnuo', 'mėnesio', 'mėnesį'], 2, 'kada? → kovo mėnesį'], [['žmonės', 'žmonių', 'žmones'], 1, 'šalia ko? → šalia žmonių'], [['aukštas', 'aukštą', 'aukštame'], 2, 'kokiame medyje? → aukštame'], [['didelius', 'dideli', 'didelių'], 0, 'gaudo kokius vabzdžius? → didelius'], [['maži', 'mažiems', 'mažus'], 1, 'neša kam? → mažiems gandriukams'], [['kurie', 'kuriuos', 'kurių'], 0, 'gandrai gyveno → kurie']]
},
w1: {
  icon: '🐾', ad: ['Gyvūnų prieglauda „Letenėlė“ ieško savanorių!', 'Padėkite mums vedžioti šunis ir maitinti kates.', 'Savanorio anketa: letenele.lt'], title: 'SAVANORIO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kur jūs gyvenate?', 'Ar turite arba turėjote gyvūnų?', 'Kodėl norite padėti prieglaudai?', 'Ką galite daryti prieglaudoje?', 'Kiek valandų per savaitę galite dirbti?'],
  model: ['Ivanas Petrovas.', 'Gyvenu Vilniuje, Antakalnio gatvėje.', 'Vaikystėje turėjau šunį, dabar gyvūnų neturiu.', 'Labai myliu gyvūnus ir turiu laisvo laiko.', 'Galiu vedžioti šunis ir tvarkyti kiemą.', 'Galiu dirbti keturias valandas per savaitę, šeštadieniais.']
},
w2: {
  task: 'Dingo jūsų katė.', what: 'skelbimą',
  bullets: ['kada ir kur ji dingo;', 'kaip ji atrodo;', 'ką turi daryti žmogus, kuris ją rado.'],
  model: 'Dėmesio! Vakar, sekmadienį, Antakalnio gatvėje dingo mūsų katė Micė. Ji pilka, viena koja balta, akys žalios. Jeigu ją radote, prašome paskambinti telefonu +37061234567. Labai laukiame! Ivanas ir Irina'
},
// Papildomos užduotys
l5: {
  about: 'draugų gyvūnus', q: 'Kokį gyvūną kas turi?',
  who: ['Eglė', 'Justinas', 'Povilas', 'Renata', 'Silvija', 'Ramūnas'],
  opts: ['arklys', 'triušis', 'katė', 'šuo', 'vėžlys', 'papūga', 'žuvytės'], a: [2, 6, 3, 1, 5, 0],
  s: `F Labas, Justinai. Einu pas gyvūnų gydytoją: mano katė nieko nevalgo.
M Labas, Egle. Vargšė katė! O aš einu pirkti maisto savo žuvytėms.
F Žuvytėms? Aš galvojau, kad tu nori šuns.
M Norėjau, bet mano butas per mažas. Šunį nusipirko Povilas. Jis gyvena name su sodu.
F O mano sesuo Renata turi triušį. Jis baltas ir labai gražus, bet suvalgė visas mano gėles!
M Oi! O ar girdėjai Silvijos papūgą? Ji kiekvieną rytą sako „labas vakaras“!
F Girdėjau! Labai juokinga. O ar žinai, kad Ramūnas nusipirko arklį?
M Arklį? Bet jis gyvena mieste!
F Arklys gyvena kaime, pas jo tėvus. Ramūnas ten važiuoja kiekvieną savaitgalį.
M Įdomu. Mano sūnus labai nori vėžlio. Jis sako, kad vėžliai gyvena šimtą metų.
F Vėžlys? Su juo net pažaisti negalima. Nepirk!
M Gerai, dar pagalvosiu. Tegul tavo katė greičiau pasveiksta!
F Ačiū! Iki!`
},
l6: {
  about: 'radijo pokalbį apie bites mieste',
  ex: ['Algirdo bitės gyvena ant viešbučio.', 1],
  items: [
    ['Viešbučio svečiams bitės yra pavojingos.', 0],
    ['Mieste bitės randa daug maisto.', 1],
    ['Viešbučio svečiai gali valgyti šio medaus.', 1],
    ['Šio medaus galima nusipirkti.', 0],
    ['Vaikams pamatyti bičių negalima.', 0]
  ],
  s: `F Mūsų svečias Algirdas augina bites miesto centre, ant viešbučio stogo! Algirdai, ar tai ne pavojinga?
M Ne, mano bitės labai ramios. Per trejus metus jos įgėlė tik man, o viešbučio svečiams – niekada.
F O ar bitės mieste randa maisto?
M Taip, net daugiau negu kaime! Parkuose ir soduose visą vasarą yra gėlių.
F Koks yra miesto medus?
M Labai skanus! Pernai turėjome šimtą kilogramų. Viešbutis jo duoda svečiams per pusryčius.
F Ar galima jo nusipirkti?
M Deja, ne. Medaus per mažai, todėl jo neparduodame.
F Gaila! O ar galima ateiti ir pamatyti bites?
M Taip, kiekvieną pirmadienį pas mus ateina vaikai iš mokyklų. Aš jiems viską parodau ir papasakoju.`
},
r9: {
  l: [
    'Sveika, Jolanta,\nsavaitgalį važiuojame į {0}. Ar gali maitinti mūsų katiną? Jo maistas yra {1} šaldytuvo. Katinas valgo du kartus {2} dieną. Tik neduok {3} pieno!\nTadas',
    'Labas, Tadai,\ngerai, ateisiu ir ryte, {4} vakare. Ar galiu ateiti {5} dukra? Ji labai myli gyvūnus, {6} namie mes jų neturime.\nJolanta'
  ],
  cards: ['kaimą', 'ant', 'per', 'jam', 'ir', 'su', 'bet', 'kad', 'mane'],
  why: ['yra kur? → ant šaldytuvo', 'du kartus per dieną', 'neduok kam? katinui → jam', 'ir ryte, ir vakare', 'ateiti su kuo? → su dukra', 'myli gyvūnus, bet jų neturi']
},
r10: {
  ask: 'Ką moteris sako vyrui?', who: ['Vyras', 'Moteris'],
  q: [
    'Labas rytas, Nijole! Kur eini taip anksti su krepšiu?',
    'O aš grybų visai nepažįstu. Ar tai nepavojinga?',
    'Protinga. Ir ką darai su grybais?',
    'Skanu! O ar nebijai viena miške pasiklysti?',
    'Aš irgi norėčiau kada nors pabandyti. Ar galiu eiti kartu?',
    'Gerai, tuoj apsiausiu. Tik krepšio neturiu. Ką pasiimti?',
    'Supratau. Po penkių minučių ateisiu!'
  ],
  opts: [
    'Ne, šiame ežere maudytis negalima.',
    'Ne, šį mišką pažįstu nuo vaikystės. Ir telefone turiu žemėlapį.',
    'Tiks ir kibiras. Tik neimk plastikinio maišelio.',
    'Į mišką. Vakar lijo, todėl šiandien turi būti daug grybų.',
    'Renku tik tuos, kuriuos gerai žinau. Kitų neliečiu.',
    'Žinoma! Tik apsiauk aukštus batus, nes žolė šlapia.',
    'Vienus iš karto kepu su svogūnais, kitus džiovinu žiemai.'
  ],
  a: [3, 4, 6, 1, 5, 2]
},
r11: {
  kind: 'msg',
  t: [
    ['Rokas', 'Sveiki! Sekmadienį einu į žygį per mišką iki ežero. Eisime apie 12 kilometrų. Gal norite kartu? Susitinkame 9 val. autobusų stotelėje. Pasiimkite vandens ir sumuštinių. Karštos arbatos atnešiu visiems.'],
    ['Ugnė', 'Labas, Rokai! Labai noriu eiti. Ar galiu pasiimti savo šunį? Jis jaunas ir mėgsta ilgai bėgioti. Tik prašau – ne taip anksti! Gal susitinkame dešimtą? Savaitgalį noriu pamiegoti.'],
    ['Dainius', 'Labas! Man dvylika kilometrų per daug, nes dar skauda koją. Atvažiuosiu automobiliu prie ežero ir ten jūsų palauksiu. Atvešiu malkų, ant laužo iškepsime dešrelių. Vakare jus visus parvešiu namo.']
  ],
  ex: ['Kviečia draugus į žygį.', 0],
  items: [
    ['Negali daug vaikščioti.', 2],
    ['Nori ateiti su gyvūnu.', 1],
    ['Turės karšto gėrimo.', 0],
    ['Nori susitikti vėliau.', 1],
    ['Nori gaminti maistą lauke.', 2],
    ['Rašo, ką reikia pasiimti.', 0]
  ]
},
r12: {
  l: [
    'Labas, Vytai,\nvakar atvažiavau {0} senelius į kaimą. Čia nėra nei automobilių, {1} triukšmo. Šiandien ryte, {2} visi dar miegojo, nuėjau prie ežero ir pamačiau stirną! Ji stovėjo ir žiūrėjo tiesiai {3} mane.\nGiedrė',
    'Sveika, Giedre,\nkaip tau gera! Ar seneliai dar turi arklį, {4} mus vežiojo, kai buvome maži? Labai norėčiau jį vėl pamatyti. Penktadienį vakare galiu atvažiuoti autobusu {5} Vilniaus. Autobusas išvažiuoja šeštą, tad būsiu pas jus {6} dviejų valandų, aštuntą.\nVytas'
  ],
  gaps: [['pas'], ['nei'], ['kai', 'kol'], ['į'], ['kuris'], ['iš'], ['po']],
  why: ['nei automobilių, nei triukšmo', 'kada? → kai visi miegojo', 'žiūrėjo kur? → į mane', 'arklys, kuris mus vežiojo', 'autobusas iš kur? → iš Vilniaus', 'kada? → po dviejų valandų']
},
r13: {
  ex: { q: 'Prašome nemaitinti gyvūnų!', o: ['Gyvūnams duoti maisto negalima.', 'Gyvūnai šiandien nieko nevalgė.', 'Gyvūnų maistą pirkite kasoje.'], a: 0 },
  items: [
    { q: 'Parke šunį vedžiokite su pavadėliu.', o: ['Su šunimi į parką eiti negalima.', 'Šuo negali bėgioti po parką vienas.', 'Parke galima nusipirkti šunį.'], a: 1 },
    { q: 'Rytoj vakare bus stiprus vėjas ir lietus. Neikite į mišką!', o: ['Rytoj vakare bus blogas oras.', 'Šiandien lyja.', 'Rytoj bus geras oras vaikščioti miške.'], a: 0 },
    { q: 'Benai, laistyk mano gėles du kartus per savaitę, bet kaktuso nelaistyk! Teta Onutė', lead: 'Benas turi', o: ['laistyti gėles kasdien.', 'nupirkti kaktusą.', 'kaktusui vandens neduoti.'], a: 2 },
    { q: 'Parduodame medų. Atvažiuokite savaitgalį į mūsų ūkį ir pamatykite, kaip gyvena bitės.', o: ['Ūkyje galima ir nusipirkti medaus, ir pamatyti bites.', 'Ūkis parduoda bites.', 'Medų atveža į namus.'], a: 0 },
    { q: 'Maudytis negalima: vanduo nešvarus.', o: ['Vanduo labai šaltas.', 'Čia plaukioti negalima.', 'Šį vandenį galima gerti.'], a: 1 },
    { q: 'Radome rudą katiną. Jis labai ramus ir laukia savo šeimininko.', o: ['Kažkas parduoda katiną.', 'Katinas jau grįžo namo.', 'Šeimininkas gali pasiimti katiną.'], a: 2 }
  ]
},
r14: {
  text: `Labas, Justai,
mano {0} gyvena ežys! Ten daug lapų ir krūmų, jam labai patinka. Dieną jis {1}, o naktį ieško maisto. Jis ėda vabalus, todėl labai {2} man auginti daržoves.
Pradžioje aš duodavau jam pieno, bet tai buvo {3}: nuo pieno ežiams skauda pilvą. Dabar vakare padedu lėkštę su {4}, nes vasara karšta ir jis nori gerti.
Greitai bus ruduo. Ežys daug ėda, nes {5} jis tik miegos. Lapų nedeginsiu: po jais ežys turės šiltus {6}. Atvažiuok jo pamatyti!
Danguolė`,
  gaps: [
    [['bute', 'kišenėje', 'sode'], 2],
    [['dirba', 'miega', 'medžioja'], 1, 'naktį ieško maisto, o dieną miega'],
    [['padeda', 'trukdo', 'draudžia'], 0, 'ėda vabalus → padeda man'],
    [['dovana', 'tiesa', 'klaida'], 2, 'nuo pieno skauda pilvą → tai buvo klaida'],
    [['vandeniu', 'druska', 'šakute'], 0, 'nori gerti → lėkštė su vandeniu'],
    [['vasarą', 'žiemą', 'vakar'], 1, 'po rudens, žiemą, ežys miega'],
    [['batus', 'namus', 'pietus'], 1, 'po lapais ežys gyvens → namus']
  ]
},
w3: {
  pic: 'P06', task: 'Paveikslėlyje matote valgyklą, kurioje jūs pietaujate. Parašykite kolegai žinutę',
  bullets: ['kur yra ši valgykla', 'ar joje daug žmonių', 'ką ten galima valgyti', 'ar jums ten patinka'],
  model: 'Labas, Igoriau! Radau gerą valgyklą prie savo darbo. Per pietus čia daug žmonių, todėl sunku rasti laisvą stalą. Galima valgyti sriubą, žuvį ir salotas. Maistas skanus ir pigus. Ateik rytoj!'
},
s1: ['Ar turite arba norėtumėte turėti naminį gyvūną?', 'Koks metų laikas jums labiausiai patinka? Kodėl?', 'Ką mėgstate veikti gamtoje?', 'Ar mėgstate rinkti grybus arba žvejoti?', 'Papasakokite apie savo šalies gamtą.'],
s2: { pics: ['A09', 'P24'], topic: 'gamtą ir atostogas', q: ['Kur jūs ilsitės vasarą?', 'Ar mėgstate nakvoti palapinėje? Kodėl?', 'Ką pasiimate, kai einate į mišką?'], ask: ['Ar jūs mėgstate rinkti grybus?', 'Ar jums patinka maudytis ežere?'] },
s3: {
  icon: '🍂', about: 'žygį',
  ad: ['Žygis pėsčiomis „Rudens spalvos“', 'Sekmadienį, spalio 10 d., Labanoro miške.', 'Pradžia – 10 val., prie Labanoro bažnyčios.', 'Žygio ilgis – 12 km.', 'Kaina – 8 Eur, vaikams nemokamai.', 'Pietūs prie laužo. Pasiimkite puodelį ir šaukštą!'],
  q: ['Kada vyks žygis?', 'Kur prasidės žygis?', 'Kiek kilometrų reikės eiti?', 'Kiek kainuoja žygis suaugusiam žmogui ir vaikui?', 'Ką reikia pasiimti?'],
  a: ['Žygis vyks sekmadienį, spalio dešimtą dieną.', 'Žygis prasidės prie Labanoro bažnyčios, dešimtą valandą.', 'Reikės eiti dvylika kilometrų.', 'Suaugusiam žmogui žygis kainuoja aštuonis eurus, o vaikams – nemokamai.', 'Reikia pasiimti puodelį ir šaukštą.']
},
lex: [['lokys', 'медведь'], ['beždžionė', 'обезьяна'], ['baravykas', 'белый гриб'], ['voveraitė', 'лисичка (гриб)'], ['krantas', 'берег'], ['valtis', 'лодка'], ['vėžlys', 'черепаха'], ['prieglauda', 'приют'], ['pavadėlis', 'поводок'], ['inkilas', 'скворечник'], ['erkė', 'клещ'], ['pasiklysti (pasiklydo)', 'заблудиться']]
});
