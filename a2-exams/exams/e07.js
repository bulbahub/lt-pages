EXAMS.push({
n: 7, icon: '🛍️', title: 'Pirkiniai ir drabužiai',
l1: {
  places: ['knygyne', 'drabužių valykloje', 'batų parduotuvėje', 'laikrodžių taisykloje', 'žaislų parduotuvėje', 'maisto prekių parduotuvėje', 'siuvykloje'],
  ex: { a: 2, s: `M Ar turite šių juodų keturiasdešimt trečio dydžio?
F Deja, tik keturiasdešimt antro.
M Pasimatuosiu. Hm, per maži, skauda pirštus.
F Gal norite rudų? Jie platesni, patogu vaikščioti.` },
  items: [
    { a: 4, s: `F Ieškau dovanos sūnėnui. Jam ketveri metai.
M Gal šis traukinys? Arba spalvotas kamuolys?
F Ar traukinys važiuoja pats?
M Taip, jam reikia dviejų baterijų.` },
    { a: 0, s: `M Ar turite naują detektyvinį romaną apie Vilnių?
F Taip, jis ten, prie lango, antroje lentynoje.
M O ką nors vaikams, su paveikslėliais?
F Pasakos – trečioje lentynoje.` },
    { a: 1, s: `F Laba diena. Ant šio švarko – kavos dėmė.
M Gerai, išvalysime. Kada jums jo reikia?
F Penktadienį, einu į vestuves.
M Bus švarus ketvirtadienį po pietų. Štai jūsų kvitas.` },
    { a: 6, s: `F Šios kelnės man per ilgos. Ar galite patrumpinti?
M Atsistokite čia, pamatuosiu. Ar tiek užteks?
F Taip, puiku. Ir dar reikia pakeisti sagas.
M Gerai, viską padarysiu iki trečiadienio.` },
    { a: 3, s: `M Jis sustojo vakar vakare, lygiai dešimtą.
F Pažiūrėsiu. Gal reikia naujos baterijos.
M Jis labai senas, dar mano senelio.
F Nieko baisaus, po valandos vėl rodys laiką.` }
  ]
},
l2: {
  ex: { q: 'Kokius drabužius moteris pasirinko?', o: ['@👗', '@👖', '@🩳'], a: 0, s: `M Ar eisi į vakarėlį su džinsais?
F Ne, su džinsais einu tik į darbą. Nusipirkau naują suknelę.
M Raudoną?
F Ne, žalią. Labai gražią!` },
  items: [
    { q: 'Ką vyras nori grąžinti?', o: ['@👟', '@🧢', '@👕'], a: 2, s: `M Laba diena. Noriu grąžinti šiuos marškinėlius.
F Kodėl? Ar jie per maži?
M Taip. Kepurė gera, batai geri, o marškinėliai per maži.
F Ar turite kvitą?` },
    { q: 'Kiek šiandien kainuoja striukė?', o: ['60 €', '80 €', '120 €'], a: 0, s: `F Vakar ši striukė kainavo šimtą dvidešimt eurų.
M Brangu!
F Bet šiandien nuolaida: ji kainuoja tik šešiasdešimt.
M Puiku! O batai – aštuoniasdešimt?
F Taip, batams nuolaidos nėra.` },
    { q: 'Ką jie dovanos močiutei?', o: ['@🧤', '@🫖', '@🌂'], a: 1, s: `F Ką dovanosime močiutei? Gal skėtį?
M Skėtį jai dovanojo Paulius.
F Gal pirštines? Jos šiltos ir gražios.
M Pirštinių ji turi daug. Geriau naują arbatinuką, ji mėgsta arbatą.
F Sutinku!` },
    { q: 'Kelintame aukšte yra drabužiai vyrams?', o: ['1', '2', '3'], a: 2, s: `M Atsiprašau, ar drabužiai vyrams yra pirmame aukšte?
F Ne, pirmame – kvepalai. Antrame – drabužiai moterims ir vaikams.
M Tai man į trečią?
F Taip, liftas dešinėje.` },
    { q: 'Ko moteris nenupirko?', o: ['@🍌', '@🥚', '@🧀'], a: 0, s: `M Ar viską nupirkai?
F Beveik. Kiaušiniai čia, sūris čia.
M O bananai?
F Bananų nepirkau, jie dar visai žali.` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį apie prekę iš internetinės parduotuvės',
  s: `F Internetinė parduotuvė „Viskas namams“, klausau.
M Laba diena! Prieš savaitę užsisakiau lempą, bet gavau ne tą prekę.
F Labai atsiprašome. Koks jūsų užsakymo numeris?
M Keturi šimtai septyniolika.
F Matau. Jūs užsisakėte baltą lempą. O ką gavote?
M Gavau žalią! Ir ji labai didelė.
F Supratau. Galime atsiųsti jums baltą lempą arba grąžinti pinigus.
M Noriu baltos lempos. Kada ją gausiu?
F Po trijų dienų. Kurjeris atveš naują lempą ir pasiims žalią.
M Ar už tai reikės mokėti?
F Ne, tai mūsų klaida. Jums nieko nekainuos. Dar dovanosime jums dešimties eurų kuponą.
M Ačiū, labai malonu! Ar kurjeris gali atvažiuoti vakare? Dieną dirbu.
F Gali, nuo šeštos iki devintos. Ar jūsų adresas – Liepų gatvė trylika?
M Ne, dabar gyvenu Beržų gatvėje, septintame name.
F Gerai, užsirašiau. Viso gero!`,
  ex: { q: 'Vyras užsisakė lempą prieš', o: ['3 dienas.', 'savaitę.', 'mėnesį.'], a: 1 },
  items: [
    { q: 'Vyras gavo lempą, kuri yra', o: ['balta.', 'juoda.', 'žalia.'], a: 2 },
    { q: 'Vyras nori', o: ['gauti baltą lempą.', 'gauti pinigus.', 'pirkti kitą prekę.'], a: 0 },
    { q: 'Naują lempą kurjeris atveš', o: ['rytoj.', 'po 3 dienų.', 'po savaitės.'], a: 1 },
    { q: 'Parduotuvė dovanos vyrui', o: ['kuponą.', 'puodelį.', 'žalią lempą.'], a: 0 },
    { q: 'Kurjeris turi atvažiuoti', o: ['ryte.', 'dieną.', 'vakare.'], a: 2 }
  ]
},
l4: {
  about: 'naują prekybos centrą', title: 'Naujas prekybos centras „Saulutė“',
  s: `F Dėmesio, pirkėjai! Rugpjūčio pirmą dieną Alytuje atidarome naują prekybos centrą „Saulutė“. Čia rasite šešiasdešimt parduotuvių, kino teatrą ir ledo areną. Pirmą dieną visoms prekėms bus dvidešimties procentų nuolaida. Pirmieji pirkėjai gaus dovanų – gražų krepšį. Dvyliktą valandą vaikus linksmins klounas. Automobilį galite palikti nemokamai tris valandas. Prekybos centras dirbs kasdien nuo devintos ryto iki dešimtos vakaro. Laukiame jūsų!`,
  ex: ['Naujas prekybos centras bus', 'Alytuje', '.'],
  items: [
    ['Centre bus', ['60', 'šešiasdešimt'], 'parduotuvių, kino teatras ir ledo arena.'],
    ['Pirmą dieną nuolaida bus', ['20', 'dvidešimt', 'dvidešimties'], 'procentų.'],
    ['Pirmieji pirkėjai gaus gražų', ['krepšį'], '.'],
    ['Vaikus linksmins', ['klounas'], '.'],
    ['Automobilį nemokamai galima palikti', ['3', 'tris'], 'valandas.']
  ]
},
r1: {
  ex: { q: 'Kokio dydžio batų jums reikia?', o: ['Juodų.', 'Keturiasdešimto.', 'Dviejų.'], a: 1 },
  items: [
    { q: 'Ar galiu pasimatuoti?', o: ['Žinoma, kabina ten.', 'Taip, šimtas eurų.', 'Ne, tai ne mano.'], a: 0 },
    { q: 'Kokios spalvos norėtumėte?', o: ['Vilnonės.', 'Didelės.', 'Mėlynos.'], a: 2 },
    { q: 'Kaip mokėsite?', o: ['Dvidešimt eurų.', 'Kortele.', 'Rytoj.'], a: 1 },
    { q: 'Ar šis megztinis šiltas?', o: ['Taip, jis iš vilnos.', 'Taip, jis pigus.', 'Ne, jis mėlynas.'], a: 0 },
    { q: 'Ar suknelė jums tinka?', o: ['Prie kasos.', 'Dėkui, iki.', 'Ne, truputį per didelė.'], a: 2 },
    { q: 'Gal reikia maišelio?', o: ['Du kilogramai.', 'Ne, turiu savo.', 'Dešimt centų.'], a: 1 }
  ]
},
r2: {
  words: ['Pirštinės', 'Diržas', 'Piniginė', 'Kasa', 'Lietpaltis', 'Nuolaida', 'Batai'],
  desc: ['Čia mokame už prekes.', 'Juo apsirengiame, kai lyja.', 'Jos šildo rankas.', 'Kai ji yra, prekė kainuoja mažiau.', 'Juos aunamės ant kojų.', 'Jame matome save.', 'Jis laiko kelnes.', 'Joje laikome pinigus ir korteles.'],
  a: [2, 6, 7, 0, 1, 3, 4]
},
r3: {
  A: { icon: '👠', title: 'DRABUŽIŲ PARDUOTUVĖ „STILIUS“', rows: [['Prekės', 'nauji drabužiai ir batai'], ['Kaina', 'nuo 25 Eur'], ['Kam', 'moterims ir vyrams'], ['Vieta', 'prekybos centras'], ['Darbo laikas', 'I–VII 10–21 val.'], ['Kaip mokėti', 'kortele arba grynaisiais'], ['Grąžinti prekę', 'galima per 30 dienų']] },
  B: { icon: '♻️', title: 'PARDUOTUVĖ „ANTRAS KARTAS“', rows: [['Prekės', 'dėvėti drabužiai ir knygos'], ['Kaina', 'nuo 2 Eur'], ['Kam', 'moterims, vyrams ir vaikams'], ['Vieta', 'senamiestis'], ['Darbo laikas', 'I–VI 11–18 val.'], ['Kaip mokėti', 'tik grynaisiais'], ['Grąžinti prekę', 'negalima']] },
  cols: ['„Stilius“', '„Antras kartas“'],
  ex: ['Kur drabužiai yra pigesni?', 1],
  items: [['Kur galima nusipirkti batų?', 0], ['Kur galima mokėti banko kortele?', 0], ['Kur galima nusipirkti drabužių vaikui?', 1], ['Kur galima rasti knygų?', 1], ['Kur galima apsipirkti sekmadienį?', 0], ['Kur geriau gerai pagalvoti, nes prekės grąžinti negalima?', 1]]
},
r4: {
  signs: ['Įėjimas iš kitos pusės', 'Matavimosi kabinos', '1 + 1 nemokamai', 'Kasa nedirba', 'Skalbti tik rankomis', 'Grąžinti galima per 14 dienų'],
  desc: ['Nedėkite į skalbimo mašiną.', 'Mokėti reikia kitur.', 'Perkate vieną, gaunate du.', 'Šios durys neatsidaro.', 'Šiandien parduotuvė uždaryta.', 'Čia žiūrime, ar drabužis tinka.', 'Jeigu prekė nepatiko, turite dvi savaites.'],
  a: [3, 5, 2, 1, 0, 6]
},
r5: {
  from: 'draugės Simonos',
  text: `Labas, Lina,
vakar aš {0} į didelį prekybos centrą.

Parduotuvėse buvo labai daug žmonių. Visi {1} ir ieškojo savo dydžio. Aš {2} žieminį paltą ir šiltas pirštines. Mano sesuo Rasa {3} tik brangius drabužius, todėl ji nieko nerado. Paskui mes {4} kavinėje ir gėrėme karštą šokoladą.

Kitą penktadienį mes visi {5} į vestuves. Mano vyras dar {6} naujo kostiumo. Ar tu {7} jam patarti, kur nusipirkti?

Bučiuoju!
Simona`,
  gaps: [[['ėjau', 'ėjai', 'ėjo'], 0, 'aš → ėjau'], [['skubėjau', 'skubėjome', 'skubėjo'], 2, 'visi (jie) → skubėjo'], [['nusipirko', 'nusipirkau', 'nusipirkai'], 1, 'aš → nusipirkau'], [['mėgsta', 'mėgstu', 'mėgsti'], 0, 'sesuo (ji) → mėgsta'], [['sėdėjau', 'sėdėjome', 'sėdėjote'], 1, 'mes → sėdėjome'], [['eisiu', 'eisi', 'eisime'], 2, 'mes → eisime'], [['ieškau', 'ieško', 'ieškai'], 1, 'vyras (jis) → ieško'], [['galėsi', 'galėsiu', 'galės'], 0, 'tu → galėsi']]
},
r6: {
  s: [['Kajus', 'Ema, kokie gražūs batai! Kur pirkai?'], ['Ema', 'Internetu. Parduotuvėje jie kainavo devyniasdešimt eurų, o internetu – šešiasdešimt.'], ['Kajus', 'O aš internetu batų neperku. Kartą nusipirkau, bet jie buvo per maži.'], ['Ema', 'Bet juk galima grąžinti!'], ['Kajus', 'Žinau, bet nemėgstu eiti į paštą. Man geriau parduotuvėje: pasimatuoju ir iš karto nešu namo.'], ['Ema', 'O man parduotuvėse nepatinka: daug žmonių, garsi muzika. Aš internetu perku net maistą.'], ['Kajus', 'Tikrai? Ir pomidorus?'], ['Ema', 'Ne, daržoves ir vaisius perku turguje. Ten jie skanesni.'], ['Kajus', 'Sutinku! Šeštadienį važiuoju į turgų. Ar nori važiuoti kartu?'], ['Ema', 'Mielai, tik ne anksti. Šeštadieniais ilgai miegu.']],
  ex: ['Ema pirko batus parduotuvėje.', false],
  items: [['Ema už batus mokėjo mažiau negu parduotuvėje.', true], ['Kajus niekada nepirko batų internetu.', false], ['Kajus mėgsta eiti į paštą.', false], ['Vaisius Ema perka turguje.', true], ['Šeštadieniais Ema anksti keliasi.', false]]
},
r7: {
  about: 'pirkimą', title: 'Kaip pirkti mažiau?',
  p: ['Ar jūsų spintoje yra drabužių, su kuriais niekur neinate? Daug žmonių turi per daug daiktų. Mes dažnai perkame ne todėl, kad mums reikia, o todėl, kad matome didelę nuolaidą.', 'Kaip pirkti mažiau? Namuose parašykite sąrašą. Parduotuvėje pirkite tik tai, kas yra sąraše. Ir neikite pirkti maisto, kai norite valgyti, nes tada nusipirksite per daug.', 'Jeigu jums labai patinka brangi prekė, nepirkite jos iš karto. Palaukite savaitę. Jeigu po savaitės vis dar jos norite, grįžkite ir nusipirkite.', 'Gerus daiktus, kurių jums nereikia, galima parduoti internetu arba atiduoti draugams. O jeigu drabužis suplyšo, neišmeskite jo: siuvėja gali jį pataisyti.', 'Kai perkate mažiau, turite daugiau pinigų ir daugiau vietos namuose. Tai gerai ir gamtai.'],
  ex: { q: 'Žmonės dažnai perka, nes mato', o: ['gražų pardavėją.', 'didelę nuolaidą.', 'kitus žmones.'], a: 1 },
  items: [
    { q: 'Parduotuvėje pirkite tai, kas', o: ['yra sąraše.', 'kainuoja mažai.', 'patinka draugams.'], a: 0 },
    { q: 'Maisto neikite pirkti, kai', o: ['lyja lietus.', 'esate su vaikais.', 'norite valgyti.'], a: 2 },
    { q: 'Jeigu norite brangios prekės, reikia', o: ['palaukti savaitę.', 'paprašyti nuolaidos.', 'paskambinti draugui.'], a: 0 },
    { q: 'Suplyšusį drabužį geriausia', o: ['išmesti.', 'nunešti siuvėjai.', 'parduoti internetu.'], a: 1 },
    { q: 'Kai perkame mažiau,', o: ['turime daugiau draugų.', 'daugiau dirbame.', 'namuose yra daugiau vietos.'], a: 2 }
  ]
},
r8: {
  title: 'Kaip atsirado džinsai?',
  text: `Šiandien džinsus turi beveik {0} žmogus. Bet seniau tai buvo tik darbo drabužis. 1873 metais Amerikoje prekybininkas Levis Strausas ir siuvėjas Džeikobas Deivisas pradėjo siūti {1} kelnes.

Kelnes pirko darbininkai, {2} reikėjo patogių drabužių. Jos turėjo kelias {3}, todėl {4} buvo lengva nešiotis įrankius. Vėliau džinsus pradėjo nešioti ir moterys, ir vaikai. Jaunimas matė džinsus kine ir norėjo tokių pačių.

Po {5} metų džinsus jau nešiojo visas pasaulis. Dabar jie būna mėlyni, juodi, balti ir net {6}. Kai kurie žmonės su džinsais eina ir į darbą, ir į teatrą.`,
  gaps: [[['kiekvienas', 'kiekvieną', 'kiekvieno'], 0, 'turi kas? → kiekvienas žmogus'], [['tvirtos', 'tvirtas', 'tvirtų'], 1, 'siūti kokias kelnes? → tvirtas'], [['kurie', 'kuriuos', 'kuriems'], 2, 'reikėjo kam? darbininkams → kuriems'], [['kišenės', 'kišenes', 'kišenių'], 1, 'turėjo ką? → kelias kišenes'], [['vyrams', 'vyrai', 'vyrus'], 0, 'lengva kam? → vyrams'], [['šimtas', 'šimtą', 'šimto'], 2, 'po ko? → po šimto metų'], [['raudoni', 'raudonus', 'raudonų'], 0, 'džinsai būna kokie? → raudoni']]
},
w1: {
  icon: '💳', ad: ['Gaukite parduotuvės „Mada“ kortelę!', 'Su kortele – 10 % nuolaida visoms prekėms.', 'Pirkėjo anketa: mada-kortele.lt'], title: 'PIRKĖJO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kada jūsų gimimo diena?', 'Kokie drabužiai jums patinka?', 'Koks jūsų drabužių dydis?', 'Kaip dažnai perkate drabužius?', 'Kur dažniau perkate: parduotuvėje ar internetu? Kodėl?'],
  model: ['Ivanas Petrovas.', 'Mano gimimo diena – gegužės 15 diena.', 'Man patinka džinsai, marškinėliai ir megztiniai.', 'Mano dydis – L.', 'Drabužius perku du arba tris kartus per metus.', 'Dažniau perku parduotuvėje, nes galiu pasimatuoti.']
},
w2: {
  task: 'Jūs norite nupirkti dviratį vaikui.', what: 'skelbimą',
  bullets: ['kokio dviračio ieškote;', 'kiek galite mokėti;', 'kaip galima jums pranešti.'],
  model: 'Ieškau dviračio aštuonerių metų mergaitei. Dviratis gali būti senas, bet geras. Norėčiau raudonos arba geltonos spalvos. Galiu mokėti iki 100 eurų. Rašykite arba skambinkite telefonu +37061234567. Ivanas'
},
// Papildomos užduotys
l5: {
  about: 'šeimos pirkinius', q: 'Ką kas gavo?',
  who: ['Mama', 'Tėtis', 'Jonukas', 'Kotryna', 'Močiutė', 'Senelis'],
  opts: ['kuprinė', 'skėtis', 'batai', 'kepurė', 'suknelė', 'marškiniai', 'paltas'], a: [4, 2, 0, 6, 1, 3],
  s: `M Na, mama, parodyk, ką šiandien nusipirkai!
F Žiūrėk, tėti, kokia graži suknelė! Ir visai nebrangi. O ką nusipirkai tu?
M Aš norėjau marškinių, bet neradau savo dydžio. Todėl nusipirkau batus. Jie labai patogūs.
F Geri batai! O ką nupirkai Jonukui? Jam reikia kepurės.
M Kepurę jis jau turi. Aš jam nupirkau kuprinę, nes sena suplyšo.
F Teisingai, rugsėjį jis eis į mokyklą. O kur Kotryna?
M Ji savo kambaryje, stovi prie veidrodžio. Ji pati išsirinko paltą. Jis brangus, bet labai šiltas.
F Gerai, žiema bus šalta. Aš dar nupirkau dovaną močiutei: raudoną skėtį.
M Puiku! Savo seną skėtį ji paliko autobuse. O seneliui?
F Jis prašė nieko nepirkti. Bet parduotuvėje pamačiau gražią kepurę su nuolaida ir ją nupirkau.
M Seneliui tikrai patiks!
F Žinoma. O marškinių tu taip ir nenusipirkai?
M Ne. Gal kitą savaitę nueisiu į kitą parduotuvę.`
},
l6: {
  about: 'skelbimus parduotuvėje',
  ex: ['Parduotuvė švenčia gimtadienį.', 1],
  items: [
    ['Batai šiandien kainuoja pigiau.', 0],
    ['Už tortą mokėti nereikia.', 1],
    ['Vaikai žaidimų kambaryje turi būti su tėvais.', 0],
    ['Šiandien galima laimėti dviratį.', 1],
    ['Šiandien parduotuvė užsidarys anksčiau.', 0]
  ],
  s: `M Mieli pirkėjai! Šiandien mūsų parduotuvei – dešimt metų. Švęskime kartu!
F Tik šiandien visi vaikiški drabužiai kainuoja trisdešimt procentų pigiau. Batams nuolaidos nėra.
M Antrame aukšte, prie kavinės, dvyliktą valandą visus vaišinsime tortu. Ateikite!
F Vaikus kviečiame į žaidimų kambarį. Jie gali ten žaisti, kol jūs perkate. Vaikus prižiūri dvi auklės.
M Penktą valandą vakaro prie durų bus loterija. Didžiausias prizas – dviratis! Neišmeskite čekio, be jo dalyvauti negalėsite.
F Šiandien mūsų parduotuvė dirba ilgiau, iki vienuoliktos valandos vakaro.
M Gerų pirkinių!`
},
r9: {
  l: [
    'Labas, Ramune,\nvakar nusipirkau {0} suknelę, {1} ji man per didelė. Gal tu jos nori? Ji žalia, {2} kišenėmis. Suknelė kainavo {3} dvidešimt eurų.\nVilma',
    'Sveika, Vilma,\ntaip, labai noriu! Žalia spalva {4} tikrai tinka. Ar gali atnešti suknelę {5} darbą? Pinigus atiduosiu, {6} susitiksime.\nRamunė'
  ],
  cards: ['gražią', 'bet', 'su', 'apie', 'man', 'į', 'kai', 'prie', 'mane'],
  why: ['suknelė graži, bet per didelė', 'suknelė su kuo? → su kišenėmis', 'kainavo apie dvidešimt eurų', 'tinka kam? → man', 'atnešti kur? → į darbą', 'atiduosiu kada? → kai susitiksime']
},
r10: {
  ask: 'Ką pardavėja sako pirkėjui?', who: ['Pirkėjas', 'Pardavėja'],
  q: [
    'Laba diena. Ieškau dovanos žmonai.',
    'Rankinių ji turi daug. Geriau šaliką.',
    'Dažniausiai ji nešioja mėlynus drabužius.',
    'Tikrai gražus! Ar jis vilnonis?',
    'Gerai, pasakysiu žmonai. Kiek jis kainuoja?',
    'Puiku, perku! O jeigu žmonai nepatiks?',
    'Ačiū, čekio tikrai neišmesiu.'
  ],
  opts: [
    'Taip, šimtas procentų vilnos. Skalbti jį reikia šaltame vandenyje.',
    'Kokią spalvą ji mėgsta?',
    'Keturiasdešimt eurų, bet šiandien turime nuolaidą – mokėsite trisdešimt du.',
    'Laba diena. Gal norėtumėte šaliko arba rankinės?',
    'Tokio dydžio batų, deja, jau neturime.',
    'Tada siūlau šį: jis šviesiai mėlynas ir labai minkštas.',
    'Galėsite jį pakeisti per dvi savaites. Tik turėkite čekį.'
  ],
  a: [3, 1, 5, 0, 2, 6]
},
r11: {
  kind: 'ad',
  t: [
    ['KNYGYNAS „LAPAS“', 'Pas mus rasite naujų ir senų knygų, žemėlapių ir žaidimų. Šeštadieniais 11 val. aktorė skaito vaikams pasakas. Knygyne galima išgerti kavos. Jeigu knygos neturime, ją užsakysime ir parašysime jums žinutę. Sekmadieniais nedirbame.'],
    ['BALDŲ PARDUOTUVĖ „KĖDĖ“', 'Stalai, spintos ir lovos iš lietuviško medžio. Baldus atvešime jums į namus. Perkate didelį virtuvės stalą? Keturias kėdes padovanosime! Parduotuvė yra už miesto, prie kelio į Kauną.'],
    ['ELEKTRONIKOS PARDUOTUVĖ „LAIDAS“', 'Telefonai, kompiuteriai ir televizoriai. Sugedusį kompiuterį pataisysime per tris dienas. Už naują telefoną galite mokėti dalimis, po truputį kiekvieną mėnesį. Dirbame kasdien nuo 10 iki 22 val.']
  ],
  ex: ['Čia galima išgerti kavos.', 0],
  items: [
    ['Čia ne tik parduoda, bet ir taiso.', 2],
    ['Čia galima gauti dovanų.', 1],
    ['Čia nedirba vieną dieną per savaitę.', 0],
    ['Čia nereikia mokėti visų pinigų iš karto.', 2],
    ['Šeštadienį čia laukia vaikų.', 0],
    ['Prekes atveža pirkėjui į namus.', 1]
  ]
},
r12: {
  l: [
    'Sveika, Lina,\nvakar {0} mama buvome prekybos centre. Batai, {1} nusipirkau, labai gražūs. Tik namie pamačiau, {2} vienas batas didesnis už kitą! Vienas – trisdešimt aštunto dydžio, kitas – trisdešimt devinto. {3} man dabar daryti?\nSonata',
    'Labas, Sonata,\nnesijaudink! Ar turi čekį? {4} čekio batų nepakeis. Nueik {5} parduotuvę šiandien, nes rytoj ji nedirba. Aš gerai pažįstu pardavėją Ritą. Tuoj paskambinsiu {6} ir viską paaiškinsiu.\nLina'
  ],
  gaps: [['su'], ['kuriuos'], ['kad', 'jog'], ['ką', 'kaip'], ['be'], ['į'], ['jai', 'ritai']],
  why: ['batai, kuriuos nusipirkau', 'pamačiau, kad batas didesnis', 'ką daryti?', 'be čekio nepakeis', 'nueik kur? → į parduotuvę', 'paskambinsiu kam? Ritai → jai']
},
r13: {
  ex: { q: 'Tik šiandien: perkate dvi prekes – trečia nemokamai!', o: ['Šiandien viskas nemokama.', 'Už tris prekes mokėsite kaip už dvi.', 'Galima pirkti tik dvi prekes.'], a: 1 },
  items: [
    { q: 'Prekes galima grąžinti per 14 dienų. Reikia turėti čekį.', o: ['Be čekio prekės grąžinti negalima.', 'Prekę galima grąžinti ir po mėnesio.', 'Čekį galima išmesti.'], a: 0 },
    { q: 'Ši kasa nedirba. Prašome eiti į kitą kasą.', o: ['Parduotuvė uždaryta.', 'Mokėti reikia kitoje kasoje.', 'Šiandien galima mokėti tik kortele.'], a: 1 },
    { q: 'Labas, Saule! Parduotuvėje yra tavo dydžio batų, bet tik rudų. Ar pirkti? Vaiva', o: ['Vaiva jau nupirko batus.', 'Saulei labai patinka rudi batai.', 'Vaiva laukia Saulės atsakymo.'], a: 2 },
    { q: 'Nuo kovo 1 d. mūsų parduotuvės adresas naujas: Liepų g. 12.', o: ['Parduotuvė bus kitoje vietoje.', 'Kovo mėnesį parduotuvė nedirbs.', 'Parduotuvėje dirba dvylika žmonių.'], a: 0 },
    { q: 'Jūsų siuntinys jau pašte. Pasiimkite jį per tris dienas.', o: ['Siuntinį atneš į namus.', 'Siuntinys atvyks po trijų dienų.', 'Siuntinio reikia nueiti į paštą.'], a: 2 },
    { q: 'Matuotis galima ne daugiau kaip penkis drabužius iš karto.', o: ['Reikia nusipirkti penkis drabužius.', 'Dešimt suknelių iš karto matuotis negalima.', 'Drabužių matuotis negalima.'], a: 1 }
  ]
},
r14: {
  text: `Laba diena,
prieš savaitę jūsų internetinėje parduotuvėje {0} mėlyną megztinį. Šiandien jį pagaliau {1}, bet turiu problemą. Megztinis yra ne mėlynas, o juodas, ir jo {2} man per mažas. Be to, nukrito viena {3}. Toks megztinis man {4}.
Norėčiau gauti kitą megztinį. Jeigu mėlynų jau nėra, prašau grąžinti man {5}. Siunčiu jums nuotrauką.
Laukiu jūsų {6}. Mano telefono numerį rasite užsakyme.
Ivanas Petrovas`,
  gaps: [
    [['užsisakiau', 'pardaviau', 'pamečiau'], 0],
    [['išsiunčiau', 'gavau', 'padovanojau'], 1, 'pirkau, o šiandien gavau'],
    [['dydis', 'vardas', 'aukštas'], 0, 'per mažas → dydis'],
    [['kojinė', 'spalva', 'saga'], 2, 'nuo megztinio gali nukristi saga'],
    [['netinka', 'nekainuoja', 'nepadeda'], 0, 'per mažas → netinka'],
    [['batus', 'draugus', 'pinigus'], 2, 'kito megztinio nėra → grąžinti pinigus'],
    [['klausimo', 'atsakymo', 'gimtadienio'], 1, 'rašau laišką ir laukiu atsakymo']
  ]
},
w3: {
  pic: 'P34', task: 'Paveikslėlyje matote savo naujus kaimynus. Parašykite draugei žinutę apie juos',
  bullets: ['kiek jų yra', 'kur jie dabar yra', 'ką jie veikia', 'ar jie jums patinka'],
  model: 'Sveika, Asta! Turiu naujų kaimynų. Tai du vaikinai ir dvi merginos. Dabar jie namie. Vieni žiūri filmą, o kiti balkone geria arbatą. Jie labai malonūs ir tylūs. Man jie patinka!'
},
s1: ['Kur dažniausiai perkate maistą?', 'Kokie drabužiai jums patinka?', 'Kokiais drabužiais šiandien apsirengėte?', 'Ar mėgstate vaikščioti po parduotuves? Kodėl?', 'Ką paskutinį kartą pirkote internetu?'],
s2: { pics: ['P29', 'A17'], topic: 'pirkinius', q: ['Kaip dažnai einate į parduotuvę?', 'Kas jūsų šeimoje perka maistą?', 'Ar jums patinka dideli prekybos centrai? Kodėl?'], ask: ['Kur jūs perkate drabužius?', 'Ar jums patinka pirkti internetu?'] },
s3: {
  icon: '🏺', about: 'senų daiktų turgų',
  ad: ['Senų daiktų turgus Klaipėdoje!', 'Kiekvieną šeštadienį nuo gegužės iki rugsėjo.', 'Vieta – Teatro aikštė. Laikas – 8–14 val.', 'Knygos, indai, drabužiai, baldai, monetos.', 'Pirkėjams – nemokamai, pardavėjams vieta kainuoja 10 Eur.', 'Norite parduoti? Rašykite: turgus@klaipedosaikste.lt'],
  q: ['Kur vyksta senų daiktų turgus?', 'Kada jis vyksta?', 'Ką ten galima nusipirkti?', 'Kiek kainuoja vieta pardavėjui?', 'Ką reikia daryti, jeigu norite parduoti savo daiktus?'],
  a: ['Turgus vyksta Klaipėdoje, Teatro aikštėje.', 'Jis vyksta kiekvieną šeštadienį nuo gegužės iki rugsėjo, nuo aštuntos iki antros valandos.', 'Ten galima nusipirkti knygų, indų, drabužių, baldų ir monetų.', 'Vieta pardavėjui kainuoja dešimt eurų.', 'Reikia parašyti el. laišką.']
},
lex: [['valykla', 'химчистка'], ['siuvykla', 'ателье'], ['taisykla', 'мастерская'], ['dėmė', 'пятно'], ['švarkas', 'пиджак'], ['patrumpinti', 'укоротить'], ['saga', 'пуговица'], ['kvepalai', 'духи'], ['užsakymas', 'заказ'], ['grąžinti', 'вернуть'], ['sąrašas', 'список'], ['suplyšti (suplyšo)', 'порваться']]
});
