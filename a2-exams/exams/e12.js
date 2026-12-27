EXAMS.push({
n: 12, icon: '⏰', title: 'Mano diena',
l1: {
  places: ['skalbykloje', 'vonioje', 'lifte', 'prie bankomato', 'garaže', 'valgykloje', 'miegamajame'],
  ex: { a: 2, s: `M Labas rytas! Kelintas aukštas?
F Penktas, ačiū. O jūs?
M Aš važiuoju į aštuntą. Oi, kodėl sustojome?
F Nieko tokio, tuoj vėl važiuosime.` },
  items: [
    { a: 6, s: `F Kelkis, jau septynios!
M Dar penkias minutes... Kur mano telefonas?
F Po pagalve. Kelkis, pavėluosi į darbą!
M Gerai, gerai. Labas rytas.` },
    { a: 0, s: `M Atsiprašau, kaip įjungti šią mašiną?
F Sudėkite drabužius, įberkite miltelių ir įmeskite du eurus.
M Kiek laiko reikės laukti?
F Keturiasdešimt minučių. Baltus marškinius dėkite atskirai.` },
    { a: 3, s: `F Atsiprašau, ar jūs jau baigėte?
M Dar ne. Pamiršau kodą.
F Atsargiai, po trijų klaidų kortelės neatgausite!
M Žinau. O, prisiminiau! Paimsiu penkiasdešimt eurų.` },
    { a: 5, s: `M Ką šiandien imsi?
F Žirnių sriubos. Ir kotletą su bulvėmis.
M Prie kasos didelė eilė!
F Nieko tokio, turime visą valandą. Direktorius irgi čia pietauja.` },
    { a: 1, s: `F Ar greitai baigsi? Man irgi reikia nusiprausti.
M Tuoj. Kur mano dantų šepetėlis?
F Stiklinėje, prie veidrodžio.
M Ačiū. O rankšluostis?
F Ant durų.` }
  ]
},
l2: {
  ex: { q: 'Ką vyras daro kiekvieną rytą?', o: ['@🏃', '@🚿', '@📰'], a: 1, s: `F Ar ryte bėgioji?
M Ne, bėgioju tik savaitgaliais.
F O laikraštį skaitai?
M Skaitau darbe. Kiekvieną rytą prausiuosi po šaltu dušu!` },
  items: [
    { q: 'Kelintą valandą keliasi moteris?', o: ['5.30', '6.30', '7.30'], a: 1, s: `M Kelintą valandą keliesi? Pusę aštuonių?
F Ne, anksčiau, pusę septynių.
M O aš pusę šešių, nes dirbu toli.` },
    { q: 'Ką vyras gamins vakarienei?', o: ['@🍝', '@🥗', '@🍲'], a: 0, s: `F Kas šiandien gamina vakarienę?
M Aš! Norėjau virti sriubą, bet neturime morkų.
F Gal tada padarysi salotų?
M Ne, išvirsiu makaronų su sūriu.` },
    { q: 'Ko reikia nupirkti namams?', o: ['@🧼', '@🧻', '@🧽'], a: 1, s: `M Einu į parduotuvę. Ko mums reikia? Muilo?
F Muilo yra. Kempinių irgi yra.
M O tualetinio popieriaus?
F Popieriaus tikrai reikia, nupirk.` },
    { q: 'Kiek laiko moteris važiuoja į darbą?', o: ['15 min.', '40 min.', '50 min.'], a: 2, s: `M Ar ilgai važiuoji į darbą? Penkiolika minučių?
F Ne, penkiasdešimt!
M Taip ilgai! Aš važiuoju keturiasdešimt ir galvojau, kad tai daug.` },
    { q: 'Ką moteris veiks vakare?', o: ['@🛁', '@📺', '@📖'], a: 0, s: `M Gal vakare žiūrėsime filmą?
F Ne, šiandien buvo sunki diena.
M Tai gal skaitysi knygą?
F Ne, noriu tik gulėti vonioje ir klausytis muzikos.` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį apie darbo dieną',
  s: `F Rimai, girdėjau, kad turi naują darbą. Kuo dabar dirbi?
M Dirbu kepėju. Kepu duoną ir bandeles.
F Puiku! Bet tikriausiai reikia labai anksti keltis?
M Taip, keliuosi antrą valandą nakties! Darbą pradedu trečią.
F Oi! O kada baigi?
M Vienuoliktą ryto. Tada grįžtu namo ir einu miegoti.
F O kada matai šeimą?
M Pusę keturių pasiimu vaikus iš mokyklos. Ruošiame pamokas, žaidžiame kieme.
F O kas gamina vakarienę?
M Žmona. Ji grįžta iš darbo šeštą, o vakarieniaujame septintą.
F Ir kada eini miegoti?
M Devintą. Vaikai juokiasi, kad tėtis eina miegoti pirmas!
F Ar tau nesunku?
M Pirmą mėnesį buvo sunku, o dabar man patinka. Naktį gatvėse tylu, į darbą važiuoju dviračiu.
F O savaitgaliais?
M Šeštadienį dirbu, bet sekmadienį – ne. Tada miegu iki aštuntos!`,
  ex: { q: 'Vyras dirba', o: ['vairuotoju.', 'kepėju.', 'mokytoju.'], a: 1 },
  items: [
    { q: 'Vyras pradeda dirbti', o: ['2 val.', '3 val.', '11 val.'], a: 1 },
    { q: 'Vaikus iš mokyklos pasiima', o: ['močiutė.', 'mama.', 'tėtis.'], a: 2 },
    { q: 'Šeima vakarieniauja', o: ['18 val.', '19 val.', '21 val.'], a: 1 },
    { q: 'Į darbą vyras važiuoja', o: ['dviračiu.', 'automobiliu.', 'autobusu.'], a: 0 },
    { q: 'Vyras nedirba', o: ['pirmadienį.', 'šeštadienį.', 'sekmadienį.'], a: 2 }
  ]
},
l4: {
  about: 'vandenį name', title: 'Dėmesio, namo gyventojai!',
  s: `F Gerbiami gyventojai! Kitą trečiadienį jūsų name nebus karšto vandens. Vandens nebus nuo aštuntos valandos ryto iki šeštos valandos vakaro. Meistrai keis senus vamzdžius. Laiptinėje dieną gali būti garsu. Prašome nestatyti automobilių prie pirmos laiptinės. Mokėti už šiuos darbus nereikės. Jeigu turite klausimų, skambinkite namo pirmininkei Birutei. Atsiprašome už nepatogumus!`,
  ex: ['Name nebus karšto', 'vandens', '.'],
  items: [
    ['Karšto vandens nebus kitą', ['trečiadienį'], '.'],
    ['Vandens nebus iki', ['šeštos', '6', '18'], 'valandos vakaro.'],
    ['Meistrai keis senus', ['vamzdžius'], '.'],
    ['Automobilių negalima statyti prie', ['pirmos', '1'], 'laiptinės.'],
    ['Skambinti galima namo pirmininkei', ['Birutei'], '.']
  ]
},
r1: {
  ex: { q: 'Kiek dabar valandų?', o: ['Pusė trijų.', 'Trečiadienis.', 'Kasdien.'], a: 0 },
  items: [
    { q: 'Kada paprastai keliatės?', o: ['Lovoje.', 'Septintą.', 'Septynias valandas.'], a: 1 },
    { q: 'Ką veikiate po darbo?', o: ['Einu į sporto klubą.', 'Nuo penktos valandos.', 'Kolegos labai geri.'], a: 0 },
    { q: 'Kas šiandien plaus indus?', o: ['Karštu vandeniu.', 'Po vakarienės.', 'Aš plausiu.'], a: 2 },
    { q: 'Kaip dažnai tvarkote namus?', o: ['Kartą per savaitę.', 'Dvi valandas.', 'Su muzika.'], a: 0 },
    { q: 'Ar jau vakarieniavote?', o: ['Taip, šįryt.', 'Dar ne, tuoj valgysime.', 'Ne, pietums.'], a: 1 },
    { q: 'Labos nakties!', o: ['Labas rytas!', 'Skanaus!', 'Saldžių sapnų!'], a: 2 }
  ]
},
r2: {
  words: ['Žadintuvas', 'Muilas', 'Dulkių siurblys', 'Indaplovė', 'Lygintuvas', 'Vidurnaktis', 'Savaitgalis'],
  desc: ['Juo valome kilimą ir grindis.', 'Dvi dienos, kai daug žmonių nedirba.', 'Ryte jis garsiai skamba ir mes keliamės.', 'Tada yra dvylikta valanda nakties.', 'Jo reikia, kai plauname rankas.', 'Jis rodo, kiek šiandien laipsnių.', 'Ji pati plauna lėkštes ir puodelius.', 'Jis karštas. Jo reikia marškiniams ir kelnėms.'],
  a: [2, 4, 0, 6, 7, 3, 1]
},
r3: {
  A: { icon: '🧺', title: 'SKALBYKLA „BURBULAS“', rows: [['Ką galima daryti', 'skalbti ir džiovinti drabužius'], ['Kaina', '5 Eur už 8 kg'], ['Darbo laikas', 'I–VII, visą parą'], ['Vieta', 'Stoties g. 14'], ['Kas dirba', 'viską darote patys'], ['Kaip mokėti', 'monetomis arba kortele']] },
  B: { icon: '🧽', title: 'FIRMA „ŠVARŪS NAMAI“', rows: [['Ką galime daryti', 'tvarkyti butą, plauti langus'], ['Kaina', '15 Eur už valandą'], ['Darbo laikas', 'I–V 8–18 val.'], ['Vieta', 'atvažiuojame pas jus'], ['Kas dirba', 'mūsų darbuotojai'], ['Kaip mokėti', 'tik internetu'], ['Naujiems klientams', 'pirma valanda nemokamai']] },
  cols: ['„Burbulas“', '„Švarūs namai“'],
  ex: ['Kur galima išskalbti drabužius?', 0],
  items: [['Kas išplaus jūsų langus?', 1], ['Kur galima ateiti naktį?', 0], ['Kas atvažiuoja į jūsų namus?', 1], ['Kur jūs turite dirbti patys?', 0], ['Kur galima mokėti monetomis?', 0], ['Kur nauji klientai moka mažiau?', 1]]
},
r4: {
  signs: ['Nerūkyti', 'Popierius. Stiklas. Plastikas', 'Paštas atsidaro 10 val.', 'Išjunkite šviesą!', 'Dušas neveikia', 'Naktinis autobusas'],
  desc: ['Juo galima grįžti namo po vidurnakčio.', 'Devintą valandą ateiti dar per anksti.', 'Cigaretes palikite kišenėje.', 'Kai išeinate, lempa neturi degti.', 'Laikraščius ir butelius meskite atskirai.', 'Čia pietauja darbuotojai.', 'Šiandien čia nusiprausti negalėsite.'],
  a: [2, 4, 1, 3, 6, 0]
},
r5: {
  from: 'sesers Karolinos',
  text: `Labas, Viktorija,
klausi, kaip aš dabar {0} Kaune.

Mano diena prasideda anksti. Aš {1} šeštą valandą ir iš karto geriu kavą. Mano draugė Gabrielė {2} vėliau, nes jos paskaitos prasideda dešimtą. Į universitetą mes {3} pėsčiomis.

Vakar po paskaitų aš {4} drabužius ir tvarkiau kambarį. O vakare Gabrielė {5} picą. Ji puikiai gamina!

Šį savaitgalį mes {6}: miegosime iki vienuoliktos!

O kaip tu? Ar tu vis dar taip vėlai {7} miegoti?

Bučiuoju!
Karolina`,
  gaps: [[['gyvenu', 'gyveni', 'gyvena'], 0, 'aš → gyvenu'], [['keliasi', 'keliuosi', 'keliesi'], 1, 'aš → keliuosi'], [['atsikelia', 'atsikeliu', 'atsikeli'], 0, 'draugė (ji) → atsikelia'], [['einu', 'eina', 'einame'], 2, 'mes → einame'], [['skalbė', 'skalbiau', 'skalbei'], 1, 'aš → skalbiau'], [['iškepiau', 'iškepei', 'iškepė'], 2, 'Gabrielė (ji) → iškepė'], [['ilsėsimės', 'ilsėsiuosi', 'ilsėsis'], 0, 'mes → ilsėsimės'], [['einu', 'eini', 'eina'], 1, 'tu → eini']]
},
r6: {
  s: [['Greta', 'Tautvydai, kas jūsų šeimoje gamina maistą?'], ['Tautvydas', 'Dažniausiai aš. Žmona negali, ji grįžta namo tik aštuntą.'], ['Greta', 'Puiku! O mano vyras moka tik išvirti arbatos.'], ['Tautvydas', 'Tai visada gamini tu?'], ['Greta', 'Taip. Bet jis plauna indus ir perka maistą. O mūsų sūnus pats skalbia savo drabužius!'], ['Tautvydas', 'Sūnus? Kiek jam metų?'], ['Greta', 'Keturiolika. Jis kasdien žaidžia futbolą, todėl skalbti reikia dažnai.'], ['Tautvydas', 'Šaunu! Mūsų dukra dar maža, bet kasdien duoda maisto katinui.'], ['Greta', 'O ko tu nemėgsti daryti?'], ['Tautvydas', 'Nemėgstu plauti langų. Kartą per metus paskambiname valymo firmai.'], ['Greta', 'Gera idėja! Duok man jų telefono numerį, mūsų langai jau labai nešvarūs.']],
  ex: ['Tautvydas gamina maistą šeimai.', true],
  items: [['Tautvydo žmona anksti grįžta namo.', false], ['Gretos vyras perka maistą.', true], ['Gretos sūnus sportuoja.', true], ['Tautvydas pats plauna langus.', false], ['Greta nori paskambinti valymo firmai.', true]]
},
r7: {
  about: 'gerą rytą', title: 'Kaip gerai pradėti rytą?',
  p: ['Daug žmonių ryte skuba. Jie keliasi per vėlai, greitai geria kavą ir ilgai ieško raktų. Bet rytas gali būti ir ramus.', 'Geras rytas prasideda vakare. Prieš miegą paruoškite drabužius, sudėkite daiktus į krepšį ir padėkite raktus prie durų. Telefono į lovą neimkite ir eikite miegoti iki vienuoliktos.', 'Kelkitės kasdien tuo pačiu laiku, net ir savaitgalį. Kai suskamba žadintuvas, nemiegokite „dar penkias minutes“. Atidarykite langą ir išgerkite stiklinę vandens.', 'Būtinai pusryčiaukite. Geriausia valgyti košę, kiaušinių arba duonos su sūriu. Saldi bandelė duoda energijos tik valandai, o paskui jūs vėl norėsite valgyti.', 'Ryte neskaitykite naujienų ir darbo laiškų. Geriau pakalbėkite su šeima arba paklausykite muzikos. Jeigu dirbate netoli, eikite į darbą pėsčiomis. Tada ir diena bus geresnė.'],
  ex: { q: 'Ryte daug žmonių', o: ['ilsisi.', 'skuba.', 'sportuoja.'], a: 1 },
  items: [
    { q: 'Drabužius geriausia paruošti', o: ['vakare.', 'ryte.', 'savaitgalį.'], a: 0 },
    { q: 'Kai suskamba žadintuvas, reikia', o: ['dar truputį pamiegoti.', 'paimti telefoną.', 'išgerti vandens.'], a: 2 },
    { q: 'Saldi bandelė duoda energijos', o: ['visai dienai.', 'vienai valandai.', 'iki pietų.'], a: 1 },
    { q: 'Ryte nereikia', o: ['skaityti darbo laiškų.', 'kalbėti su šeima.', 'klausytis muzikos.'], a: 0 },
    { q: 'Jeigu darbas netoli, geriausia', o: ['važiuoti automobiliu.', 'dirbti namie.', 'eiti pėsčiomis.'], a: 2 }
  ]
},
r8: {
  title: 'Kaip atsirado dantų šepetėlis?',
  text: `{0} rytą mes valome dantis. Seniau žmonės tai darė ne šepetėliu, o plonu {1}. Dantų šepetėliai atsirado {2} maždaug prieš penkis šimtus metų. Juos gamino iš bambuko ir {3} plaukų. Į Europą šepetėliai atkeliavo daug vėliau.

Šiuolaikinis šepetėlis atsirado 1938 metais Amerikoje. Jis buvo daug {4}. Dabar galima nusipirkti ir elektrinį šepetėlį.

Gydytojai sako, kad dantis reikia valyti du {5} per dieną: ryte ir vakare, maždaug dvi minutes. O po {6} mėnesių reikia nusipirkti naują šepetėlį. Vaikams reikia mažesnio šepetėlio negu suaugusiems.`,
  gaps: [[['Kiekvienas', 'Kiekvieną', 'Kiekvieno'], 1, 'kada? → kiekvieną rytą'], [['pagaliuku', 'pagaliukas', 'pagaliuką'], 0, 'valė kuo? → plonu pagaliuku'], [['Kinija', 'Kinijos', 'Kinijoje'], 2, 'kur? → Kinijoje'], [['gyvūnai', 'gyvūnų', 'gyvūnus'], 1, 'iš kieno plaukų? → iš gyvūnų'], [['patogesnis', 'patogesnį', 'patogesnio'], 0, 'šepetėlis buvo koks? → patogesnis'], [['kartai', 'kartus', 'kartų'], 1, 'kiek kartų? → du kartus'], [['trys', 'tris', 'trijų'], 2, 'po kiek mėnesių? → po trijų']]
},
w1: {
  icon: '📋', ad: ['Studentai klausia: kaip jūs gyvenate?', 'Papasakokite apie savo dieną ir gaukite kino bilietą!', 'Anketa: mano-diena.lt'], title: 'ANKETA „MANO DIENA“',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kada keliatės ir kada einate miegoti?', 'Ką valgote pusryčiams?', 'Kiek valandų per dieną dirbate?', 'Kokius darbus darote namuose?', 'Kaip ilsitės vakare?'],
  model: ['Ivanas Petrovas.', 'Keliuosi septintą valandą, o miegoti einu vienuoliktą.', 'Pusryčiams valgau košę arba kiaušinienę.', 'Dirbu aštuonias valandas per dieną.', 'Plaunu indus, perku maistą ir tvarkau kambarius.', 'Vakare žiūriu filmą arba skaitau knygą.']
},
w2: {
  task: 'Šiandien jūs grįšite namo vėlai.', what: 'žinutę šeimai',
  bullets: ['kodėl vėluosite ir kada grįšite;', 'ką šeima gali valgyti vakarienei;', 'ką dar reikia padaryti namuose.'],
  model: 'Labas! Šiandien grįšiu tik dešimtą valandą, nes turime svarbų susitikimą. Sriuba yra šaldytuve, o duona – ant stalo. Prašau išplauti indus ir nupirkti pieno. Iki vakaro! Ivanas'
},
// Papildomos užduotys
l5: {
  about: 'rytą', q: 'Kada kas keliasi?',
  who: ['Laima', 'Valdas', 'Gintas', 'Matas', 'Paulina', 'Močiutė'],
  opts: ['5.30', '6.00', '7.00', '10.00', '7.30', '9.00', '8.00'], a: [1, 4, 0, 2, 6, 5],
  s: `M Laima, kodėl tu šiandien tokia pavargusi?
F Aš keliuosi labai anksti, šeštą valandą. Turiu visiems paruošti pusryčius.
M Šeštą? Aš tuo metu dar miegu! Mano žadintuvas skamba tik pusę aštuonių.
F Tau gerai, Valdai. O mano vyras Gintas keliasi dar anksčiau, pusę šešių. Jis dirba kepykloje.
M Kaip anksti! O jūsų vaikai?
F Sūnus Matas keliasi septintą. Mokykla netoli, todėl jis niekada nevėluoja.
M O dukra Paulina? Ji jau studentė, tiesa?
F Taip. Jos paskaitos prasideda dešimtą, bet ji keliasi aštuntą, nes ryte ilgai ruošiasi.
M Suprantu. Mano dukra tokia pati! O močiutė dar gyvena su jumis?
F Taip. Ji daug metų kėlėsi anksti, o dabar nori ilgiau pamiegoti. Todėl keliasi tik devintą.
M Ir teisingai daro! Aš irgi taip norėčiau.
F Ir aš! Gerai, kad rytoj šeštadienis.`
},
l6: {
  about: 'pokalbį su moterimi, kuri dirba naktimis',
  ex: ['Edita dirba naktimis.', 1],
  items: [
    ['Edita yra gydytoja.', 0],
    ['Po darbo Edita iš karto eina miegoti.', 0],
    ['Editos kaimynas groja pianinu.', 1],
    ['Edita dirba kiekvieną naktį.', 0],
    ['Naktį dirbti Editai patinka labiau negu dieną.', 1]
  ],
  s: `M Šiandien kalbamės su Edita. Ji dirba tada, kai kiti miega. Edita, koks jūsų darbas?
F Esu slaugytoja. Naktimis dirbu vaikų ligoninėje.
M Kada prasideda jūsų darbas?
F Aštuntą vakaro. Namo grįžtu apie devintą ryto.
M Ir iš karto einate miegoti?
F Ne, pirma papusryčiauju ir einu pasivaikščioti su šunimi. Miegu nuo vienuoliktos iki penktos.
M Ar nesunku miegoti dieną?
F Miegamajame tamsu, todėl miegu gerai. Tik mano kaimynas mėgsta groti pianinu!
M Ar dirbate kiekvieną naktį?
F Ne, dvi naktis dirbu, o paskui dvi dienas ilsiuosi. Tada galiu būti su šeima.
M Ar nenorite dirbti dieną?
F Bandžiau, bet man nepatiko. Naktį ligoninėje ramu, turiu daugiau laiko kiekvienam vaikui.`
},
r9: {
  l: [
    'Labas, Gintarai,\nšiandien grįšiu {0}, {1} po darbo einu į kirpyklą. Šaldytuve yra sriuba {2} mėsa. Paimk Luką {3} darželio penktą valandą. Nepamiršk nupirkti duonos!\nKristina',
    'Labas, Kristina,\nviską padariau. Sriubos jau nėra, {4} vakarienei iškepsiu žuvies. Lukas nori parodyti {5} savo piešinį. Paskambink, {6} baigsi.\nGintaras'
  ],
  cards: ['vėlai', 'nes', 'su', 'iš', 'todėl', 'tau', 'kai', 'į', 'tave'],
  why: ['kodėl vėlai? → nes einu į kirpyklą', 'sriuba su kuo? → su mėsa', 'paimk iš kur? → iš darželio', 'sriubos nėra → todėl iškepsiu žuvies', 'parodyti kam? → tau', 'paskambink kada? → kai baigsi']
},
r10: {
  ask: 'Ką sūnus sako mamai?', who: ['Mama', 'Sūnus'],
  q: [
    'Dominai, kelkis! Jau septynios!',
    'Kodėl? Kas atsitiko?',
    'Vis tiek kelkis, pusryčiai jau ant stalo.',
    'Ne, šiandien košė. Blynus kepsiu šeštadienį.',
    'Gerai, bet pasiimk ir obuolį. Kada šiandien grįši?',
    'Tada nueik ir į parduotuvę. Namie nėra pieno.',
    'Pinigai ant šaldytuvo. Geros dienos!'
  ],
  opts: [
    'Nupirksiu. Tik duok man pinigų.',
    'Tada valgysiu tik sumuštinį. Košės aš nenoriu.',
    'Matematikos mokytoja serga, todėl pirmos pamokos nebus.',
    'Ne, kambarį tvarkiau vakar.',
    'Dar penkias minutes, mama. Šiandien į mokyklą einu tik devintą.',
    'Gerai, jau einu. Ar iškepei blynų?',
    'Po pamokų turiu treniruotę, todėl būsiu namie apie šeštą.'
  ],
  a: [4, 2, 5, 1, 6, 0]
},
r11: {
  kind: 'msg',
  t: [
    ['Monika', 'Labas rytas! Šiandien grįšiu tik dešimtą vakaro, nes po darbo einu į teatrą. Vakar nupirkau daug maisto, valgykite viską, kas yra šaldytuve. Tik palikite man jogurtą! Augustai, šiandien tavo eilė plauti grindis.'],
    ['Augustas', 'Labas! Grindis jau išploviau šeštą ryto, kai jūs dar miegojote. Dabar važiuoju į stotį pasitikti tėvų. Vakare jie bus pas mus svečiuose. Greta, ar gali iškepti savo skanų obuolių pyragą?'],
    ['Greta', 'Gerai, iškepsiu! Dirbu namie, todėl turėsiu laiko. Tik nėra cukraus. Augustai, nupirk, kai važiuosi iš stoties. Ir dar: neveikia dušas! Meistras ateis trečią valandą, aš jį įleisiu.']
  ],
  ex: ['Šiandien eis į teatrą.', 0],
  items: [
    ['Šiandien atsikėlė labai anksti.', 1],
    ['Laukia meistro.', 2],
    ['Nenori, kad kiti suvalgytų jogurtą.', 0],
    ['Šiandien susitiks su tėvais.', 1],
    ['Vakar pirko maisto.', 0],
    ['Šiandien dirba namie.', 2]
  ]
},
r12: {
  l: [
    'Labas, Tomai,\nkaip sekasi naujame darbe? {0} kelintos valandos dirbi? Aš dabar studijuoju. Gyvenu prie pat universiteto, {1} keliuosi tik aštuntą: paskaitos prasideda devintą. Pietauju kartu {2} draugais. Vakare skaitau arba einu {3} baseiną.\nSkaistė',
    'Sveika, Skaiste,\ndarbas man patinka. Dirbu {4} aštuntos iki penktos. Vakare, iš karto {5} darbo, važiuoju į ispanų kalbos kursus. Ar gali atspėti, {6} pamokų turiu per savaitę? Net keturias!\nTomas'
  ],
  gaps: [['iki'], ['todėl', 'tad', 'taigi', 'tai'], ['su'], ['į'], ['nuo'], ['po', 'iš'], ['kiek']],
  why: ['gyvenu prie universiteto → todėl keliuosi tik aštuntą', 'kartu su kuo? → su draugais', 'einu kur? → į baseiną', 'nuo aštuntos iki penktos', 'kada? → po darbo', 'kiek pamokų? → keturias']
},
r13: {
  ex: { q: 'Sekmadieniais sporto salė dirba iki 16 val.', o: ['Sekmadienį vakare sporto salė nedirba.', 'Sekmadienį salė uždaryta visą dieną.', 'Salė dirba tik sekmadienį.'], a: 0 },
  items: [
    { q: 'Labas rytas! Pusryčiai jau ant stalo. Bėgu, mano autobusas po penkių minučių. Gerda', o: ['Gerda dar miega.', 'Gerda paruošė pusryčius.', 'Gerda laukia pusryčių.'], a: 1 },
    { q: 'Andriau, kodėl šiandien tavęs nėra biure? Jeigu sergi, paskambink vadovei. Paulius', o: ['Paulius serga.', 'Vadovė skambina Pauliui.', 'Andrius neatėjo į darbą.'], a: 2 },
    { q: 'Šiąnakt laikrodžius pasukame valanda atgal. Miegosime ilgiau!', o: ['Rytoj galėsime pamiegoti valanda ilgiau.', 'Rytoj reikės keltis anksčiau.', 'Laikrodis neveikia.'], a: 0 },
    { q: 'Rytoj ateis valytoja. Prašau nepalikti daiktų ant grindų.', o: ['Grindis reikia plauti patiems.', 'Daiktus nuo grindų reikia paimti.', 'Valytoja ateina kiekvieną dieną.'], a: 1 },
    { q: 'Linai, po darbo nueik į vaistinę. Receptas tavo striukės kišenėje. Vita', lead: 'Linas turi', o: ['nueiti pas gydytoją.', 'nupirkti vaistų.', 'nupirkti striukę.'], a: 1 },
    { q: 'Šiandien kompiuterių kursų nebus, mokytoja serga. Kita pamoka – ketvirtadienį.', o: ['Kursai jau baigėsi.', 'Pamoka bus šiandien vakare.', 'Į pamoką reikės ateiti ketvirtadienį.'], a: 2 }
  ]
},
r14: {
  text: `Labas, Eimantai,
klausi, kaip gyvenu, kai turime du mažus vaikus. Mano diena {0} penktą valandą ryto! Vienas vaikas verkia, o kitas dar {1}. Žmona juos maitina, o aš {2} kavą. Aštuntą sėdu prie kompiuterio. Dirbu namie, todėl dažnai naudoju ausines, kad {3} triukšmo.
Po pietų visi einame į {4}. Ten daug medžių, vaikai kvėpuoja grynu oru. Vakare aš maudau vaikus, o žmona {5}, nes ji labai pavargsta.
Į sporto salę jau neinu: visai {6} laiko. Bet aš labai laimingas!
Titas`,
  gaps: [
    [['prasideda', 'pasibaigia', 'vėluoja'], 0],
    [['dirba', 'miega', 'skaito'], 1, 'vienas verkia, kitas miega'],
    [['verdu', 'kepu', 'pjaustau'], 0, 'kavą verdu'],
    [['nematyčiau', 'nerašyčiau', 'negirdėčiau'], 2, 'su ausinėmis triukšmo negirdėčiau'],
    [['banką', 'parką', 'kiną'], 1, 'daug medžių, grynas oras → parką'],
    [['ilsisi', 'bėgioja', 'dirba'], 0, 'ji pavargsta → ilsisi'],
    [['nežinau', 'nemoku', 'neturiu'], 2, 'laiko neturiu']
  ]
},
w3: {
  pic: 'A09', task: 'Paveikslėlyje matote savo vaikus ir jų draugus. Parašykite žinutę savo mamai',
  bullets: ['kur yra vaikai', 'ką jie veikia', 'koks yra oras', 'kada jie grįš'],
  model: 'Sveika, mama! Vaikai šiandien miške su draugais. Berniukai žaidžia futbolą, mergaitė žvejoja, kiti renka grybus. Oras gražus, lietaus nėra. Vakare jie keps dešreles ant laužo. Grįš apie aštuntą. Nesijaudink!'
},
s1: ['Papasakokite, ką paprastai darote ryte, dieną ir vakare.', 'Kelintą valandą einate miegoti?', 'Kur paprastai pietaujate darbo dieną?', 'Kokius darbus darote savaitgalį?', 'Ką darėte vakar vakare?'],
s2: { pics: ['P06', 'P09'], topic: 'savaitės dienas ir poilsį', q: ['Kada ir kur jūs pietaujate?', 'Kaip jūs ilsitės po darbo?', 'Kuri savaitės diena jums patinka labiausiai? Kodėl?'], ask: ['Kelintą valandą jūs keliatės?', 'Ką jūs veikiate vakare?'] },
s3: {
  icon: '🥞', about: 'pusryčius kavinėje',
  ad: ['Sekmadienio pusryčiai visai šeimai!', 'Kavinė „Gaidelis“, Ryto g. 2, Marijampolė.', 'Kiekvieną sekmadienį nuo 9 iki 13 val.', 'Blynai, kiaušinienė, košė, vaisiai – valgykite, kiek norite!', 'Kaina – 11 Eur, vaikams iki 10 metų – 5 Eur.', 'Vaikams – žaidimų kambarys.'],
  q: ['Kurią savaitės dieną vyksta šie pusryčiai?', 'Kur yra kavinė?', 'Nuo kelintos iki kelintos valandos galima pusryčiauti?', 'Kiek mokės du suaugę žmonės ir penkerių metų vaikas?', 'Ką kavinėje gali veikti vaikai?'],
  a: ['Pusryčiai vyksta kiekvieną sekmadienį.', 'Kavinė yra Marijampolėje, Ryto gatvėje, antrame name.', 'Pusryčiauti galima nuo devintos iki pirmos valandos.', 'Jie mokės dvidešimt septynis eurus.', 'Vaikai gali žaisti žaidimų kambaryje.']
},
lex: [['skalbykla', 'прачечная'], ['žadintuvas', 'будильник'], ['stiklas', 'стекло'], ['nusiprausti', 'умыться'], ['muilas', 'мыло'], ['kempinė', 'губка'], ['vamzdis', 'труба'], ['dulkių siurblys', 'пылесос'], ['lygintuvas', 'утюг'], ['kišenė', 'карман'], ['atskirai', 'отдельно'], ['skubėti', 'спешить']]
});
