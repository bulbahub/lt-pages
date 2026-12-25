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
