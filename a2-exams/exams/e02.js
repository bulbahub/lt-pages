EXAMS.push({
n: 2, icon: '🍲', title: 'Maistas ir kavinės',
l1: {
  places: ['turguje', 'kepykloje', 'restorane', 'viešbutyje', 'sode', 'lėktuve', 'biure'],
  ex: { a: 2, s: `M Laba diena. Ar jau išsirinkote?
F Taip. Man, prašom, grybų sriubos ir lašišos.
M Ką gersite?
F Stiklinę baltojo vyno. O desertą užsisakysiu vėliau.` },
  items: [
    { a: 4, s: `F Kiek daug vyšnių šiemet! Paduok man kibirą.
M Prašau. Atsargiai ant kopėčių!
F Nebijok. Nuo šio medžio bus bent dešimt kilogramų.
M Puiku, močiutė virs uogienę.` },
    { a: 5, s: `F Norėsite vištienos ar makaronų?
M Makaronų, prašom. Ir pomidorų sulčių.
F Prašom. Atsargiai, karšta.
M Ačiū. Gal žinote, kada nusileisime Vilniuje?
F Po valandos.` },
    { a: 1, s: `M Labas rytas. Ar ši duona šviežia?
F Taip, ką tik iš krosnies, dar šilta.
M Tada prašom vieną juodą duoną ir tris bandeles su aguonomis.
F Keturi eurai dvidešimt centų.` },
    { a: 6, s: `F Kolegos, kava baigėsi! Kas eis nupirkti?
M Aš galiu, bet tik po susitikimo su direktoriumi.
F Gerai. Nupirk ir pieno, nes rytoj atvažiuos klientai iš Rygos.
M Gerai, o kvitą atiduosiu buhalterei.` },
    { a: 0, s: `M Kiek kainuoja braškės?
F Penki eurai už kilogramą. Šįryt pati skyniau!
M O jeigu pirksiu du kilogramus? Ar bus pigiau?
F Jums – devyni eurai. Paragaukite!` }
  ]
},
l2: {
  ex: { q: 'Ką moteris gers?', o: ['@☕', '@🍵', '@🥛'], a: 1, s: `M Ar norite kavos?
F Ne, ačiū, kavą geriu tik ryte. Gal turite arbatos?
M Žinoma. Su pienu?
F Ne, be pieno, tik su citrina.` },
  items: [
    { q: 'Ką vyras valgė pusryčiams?', o: ['@🥞', '@🍳', '@🥣'], a: 2, s: `F Ar jau pusryčiavai?
M Taip, valgiau košės su uogomis.
F O aš noriu kiaušinienės.
M Kiaušinių nebėra. Gal iškepti tau blynų?` },
    { q: 'Kelintą valandą draugai susitiks restorane?', o: ['18.00', '18.30', '19.30'], a: 1, s: `M Gal susitinkame restorane šeštą valandą?
F Oi, šeštą aš dar būsiu darbe. Gal galime pusę aštuonių?
M Pusę aštuonių restorane vietų nebėra. O pusę septynių?
F Gerai, pusę septynių tikrai ateisiu.` },
    { q: 'Ko reikia nupirkti salotoms?', o: ['@🥒', '@🍅', '@🧅'], a: 0, s: `F Darau salotas. Pomidorų turime daug.
M O svogūnų?
F Yra vienas, užteks. Bet nėra nė vieno agurko.
M Gerai, tuoj einu į parduotuvę.` },
    { q: 'Kiek vyras mokės už pietus?', o: ['8,50 €', '9,50 €', '18,50 €'], a: 0, s: `M Prašom sąskaitą.
F Sriuba, kotletas ir sultys – devyni eurai penkiasdešimt centų.
M Bet aš sulčių negėriau!
F Labai atsiprašau. Tada aštuoni eurai penkiasdešimt centų.` },
    { q: 'Ką jie keps svečiams?', o: ['@🐟', '@🍕', '@🎂'], a: 2, s: `F Rytoj ateis svečiai. Gal kepame picą?
M Picą kepėme praeitą kartą. Gal geriau žuvį?
F Tomas nevalgo žuvies.
M Tada kepkime tortą ir gerkime arbatą!
F Puiku!` }
  ]
},
l3: {
  about: 'vyro ir moters pokalbį apie maisto gaminimo kursus',
  s: `M Laba diena! Radau jūsų skelbimą. Noriu lankyti maisto gaminimo kursus. Ar dar yra vietų?
F Laba diena! Taip, vietų dar yra. Turime itališkos, gruziniškos ir lietuviškos virtuvės kursus.
M Itališkai gaminti jau moku, picą kepu kas savaitę. Norėčiau išmokti gaminti lietuviškus patiekalus.
F Puiku! Šie kursai vyksta trečiadieniais, šeštą valandą vakaro.
M O savaitgaliais?
F Savaitgaliais yra tik kursai vaikams.
M Gerai, trečiadieniais man tinka. Kiek pamokų bus?
F Aštuonios pamokos, po dvi valandas. Kaina – šimtas šešiasdešimt eurų.
M Ar reikia atsinešti produktų?
F Ne, visus produktus perkame mes. Jums reikia tik prijuostės.
M O ką gaminsime per pirmą pamoką?
F Per pirmą pamoką virsime barščius. Cepelinus gaminsime tik per trečią, nes jie sunkesni.
M Ar galiu ateiti su drauge?
F Žinoma! Jeigu ateisite dviese, bus dešimties procentų nuolaida.
M Labai ačiū, paskambinsiu draugei!`,
  ex: { q: 'Vyras skambina, nes nori', o: ['užsisakyti maisto.', 'lankyti kursus.', 'dirbti virėju.'], a: 1 },
  items: [
    { q: 'Vyras mokysis gaminti', o: ['itališkus patiekalus.', 'gruziniškus patiekalus.', 'lietuviškus patiekalus.'], a: 2 },
    { q: 'Savaitgaliais kursus lanko', o: ['vaikai.', 'studentai.', 'pensininkai.'], a: 0 },
    { q: 'Iš viso bus', o: ['2 pamokos.', '6 pamokos.', '8 pamokos.'], a: 2 },
    { q: 'Vyras turi atsinešti', o: ['produktų.', 'prijuostę.', 'peilį.'], a: 1 },
    { q: 'Per pirmą pamoką vyras virs', o: ['barščius.', 'cepelinus.', 'uogienę.'], a: 0 }
  ]
},
l4: {
  about: 'duonos šventę', title: 'Kviečiame į Duonos šventę!',
  s: `F Mieli miesto gyventojai ir svečiai! Rugsėjo septintą dieną kviečiame visus į Duonos šventę. Šventė vyks prie senojo malūno. Dešimtą valandą prasidės didelė mugė. Čia galėsite nusipirkti juodos duonos, medaus ir sūrio. Dvyliktą valandą kepėja Aldona parodys, kaip kepti ruginę duoną. Vaikai galės patys iškepti po mažą bandelę. Po pietų koncertuos kaimo kapela. Šventė nemokama. Pasiimkite gerą nuotaiką ir didelį krepšį!`,
  ex: ['Šventė vyks prie senojo', 'malūno', '.'],
  items: [
    ['Duonos šventė bus rugsėjo', ['7', 'septintą'], 'dieną.'],
    ['Mugė prasidės', ['dešimtą', '10'], 'valandą.'],
    ['Mugėje galima pirkti duonos, medaus ir', ['sūrio'], '.'],
    ['Kiekvienas vaikas iškeps mažą', ['bandelę'], '.'],
    ['Po pietų koncertuos kaimo', ['kapela'], '.']
  ]
},
r1: {
  ex: { q: 'Ar norite deserto?', o: ['Ačiū, jau nebenoriu.', 'Ačiū, man dvidešimt.', 'Prašom, užeikite.'], a: 0 },
  items: [
    { q: 'Su kuo geriate kavą?', o: ['Su pienu.', 'Ryte.', 'Du puodelius.'], a: 0 },
    { q: 'Kokios sriubos šiandien turite?', o: ['Penki eurai.', 'Burokėlių ir žirnių.', 'Labai karšta.'], a: 1 },
    { q: 'Kiek cukraus dėti?', o: ['Labai saldus.', 'Į arbatą.', 'Vieną šaukštelį.'], a: 2 },
    { q: 'Ar šis staliukas laisvas?', o: ['Ne, jis medinis.', 'Dėkui, skanu.', 'Taip, prašom sėstis.'], a: 2 },
    { q: 'Kur jūs paprastai pietaujate?', o: ['Pirmą valandą.', 'Kavinėje prie darbo.', 'Su kolega.'], a: 1 },
    { q: 'Ko dar norėsite?', o: ['Nieko, ačiū.', 'Vakar vakare.', 'Skanaus!'], a: 0 }
  ]
},
r2: {
  words: ['Šaukštas', 'Peilis', 'Padavėja', 'Receptas', 'Medus', 'Sąskaita', 'Pusryčiai'],
  desc: ['Ją gauname restorane, kai norime mokėti.', 'Šis žmogus atneša maistą kavinėje.', 'Juo pjaustome duoną ir mėsą.', 'Juo valgome sriubą.', 'Čia parašyta, kaip gaminti patiekalą.', 'Jį daro bitės.', 'Ją valgome vakare.', 'Juos valgome ryte.'],
  a: [3, 2, 1, 4, 5, 0, 7]
},
r3: {
  A: { icon: '👵', title: 'KAVINĖ „PAS MOČIUTĘ“', rows: [['Virtuvė', 'lietuviška'], ['Vieta', 'Malūnų g. 3, senamiestis'], ['Dienos pietūs', '7 Eur'], ['Darbo laikas', 'I–V 8–18 val.'], ['Vietų skaičius', '20'], ['Terasa', 'nėra'], ['Gyvūnai', 'negalima']] },
  B: { icon: '🐟', title: 'RESTORANAS „JŪROS VĖJAS“', rows: [['Virtuvė', 'žuvies patiekalai'], ['Vieta', 'Kopų g. 21, prie jūros'], ['Karštas patiekalas', 'nuo 16 Eur'], ['Darbo laikas', 'I–VII 12–23 val.'], ['Vietų skaičius', '80'], ['Terasa', 'yra'], ['Gyvūnai', 'galima']] },
  cols: ['Kavinė „Pas močiutę“', 'Restoranas „Jūros vėjas“'],
  ex: ['Kur galima pavalgyti pigiau?', 0],
  items: [['Kur galima pusryčiauti?', 0], ['Kur galima vakarieniauti sekmadienį?', 1], ['Kur galima ateiti su šunimi?', 1], ['Kur galima paragauti cepelinų?', 0], ['Kuri vieta yra mažesnė?', 0], ['Kur vasarą galima valgyti lauke?', 1]]
},
r4: {
  signs: ['Atidaryta', 'Staliukas rezervuotas', 'Savitarna', 'Duona iš mūsų krosnies', 'Geriausia iki 2027 05 10', 'Kava išsinešti'],
  desc: ['Šį gėrimą galima pasiimti su savimi.', 'Galima užeiti.', 'Čia galima palikti paltą.', 'Šis produktas skaniausias iki tos dienos.', 'Maistą pasiimate patys, padavėjo nėra.', 'Čia sėdės kiti žmonės.', 'Kepame čia, ne kitoje vietoje.'],
  a: [1, 5, 4, 6, 3, 0]
},
r5: {
  from: 'draugės Paulinos',
  text: `Labas, Rita,
ačiū už {0}!

Praėjusį šeštadienį aš pirmą kartą viriau {1}. Nusipirkau burokėlių, morkų ir kilogramą {2}. Mano draugas Karolis man {3}: jis pjaustė daržoves. Sriuba buvo skani, bet per sūri, nes įdėjau daug {4}. Vakare mes visi {5} prie stalo ir kalbėjomės iki vidurnakčio.

Kitą savaitę bus mano {6} gimtadienis. Aš {7} jai obuolių pyragą. Gal turi gerą receptą?

Lauksiu atsakymo!
Paulina`,
  gaps: [[['laišką', 'laiškas', 'laiško'], 0, 'ačiū už ką? → laišką'], [['barščiai', 'barščius', 'barščiais'], 1, 'virti ką? → barščius'], [['bulvės', 'bulves', 'bulvių'], 2, 'kilogramas ko? → bulvių'], [['padėjo', 'padėjau', 'padėjai'], 0, 'draugas (jis) → padėjo'], [['druska', 'druskos', 'druską'], 1, 'daug ko? → druskos'], [['sėdėjote', 'sėdėjo', 'sėdėjome'], 2, 'mes → sėdėjome'], [['mama', 'mamą', 'mamos'], 2, 'kieno gimtadienis? → mamos'], [['iškepiau', 'iškepsiu', 'iškeps'], 1, 'kitą savaitę aš → iškepsiu']]
},
r6: {
  s: [['Viktoras', 'Aiste, eikime šiandien pietauti į naują mėsainių restoraną!'], ['Aistė', 'Ačiū, bet aš jau tris mėnesius nevalgau mėsos.'], ['Viktoras', 'Tikrai? Kodėl? Gal tu sergi?'], ['Aistė', 'Ne, jaučiuosi puikiai. Man tiesiog labiau patinka daržovės, sūris ir riešutai.'], ['Viktoras', 'O žuvį valgai?'], ['Aistė', 'Kartais valgau, kai važiuoju pas tėvus prie jūros. Tėtis yra žvejys.'], ['Viktoras', 'Supratau. Tai kur eisime?'], ['Aistė', 'Netoli mano biuro yra indiška kavinė. Ten daug patiekalų be mėsos. Tik maistas labai aštrus!'], ['Viktoras', 'Puiku, aš mėgstu aštrų maistą. Susitinkame pirmą valandą?'], ['Aistė', 'Geriau pusę dviejų, pirmą turiu susitikimą.'], ['Viktoras', 'Gerai, iki!']],
  ex: ['Viktoras kviečia Aistę pusryčiauti.', false],
  items: [['Aistė serga.', false], ['Aistės tėvas gaudo žuvis.', true], ['Draugai eis į mėsainių restoraną.', false], ['Viktorui patinka aštrus maistas.', true], ['Draugai susitiks pusę dviejų.', true]]
},
r7: {
  about: 'juodą duoną', title: 'Juoda duona – lietuvių pasididžiavimas',
  p: ['Lietuviai labai mėgsta juodą ruginę duoną. Seniau ji buvo svarbiausias maistas namuose. Duoną kepdavo moterys, dažniausiai kartą per savaitę. Kepti mokėsi ir mažos mergaitės.', 'Duoną žmonės labai gerbė. Jeigu duonos gabalas nukrisdavo ant žemės, žmogus jį pakeldavo ir pabučiuodavo. Kai šeima persikraustydavo į naujus namus, pirmiausia ten nešdavo duoną ir druską.', 'Šiandien duoną namuose kepa nedaug žmonių, nes ją galima nusipirkti kiekvienoje parduotuvėje. Kepyklose yra duonos su saulėgrąžomis, su razinomis, su riešutais.', 'Gydytojai sako, kad juoda duona yra sveikesnė negu balta. Joje daugiau vitaminų. Tik nevalgykite labai karštos duonos, nes gali skaudėti pilvą.', 'Duoną geriausia laikyti ne šaldytuve, o medinėje dėžutėje arba popieriniame maišelyje. Taip ji ilgiau bus minkšta.'],
  ex: { q: 'Lietuviai labai mėgsta', o: ['baltą duoną.', 'juodą duoną.', 'saldžią duoną.'], a: 1 },
  items: [
    { q: 'Seniau moterys dažniausiai kepdavo duoną', o: ['kasdien.', 'kartą per savaitę.', 'kartą per mėnesį.'], a: 1 },
    { q: 'Į naujus namus žmonės pirmiausia nešdavo', o: ['duoną ir druską.', 'pieną ir medų.', 'stalą ir kėdes.'], a: 0 },
    { q: 'Šiandien mažai žmonių kepa duoną namuose, nes', o: ['ji neskani.', 'tai labai brangu.', 'ją lengva nusipirkti.'], a: 2 },
    { q: 'Jeigu valgysite karštą duoną, gali', o: ['skaudėti galvą.', 'skaudėti pilvą.', 'pakilti temperatūra.'], a: 1 },
    { q: 'Duoną geriausia laikyti', o: ['šaldytuve.', 'ant lango.', 'medinėje dėžutėje.'], a: 2 }
  ]
},
r8: {
  title: 'Bulvės Lietuvoje',
  text: `Šiandien sunku įsivaizduoti lietuvišką virtuvę be {0}. Bet bulvės nėra lietuviškos. Jos atkeliavo iš {1} Amerikos. Ilgai žmonės bulvių bijojo ir jų nevalgė, nes nežinojo, kaip jas gaminti. Tik {2} amžiuje bulvės tapo svarbiu maistu.

Iš bulvių galima pagaminti daug {3} patiekalų. {4} patiekalas yra cepelinai. Juos valgome su {5} ir spirgučiais. Cepelinams pagaminti reikia daug laiko, todėl žmonės juos dažniausiai verda savaitgalį, kai visa šeima yra namie. Cepelinai patinka ir {6}, kurie atvažiuoja į Lietuvą. Tik nevalgykite per daug: du cepelinai – tai jau dideli pietūs!`,
  gaps: [[['bulvėms', 'bulves', 'bulvių'], 2, 'be ko? → be bulvių'], [['tolima', 'tolimą', 'tolimos'], 2, 'iš kokios Amerikos? → iš tolimos'], [['devynioliktas', 'devynioliktame', 'devyniolikto'], 1, 'kada? → devynioliktame amžiuje'], [['skanūs', 'skanius', 'skanių'], 2, 'daug kokių patiekalų? → skanių'], [['Garsiausias', 'Garsiausią', 'Garsiausio'], 0, 'koks patiekalas? → garsiausias'], [['grietinė', 'grietine', 'grietinę'], 1, 'su kuo? → su grietine'], [['turistams', 'turistai', 'turistus'], 0, 'patinka kam? → turistams']]
},
w1: {
  icon: '📖', ad: ['Žurnalas „Skanūs namai“ ieško geriausio šeimos recepto!', 'Pirmos vietos prizas – nauja orkaitė.', 'Dalyvio anketą rasite čia: skanusnamai.lt'], title: 'DALYVIO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kiek jums metų?', 'Kokį patiekalą gaminate geriausiai?', 'Kokių produktų jam reikia?', 'Kas jus išmokė gaminti?', 'Koks jūsų el. pašto adresas?'],
  model: ['Ivanas Petrovas.', 'Man trisdešimt penkeri metai.', 'Geriausiai gaminu bulvinius blynus.', 'Jiems reikia bulvių, kiaušinių, svogūno, miltų ir druskos.', 'Gaminti mane išmokė mama.', 'Mano el. paštas – ivanas.petrovas@pastas.lt']
},
w2: {
  task: 'Jūs švęsite gimtadienį kavinėje.', what: 'kvietimą draugui',
  bullets: ['kada ir kur bus šventė;', 'ką valgysite ir veiksite;', 'ką draugas turi atsinešti.'],
  model: 'Labas, Pavelai! Kviečiu tave į savo gimtadienį gegužės 15 dieną, 18 valandą, kavinėje „Liepa“. Valgysime picą ir tortą, šoksime. Atsinešk gitarą ir gerą nuotaiką! Iki! Ivanas'
},
// Papildomos užduotys
l5: {
  about: 'draugų pietus prie ežero', q: 'Ką kas atneš?',
  who: ['Neringa', 'Tomas', 'Vaidas', 'Giedrius', 'Aušra', 'Milda'],
  opts: ['sūris', 'mėsa', 'pyragas', 'vaisiai', 'duona', 'sultys', 'salotos'], a: [2, 5, 1, 4, 0, 6],
  s: `F Tomai, sekmadienį visi važiuojame prie ežero. Reikia nuspręsti, ką kas atneš.
M Gerai. O ką atneši tu, Neringa?
F Aš iškepsiu pyragą su slyvomis.
M Skanu! O aš nupirksiu mėsos. Kepsime ją ant laužo.
F Ne, Tomai, mėsą atneš Vaidas. Jo brolis turi ūkį.
M Puiku. Tada aš atnešiu sulčių.
F Gerai. Bus karšta, visi norės gerti. Nupirk kelis butelius.
M Nupirksiu. O Giedrius? Gal jis atneš vaisių?
F Giedrius gyvena šalia kepyklos. Geriau paprašykime jo šviežios duonos.
M Gerai. O Aušra, kaip visada, padarys salotų?
F Ne, šį kartą ji nori atnešti sūrio. Ji pati jį daro!
M Tikrai? Labai noriu paragauti. Tai kas padarys salotas?
F Milda. Ji turi daržą, ten labai daug pomidorų ir agurkų.
M Puiku. O vaisių tikrai nereikia?
F Ne. Prie ežero yra miškas, ten rasime uogų.
M Tada viskas. Iki sekmadienio!`
},
l6: {
  about: 'kvietimą į ūkininkų turgų',
  ex: ['Turgus vyksta šeštadieniais.', 1],
  items: [
    ['Geriausia į turgų ateiti po pietų.', 0],
    ['Produktų galima paragauti nemokamai.', 1],
    ['Virėjas Paulius parodys, kaip kepti duoną.', 0],
    ['Į turgų reikia ateiti su savo krepšiu.', 1],
    ['Turguje visi ūkininkai priima korteles.', 0]
  ],
  s: `M Mieli miestiečiai! Kiekvieną šeštadienį kviečiame jus į ūkininkų turgų prie senosios stoties.
F Čia rasite šviežių daržovių, sūrių, medaus ir skanios duonos. Viską augina ir gamina patys ūkininkai.
M Turgus prasideda septintą valandą ryto. Ateikite anksti, nes po vienuoliktos geriausių produktų jau nebus.
F Prieš pirkdami galite visko paragauti. Tai nieko nekainuoja.
M Šį šeštadienį pas mus bus ir garsus virėjas Paulius. Jis parodys, kaip išvirti moliūgų sriubą.
F Atsineškite savo krepšį, nes maišelių mes neduodame. Ir nepamirškite grynųjų pinigų: daug ūkininkų kortelių nepriima.
M Automobilį galite palikti prie stoties, aikštelė nemokama. Laukiame jūsų!`
},
r9: {
  l: [
    'Miela Rasa,\nsekmadienį kepsiu {0} obuolių pyragą. Kviečiu tave {1} svečius! Ateik trečią valandą, {2} pyragas bus dar šiltas. Nieko nepirk – {3} jau turiu.\nOnutė',
    'Labas, Onute,\načiū {4} kvietimą! Būtinai ateisiu. Tik noriu paklausti, {5} galiu ateiti su sūnumi? Gal gali iškepti ir mažą pyragą {6} riešutų? Sūnus jų nevalgo.\nRasa'
  ],
  cards: ['didelį', 'į', 'kai', 'viską', 'už', 'ar', 'be', 'kad', 'jai'],
  why: ['kviečiu kur? → į svečius', 'kada? → kai pyragas bus šiltas', 'turiu ką? → viską', 'ačiū už ką? → už kvietimą', 'noriu paklausti, ar galiu', 'sūnus nevalgo riešutų → pyragas be riešutų']
},
r10: {
  ask: 'Ką padavėja sako klientui?', who: ['Klientas', 'Padavėja'],
  q: [
    'Laba diena. Norėčiau užsakyti staliuką šiam vakarui.',
    'Keturiems: dviem suaugusiesiems ir dviem vaikams.',
    'Apie septintą. Ar galime sėdėti lauke?',
    'Gerai, tegul bus prie lango. O ar turite patiekalų vaikams?',
    'Puiku. Dar noriu pasakyti, kad mano žmona nevalgo mėsos.',
    'Skamba skaniai. Ar reikia ką nors mokėti dabar?',
    'Tomas Rimkus. Numerį tuoj pasakysiu.'
  ],
  opts: [
    'Ne, mokėsite vakare. Pasakykite tik savo vardą, pavardę ir telefono numerį.',
    'Deja, vakare lis, todėl terasa nedirbs. Bet turiu gražų staliuką prie lango.',
    'Laba diena. Keliems žmonėms?',
    'Žinoma. Vaikai labai mėgsta mūsų blynelius su uogiene.',
    'Atsiprašome, bet kavos šiandien nėra.',
    'Gerai. O kelintą valandą ateisite?',
    'Nieko baisaus. Jai galime pasiūlyti žuvies arba daržovių sriubos.'
  ],
  a: [2, 5, 1, 3, 6, 0]
},
r11: {
  kind: 'msg',
  t: [
    ['Urtė', 'Labas, Motiejau ir Elze! Šeštadienį noriu kepti picą. Gal ateisite pas mane apie šeštą? Viską turiu, tik nėra sūrio. Gal kas nors gali nupirkti? Po vakarienės galėsime žiūrėti filmą.'],
    ['Motiejus', 'Sveika, Urte! Mielai ateisiu, tik truputį vėliau, nes iki septynių dirbu kavinėje. Sūrio nupirksiu. Ar gali kepti picą be grybų? Nuo jų man skauda pilvą.'],
    ['Elzė', 'Labas visiems! Labai gaila, bet šeštadienį negaliu: pas mus atvažiuoja teta iš Vokietijos. Mama kepa žuvį, o aš darau desertą. Gal susitinkame sekmadienį prie upės? Atnešiu jums pyrago.']
  ],
  ex: ['Kviečia draugus vakarienės.', 0],
  items: [
    ['Nevalgo grybų.', 1],
    ['Turės svečių iš užsienio.', 2],
    ['Dirba šeštadienį.', 1],
    ['Siūlo kartu žiūrėti filmą.', 0],
    ['Siūlo susitikti kitą dieną.', 2],
    ['Turi ne visus produktus.', 0]
  ]
},
r12: {
  l: [
    'Miela Dalia,\nlabai ačiū {0} receptų knygą! Vakar išviriau šaltibarščius. Vyras sakė, {1} jie labai skanūs, ir suvalgė dvi lėkštes. Šiandien noriu kepti pyragą {2} obuoliais. Ar žinai, {3} laiko jis turi būti orkaitėje?\nJanina',
    'Sveika, Janina,\npyragas turi kepti keturiasdešimt minučių. Tik iš karto jo nevalgyk, {4} jis bus labai karštas! Kitą savaitę atvažiuosiu {5} tave ir paragausiu. Kavą, kaip žinai, geriu {6} cukraus.\nDalia'
  ],
  gaps: [['už'], ['kad', 'jog'], ['su'], ['kiek'], ['nes', 'kadangi', 'mat'], ['pas'], ['be']],
  why: ['sakė, kad jie skanūs', 'pyragas su kuo? → su obuoliais', 'kiek laiko? → keturiasdešimt minučių', 'kodėl nevalgyti? → nes jis bus karštas', 'atvažiuosiu pas ką? → pas tave', 'kava be cukraus']
},
r13: {
  ex: { q: 'Kava išsinešti – 20 % pigiau!', o: ['Kava kainuoja mažiau, jeigu geriate ne kavinėje.', 'Kava šiandien nemokama.', 'Kavos išsinešti negalima.'], a: 0 },
  items: [
    { q: 'Dienos pietūs – 8,50 Eur: sriuba, karštas patiekalas ir gėrimas. Tik darbo dienomis iki 15 val.', o: ['Savaitgalį pietūs kainuoja pigiau.', 'Sekmadienį dienos pietų nėra.', 'Už gėrimą reikia mokėti papildomai.'], a: 1 },
    { q: 'Gerda, šaldytuve yra žuvis. Suvalgykite ją šiandien, rytoj ji jau bus nebegera. Močiutė', lead: 'Gerda turi', o: ['nupirkti žuvies.', 'palikti žuvį rytojui.', 'šiandien valgyti žuvį.'], a: 2 },
    { q: 'Šiandien restorane – vestuvės. Kitų svečių laukiame nuo sekmadienio.', o: ['Šiandien restorane yra šventė.', 'Sekmadienį restoranas nedirba.', 'Šiandien restorane yra laisvų vietų.'], a: 0 },
    { q: 'Šis pyragas – be cukraus ir be pieno. Jame yra riešutų.', o: ['Pyrage yra cukraus.', 'Pyragą gali valgyti visi.', 'Pyragas netinka, jeigu negalite valgyti riešutų.'], a: 2 },
    { q: 'Sveikas, Arnai! Vakarienė bus ne septintą, o aštuntą: dar neturiu mėsos. Viktorija', o: ['Viktorija nevalgo mėsos.', 'Vakarienė bus valanda vėliau.', 'Arnas turi ateiti septintą.'], a: 1 },
    { q: 'Prašome kavinėje nevalgyti savo maisto. Ačiū!', o: ['Čia galima valgyti tik kavinės maistą.', 'Kavinėje maisto nėra.', 'Savo maistą reikia padėti ant stalo.'], a: 0 }
  ]
},
r14: {
  text: `Sveika, Gabriele,
vakar pirmą kartą pats {0} cepelinus! Tai buvo sunkus darbas. Pirmiausia nuskutau du kilogramus {1}. Paskui paėmiau mėsą ir {2} ją labai mažais gabaliukais. Virtuvė atrodė baisiai, nes viskas krito ant {3}.
Kai atėjo svečiai, cepelinai dar virė, todėl pirma mes {4} salotas. Vėliau visi sakė, kad cepelinai labai {5}. Tėtis suvalgė net keturis!
Kitą kartą gaminkime kartu! Aš nupirksiu visus {6}, o tu atnešk savo didelį puodą.
Vytautas`,
  gaps: [
    [['gėriau', 'gaminau', 'dainavau'], 1],
    [['bulvių', 'miltų', 'kiaušinių'], 0, 'cepelinai yra iš bulvių, jas reikia nuskusti'],
    [['suskaičiavau', 'suradau', 'supjausčiau'], 2, 'labai mažais gabaliukais → supjausčiau'],
    [['lubų', 'grindų', 'sienų'], 1, 'viskas krenta žemyn, ant grindų'],
    [['valgėme', 'gėrėme', 'skaitėme'], 0, 'salotas valgėme'],
    [['alkani', 'skanūs', 'garsūs'], 1, 'tėtis suvalgė keturis → skanūs'],
    [['svečius', 'puodus', 'produktus'], 2, 'gaminti reikia iš ko? nupirksiu produktus']
  ]
},
w3: {
  pic: 'P21', task: 'Paveikslėlyje matote savo ekskursiją Vilniuje. Parašykite draugui žinutę',
  bullets: ['kur jūs esate', 'koks yra oras', 'ką veikia žmonės', 'ką veiksite vėliau'],
  model: 'Labas, Martynai! Dabar esu Vilniuje, Katedros aikštėje. Lyja, todėl daug žmonių su skėčiais. Turistai klausosi gido ir fotografuoja. Po ekskursijos eisime į kavinę gerti karštos arbatos. Iki!'
},
s1: ['Ką paprastai valgote pusryčiams?', 'Kas jūsų šeimoje gamina maistą?', 'Koks jūsų mėgstamiausias patiekalas? Kaip jį gaminate?', 'Ar dažnai valgote kavinėse? Kokiose?', 'Ko jūs nevalgote ir negeriate? Kodėl?'],
s2: { pics: ['P12', 'P26'], topic: 'maistą', q: ['Ką jūs vakar valgėte vakarienei?', 'Ar sveika valgyti greitą maistą? Kodėl?', 'Kokį lietuvišką patiekalą mėgstate?'], ask: ['Ar jums patinka cepelinai?', 'Kur jūs paprastai pietaujate?'] },
s3: {
  icon: '🌮', about: 'maisto festivalį',
  ad: ['Kviečiame į gatvės maisto festivalį!', 'Šeštadienį, gegužės 22 d., Kauno Rotušės aikštėje.', 'Pradžia – 12 val., pabaiga – 22 val.', 'Paragaukite maisto iš 15 šalių!', 'Įėjimas nemokamas. Patiekalų kaina – nuo 5 iki 12 Eur.', 'Vakare groja grupė „Pipirai“.'],
  q: ['Kada vyks festivalis?', 'Kur jis vyks?', 'Kiek laiko truks festivalis?', 'Kiek kainuoja patiekalai?', 'Kas bus vakare?'],
  a: ['Festivalis vyks šeštadienį, gegužės dvidešimt antrą dieną.', 'Jis vyks Kaune, Rotušės aikštėje.', 'Festivalis truks dešimt valandų, nuo dvyliktos iki dešimtos vakaro.', 'Patiekalai kainuoja nuo penkių iki dvylikos eurų.', 'Vakare gros grupė „Pipirai“.']
},
lex: [['išsirinkti', 'выбрать'], ['lašiša', 'лосось'], ['kibiras', 'ведро'], ['kopėčios', 'лестница (приставная)'], ['uogienė', 'варенье'], ['aguonos', 'мак'], ['krosnis', 'печь'], ['prijuostė', 'фартук'], ['malūnas', 'мельница'], ['aštrus', 'острый'], ['žvejys', 'рыбак'], ['saulėgrąžos', 'семечки, подсолнухи']]
});
