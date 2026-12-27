EXAMS.push({
n: 8, icon: '🎭', title: 'Miestas ir kultūra',
l1: {
  places: ['muziejuje', 'teatre', 'troleibuse', 'policijoje', 'stadione', 'bibliotekoje', 'cirke'],
  ex: { a: 2, s: `F Atsiprašau, ar išlipsite kitoje stotelėje?
M Ne, važiuoju iki stoties.
F Tada prašom mane praleisti.
M Prašom. Tik palaukite, kol atsidarys durys.` },
  items: [
    { a: 5, s: `M Laba diena. Noriu pasiimti šias dvi knygas.
F Ar turite skaitytojo pažymėjimą?
M Taip, prašom. Kada reikia grąžinti?
F Po mėnesio. O žurnalus galite skaityti tik čia.` },
    { a: 3, s: `F Pavogė mano rankinę!
M Prašom sėstis. Kur tai atsitiko?
F Gatvėje, prie turgaus. Rankinėje buvo pasas ir pinigai.
M Viską parašykite čia. Kaip atrodė tas žmogus?` },
    { a: 0, s: `M Koks gražus šis paveikslas! Ar jis senas?
F Taip, čia parašyta – šeši šimtai metų.
M Ar galima fotografuoti?
F Galima. O kitoje salėje yra senos karalių monetos.` },
    { a: 4, s: `F Koks dabar rezultatas?
M Du – vienas. Mūsų komanda laimi!
F Kiek laiko liko?
M Dešimt minučių. Žiūrėk, vartininkas pagavo kamuolį!` },
    { a: 1, s: `M Mūsų vietos penktoje eilėje, balkone.
F Puiku. O kas vaidina karalių?
M Jaunas aktorius iš Kauno.
F Tyliau, jau pradeda!` }
  ]
},
l2: {
  ex: { q: 'Kur draugai eis vakare?', o: ['@🎬', '@🎳', '@🎤'], a: 0, s: `F Gal vakare einame dainuoti karaokės?
M Nemoku dainuoti. Gal žaidžiame boulingą?
F Man skauda ranką.
M Tada eime į kiną! Rodo naują komediją.
F Gerai!` },
  items: [
    { q: 'Kas yra šalia banko?', o: ['@🏥', '@🏫', '@⛪'], a: 2, s: `F Atsiprašau, ieškau ligoninės. Ar ji šalia banko?
M Ne, šalia banko yra bažnyčia. Ligoninė – už parko.
F O mokykla?
M Mokykla kitoje upės pusėje.` },
    { q: 'Kokiu instrumentu groja moters dukra?', o: ['@🎻', '@🎹', '@🎸'], a: 0, s: `F Mano dukra lanko muzikos mokyklą.
M Ar ji groja pianinu?
F Ne, pianinas per didelis mūsų butui. Ji groja smuiku!
M O mano sūnus groja gitara.` },
    { q: 'Kelintą valandą prasideda spektaklis?', o: ['17.30', '18.00', '18.30'], a: 2, s: `M Ar spektaklis prasideda šeštą valandą?
F Ne, pusę septynių. Bet ateikime šeštą, išgersime kavos.
M Gerai, tada iš darbo išeisiu pusę šešių.` },
    { q: 'Kiek kainuoja bilietas studentei?', o: ['4 €', '6 €', '12 €'], a: 1, s: `F Kiek kainuoja bilietas?
M Suaugusiems dvylika eurų, studentams šeši, o vaikams – keturi.
F Aš studentė. Prašom vieną.` },
    { q: 'Kur moteris pamiršo skėtį?', o: ['@🎭', '@🚎', '@🍽️'], a: 1, s: `M Kur tavo skėtis? Lyja!
F Gal palikau teatre?
M Ne, iš teatro išėjai su skėčiu, mačiau.
F Tada palikau troleibuse! Į restoraną jau atėjau be jo.` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį apie miesto šventę',
  s: `F Martynai, ar eisi į miesto šventę?
M Žinoma! Tik dar nežinau, kurią dieną. Programa ilga: penktadienį, šeštadienį ir sekmadienį.
F Įdomiausia bus šeštadienį: dviračių varžybos, mugė ir koncertas.
M Šeštadienį iki trečios dirbu. Gal susitinkame ketvirtą?
F Gerai. Kur? Prie rotušės bus per daug žmonių.
M Prie knygyno, šalia tilto. Ten ramiau.
F Puiku. Pirmiausia eikime į mugę. Noriu nupirkti naują vazą seseriai.
M O aš noriu paragauti kepto sūrio! O kas dainuos koncerte?
F Grupė iš Latvijos. Koncertas prasideda aštuntą valandą.
M Ar reikia bilietų?
F Į koncertą nereikia, jis bus aikštėje. Bilietų reikia tik į laivą.
M Į kokį laivą?
F Vienuoliktą vakaro bus fejerverkas. Gražiausia jį žiūrėti iš laivo! Bilietas – penkiolika eurų.
M Nupirk ir man, pinigus atiduosiu. O kaip naktį grįšime namo?
F Važiuos nemokami miesto autobusai, iki antros valandos nakties.
M Tada viskas gerai!`,
  ex: { q: 'Miesto šventė bus', o: ['vieną dieną.', 'dvi dienas.', 'tris dienas.'], a: 2 },
  items: [
    { q: 'Draugai susitiks', o: ['prie rotušės.', 'prie knygyno.', 'aikštėje.'], a: 1 },
    { q: 'Mugėje moteris pirks', o: ['vazą.', 'sūrį.', 'knygą.'], a: 0 },
    { q: 'Koncerte dainuos grupė iš', o: ['Lenkijos.', 'Estijos.', 'Latvijos.'], a: 2 },
    { q: 'Pirkti bilietą reikia į', o: ['mugę.', 'laivą.', 'koncertą.'], a: 1 },
    { q: 'Naktį draugai grįš namo', o: ['autobusu.', 'taksi.', 'dviračiais.'], a: 0 }
  ]
},
l4: {
  about: 'muziejų naktį', title: 'Kviečiame į Muziejų naktį!',
  s: `F Kviečiame į Muziejų naktį! Gegužės penkioliktą dieną visi miesto muziejai dirbs iki vidurnakčio. Nuo šeštos valandos vakaro visur galėsite įeiti nemokamai. Pinigų muziejuje rodysime pirmas lietuviškas monetas. Laikrodžių muziejuje skambės sena muzika. Žaislų muziejuje vaikai galės patys padaryti medinį arkliuką. Tarp muziejų važinės mažas traukinukas. Vienuoliktą valandą visus kviečiame į koncertą pilies kieme. Programą rasite internete.`,
  ex: ['Visi muziejai dirbs iki', 'vidurnakčio', '.'],
  items: [
    ['Nemokamai įeiti galima nuo', ['šeštos', '6', '18'], 'valandos vakaro.'],
    ['Pinigų muziejuje rodys pirmas lietuviškas', ['monetas'], '.'],
    ['Laikrodžių muziejuje skambės sena', ['muzika'], '.'],
    ['Tarp muziejų važinės mažas', ['traukinukas'], '.'],
    ['Koncertas vyks pilies', ['kieme'], '.']
  ]
},
r1: {
  ex: { q: 'Kaip nueiti į teatrą?', o: ['Tiesiai ir į dešinę.', 'Šį vakarą.', 'Labai įdomu.'], a: 0 },
  items: [
    { q: 'Kas šiandien vaidina?', o: ['Scenoje.', 'Garsus aktorius.', 'Nuo septynių.'], a: 1 },
    { q: 'Ar patiko koncertas?', o: ['Taip, labai!', 'Taip, vakar.', 'Ne, salėje.'], a: 0 },
    { q: 'Kur mūsų vietos?', o: ['Du bilietai.', 'Po koncerto.', 'Trečioje eilėje.'], a: 2 },
    { q: 'Kiek metų šiai bažnyčiai?', o: ['Prie aikštės.', 'Apie penkis šimtus.', 'Dvi valandas.'], a: 1 },
    { q: 'Gal žinote, kur čia bankomatas?', o: ['Deja, nežinau. Aš turistas.', 'Nėra už ką.', 'Banke dirba mano brolis.'], a: 0 },
    { q: 'Kviečiu jus į parodą!', o: ['Paroda didelė.', 'Su draugais.', 'Ačiū, mielai ateisiu!'], a: 2 }
  ]
},
r2: {
  words: ['Biblioteka', 'Aikštė', 'Aktorius', 'Sankryža', 'Paminklas', 'Gidas', 'Turgus'],
  desc: ['Jis rodo turistams miestą ir pasakoja.', 'Čia susitinka dvi arba trys gatvės.', 'Čia žmonės ima knygas skaityti namuose.', 'Čia perkame daržovių iš ūkininkų.', 'Jis vaidina filmuose arba spektakliuose.', 'Čia mokosi studentai.', 'Didelė vieta mieste, kur vyksta šventės ir koncertai.', 'Jis stovi mieste ir primena garsų žmogų.'],
  a: [2, 6, 4, 1, 7, 0, 3]
},
r3: {
  A: { icon: '🎸', title: 'ROKO GRUPĖS „ŽAIBAS“ KONCERTAS', rows: [['Vieta', 'miesto stadionas (lauke)'], ['Data', 'birželio 12 d.'], ['Pradžia', '20 val.'], ['Trukmė', '3 val.'], ['Kaina', '35 Eur'], ['Kas gali ateiti', 'nuo 14 metų'], ['Bilietai', 'tik internetu']] },
  B: { icon: '👸', title: 'SPEKTAKLIS „PELENĖ“', rows: [['Vieta', 'lėlių teatras'], ['Data', 'birželio 6 d.'], ['Pradžia', '12 val.'], ['Trukmė', '50 min.'], ['Kaina', '9 Eur'], ['Kas gali ateiti', 'nuo 3 metų'], ['Bilietai', 'internetu ir teatro kasoje']] },
  cols: ['Koncertas', 'Spektaklis'],
  ex: ['Kas yra trumpesnis?', 1],
  items: [['Kur galima eiti su mažais vaikais?', 1], ['Kas yra brangesnis?', 0], ['Kas vyksta dieną?', 1], ['Kur galima pirkti bilietą kasoje?', 1], ['Kur garsiai gros gitaros?', 0], ['Kur bus blogai, jeigu lis?', 0]]
},
r4: {
  signs: ['Rankomis neliesti!', 'Visi bilietai parduoti', 'Rūbinė', 'Pertrauka – 15 min.', 'Fotografuoti draudžiama', 'Pirmadienį muziejus nedirba'],
  desc: ['Čia paliekame paltus.', 'Ateikite kitą savaitės dieną.', 'Vietų salėje nebėra.', 'Čia galima pereiti gatvę.', 'Čia galima tik žiūrėti.', 'Nuotraukų čia daryti negalima.', 'Spektaklis greitai vėl prasidės.'],
  a: [4, 2, 0, 6, 5, 1]
},
r5: {
  from: 'draugo Mato',
  text: `Sveikas, Oskarai,
jau mėnesį gyvenu {0}.

Tai labai gražus {1}. Mano butas yra šalia {2}, todėl ryte girdžiu paukščius. Praėjusį savaitgalį mes su Ieva {3} į operos teatrą. Ievai labai patiko {4}. Tik bilietai buvo brangūs: du bilietai kainavo aštuoniasdešimt {5}.

Jeigu kitą šeštadienį atvažiuosi, aš {6} tau senamiestį. Susitikime prie {7} penktą valandą!

Iki!
Matas`,
  gaps: [[['Vilnius', 'Vilniaus', 'Vilniuje'], 2, 'gyvenu kur? → Vilniuje'], [['miesto', 'miestas', 'miestą'], 1, 'tai kas? → miestas'], [['parko', 'parkas', 'parką'], 0, 'šalia ko? → parko'], [['eisime', 'ėjo', 'ėjome'], 2, 'praėjusį savaitgalį mes → ėjome'], [['muziką', 'muzika', 'muzikos'], 1, 'patiko kas? → muzika'], [['eurus', 'eurai', 'eurų'], 2, 'aštuoniasdešimt ko? → eurų'], [['parodysiu', 'parodysi', 'parodė'], 0, 'kitą šeštadienį aš → parodysiu'], [['katedra', 'katedros', 'katedrą'], 1, 'prie ko? → katedros']]
},
r6: {
  s: [['Vilius', 'Deimante, girdėjau, kad dabar gyveni miesto centre. Ar patinka?'], ['Deimantė', 'Ir taip, ir ne. Teatras, kavinės, parduotuvės – viskas šalia. Bet naktį gatvėje labai garsu.'], ['Vilius', 'O kur statai automobilį?'], ['Deimantė', 'Automobilį pardaviau! Centre sunku rasti vietą. Dabar visur einu pėsčiomis.'], ['Vilius', 'O aš gyvenu priemiestyje jau dvidešimt metų. Čia tylu, turiu sodą.'], ['Deimantė', 'Bet į darbą važiuoji ilgai?'], ['Vilius', 'Keturiasdešimt minučių traukiniu. Traukinyje perskaitau laikraštį.'], ['Deimantė', 'Ateik penktadienį į svečius! Nueisime į džiazo koncertą.'], ['Vilius', 'Su malonumu. Tik paskutinis traukinys išvyksta vienuoliktą.'], ['Deimantė', 'Viskas gerai, koncertas baigsis dešimtą.']],
  ex: ['Deimantė gyvena miesto centre.', true],
  items: [['Naktį Deimantės gatvėje tylu.', false], ['Deimantė neturi automobilio.', true], ['Vilius neseniai gyvena priemiestyje.', false], ['Vilius į darbą važiuoja automobiliu.', false], ['Po koncerto Vilius dar galės važiuoti namo traukiniu.', true]]
},
r7: {
  about: 'nemokamą laisvalaikį mieste', title: 'Ką veikti mieste be pinigų?',
  p: ['Savaitgalis mieste gali būti nebrangus. Daug įdomių dalykų galima daryti nemokamai.', 'Paskutinį mėnesio sekmadienį į daug Lietuvos muziejų galima įeiti nemokamai. Tą dieną muziejuose būna daug žmonių, todėl geriau ateiti ryte.', 'Vasarą parkuose vyksta nemokami koncertai, o kai kuriuose kiemuose vakare rodo filmus. Pasiimkite pledą ir arbatos, nes vakare lauke būna šalta.', 'Bibliotekoje galima ne tik skaityti. Čia vyksta susitikimai su rašytojais, kalbų klubai, žaidimų vakarai. Kai kurios bibliotekos duoda į namus net gitarą arba smuiką!', 'O jeigu norite geriau pažinti savo miestą, eikite pasivaikščioti be telefono. Pasukite į gatvę, kurioje dar niekada nebuvote. Gal rasite gražų kiemą, seną medį arba mažą kavinę.'],
  ex: { q: 'Šis tekstas yra apie', o: ['brangias keliones.', 'nemokamą laisvalaikį.', 'darbą mieste.'], a: 1 },
  items: [
    { q: 'Į muziejų nemokamai galima eiti', o: ['kiekvieną sekmadienį.', 'pirmą mėnesio dieną.', 'paskutinį mėnesio sekmadienį.'], a: 2 },
    { q: 'Tą dieną į muziejų geriau eiti', o: ['ryte.', 'dieną.', 'vakare.'], a: 0 },
    { q: 'Kai žiūrite filmą lauke, reikia pasiimti', o: ['kėdę.', 'pledą.', 'skėtį.'], a: 1 },
    { q: 'Kai kuriose bibliotekose galima', o: ['pasiimti gitarą.', 'žiūrėti spektaklius.', 'nakvoti.'], a: 0 },
    { q: 'Miestą geriau pažinsite, jeigu', o: ['turėsite gerą telefoną.', 'važiuosite autobusu.', 'eisite į naujas gatves.'], a: 2 }
  ]
},
r8: {
  title: 'Užupis – rajonas su prezidentu',
  text: `Užupis yra {0} Vilniaus rajonas prie upės. Seniau butai čia buvo pigūs, o dabar – labai brangūs. Užupyje gyvena daug {1}.

1997 metų balandžio {2} dieną žmonės čia sukūrė savo „respubliką“. Ji turi prezidentą, vėliavą ir konstituciją. Joje parašyta, kad žmogus turi teisę būti laimingas. Konstitucija kabo ant {3} sienos, todėl ją gali perskaityti visi.

Per Užupio {4} čia būna labai linksma: groja muzika, žmonės šoka gatvėje. Rajono centre stovi angelas, {5} fotografuoja turistai. Vakare gera pasėdėti {6} kavinėse prie upės.`,
  gaps: [[['nedidelis', 'nedidelį', 'nedidelio'], 0, 'koks rajonas? → nedidelis'], [['menininkai', 'menininkus', 'menininkų'], 2, 'daug ko? → menininkų'], [['pirma', 'pirmą', 'pirmos'], 1, 'kada? → balandžio pirmą dieną'], [['ilga', 'ilgą', 'ilgos'], 2, 'ant kokios sienos? → ant ilgos'], [['šventė', 'šventę', 'šventės'], 1, 'per ką? → per šventę'], [['kurį', 'kuris', 'kurio'], 0, 'fotografuoja ką? angelą → kurį'], [['jaukios', 'jaukių', 'jaukiose'], 2, 'kokiose kavinėse? → jaukiose']]
},
w1: {
  icon: '🎶', ad: ['Miesto choras „Daina“ ieško naujų dainininkų!', 'Dainuojame senas ir naujas lietuviškas dainas.', 'Choro dalyvio anketa: choras-daina.lt'], title: 'CHORO DALYVIO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kiek laiko gyvenate šiame mieste?', 'Kokią muziką mėgstate?', 'Ar grojate kokiu nors instrumentu?', 'Ar jau dainavote chore? Kur?', 'Kuriais vakarais turite laiko?'],
  model: ['Ivanas Petrovas.', 'Vilniuje gyvenu penkerius metus.', 'Mėgstu roką ir klasikinę muziką.', 'Taip, truputį groju pianinu.', 'Taip, dainavau mokyklos chore Minske.', 'Turiu laiko pirmadienio ir trečiadienio vakarais.']
},
w2: {
  task: 'Jūs turite du bilietus į koncertą, bet negalite eiti.', what: 'skelbimą',
  bullets: ['koks tai koncertas, kur ir kada jis vyks;', 'kodėl negalite eiti;', 'kiek kainuoja bilietai ir kaip jums paskambinti.'],
  model: 'Parduodu du bilietus į džiazo koncertą. Jis vyks birželio 3 dieną, 19 valandą, Kaune. Negaliu eiti, nes važiuoju atostogauti. Bilietai kainuoja 30 eurų. Skambinkite telefonu +37061234567. Ivanas'
},
// Papildomos užduotys
l5: {
  about: 'miesto savaitės renginius', q: 'Kada ir kokie renginiai vyks?',
  who: ['Antradienis', 'Trečiadienis', 'Ketvirtadienis', 'Penktadienis', 'Šeštadienis', 'Sekmadienis'],
  opts: ['spektaklis', 'choro koncertas', 'šokių vakaras', 'mugė aikštėje', 'filmas parke', 'paskaita', 'dviračių žygis'], a: [5, 2, 4, 0, 6, 1],
  s: `F Šarūnai, šią savaitę mieste labai daug renginių! Žiūrėk, čia visa programa.
M Įdomu! Nuo ko pradėsime?
F Rytoj, antradienį, bibliotekoje bus paskaita apie Lietuvos miestus.
M Gerai, galime nueiti. O šokių vakaras irgi rytoj?
F Ne, šokti galėsime trečiadienį. Mokytojas viską parodys, todėl mokėti šokti nereikia.
M Puiku. O spektaklis? Girdėjau, kad jis bus ketvirtadienį.
F Ketvirtadienį teatras nedirba. Tą vakarą parke rodys filmą. Reikės pasiimti šiltų drabužių, nes sėdėsime ant žolės.
M O spektaklis?
F Penktadienį. Tik bilietų jau beveik nėra!
M Tada tuoj juos nupirksiu. O savaitgalį? Ar aikštėje bus mugė?
F Mugė buvo praėjusį savaitgalį. Šeštadienį visi važiuosime dviračiais aplink ežerą.
M Dviračiais? Mano dviratis sugedo.
F Paimk brolio. O sekmadienį bažnyčioje dainuos choras. Mano sesuo irgi dainuos.
M Kokia savaitė! O kada ilsėsimės?
F Kitą pirmadienį!`
},
l6: {
  about: 'pokalbį su gatvės muzikantu',
  ex: ['Emilis groja gatvėje.', 1],
  items: [
    ['Gatvėje Emilis dažniausiai groja gitara.', 0],
    ['Už leidimą groti Emilis nemokėjo.', 1],
    ['Emilis groja ir tada, kai lyja.', 0],
    ['Žiemą Emilis groja kitoje šalyje.', 1],
    ['Šiandien Emilis negros.', 0]
  ],
  s: `F Sveikas, Emili! Tu jau penkerius metus groji Vilniaus gatvėse. Kodėl ne koncertų salėje?
M Salėje žmonės sėdi toli, o gatvėje matau jų veidus. Man tai labai svarbu.
F Kuo tu groji?
M Dažniausiai smuiku. Moku groti ir gitara, bet gatvėje jos beveik negirdėti.
F Ar gatvės muzikantui reikia leidimo?
M Taip, reikia. Leidimą gavau nemokamai. Groti galima nuo dešimtos ryto iki dešimtos vakaro.
F O ką darai, kai lyja arba šalta?
M Kai lyja, negroju, nes smuikas bijo vandens. O žiemą važiuoju į Ispaniją ir groju ten.
F Papasakok linksmą istoriją!
M Kartą grojau valsą, ir dvi močiutės pradėjo šokti vidury gatvės. Paskui šoko visi!
F Kaip gražu! Kur tave galima išgirsti šiandien?
M Po pietų grosiu Pilies gatvėje. Ateikite!`
},
r9: {
  l: [
    'Sveikas, Dominykai,\npenktadienį aikštėje bus {0} koncertas. Ar nori eiti {1} manimi? Koncertas prasidės aštuntą, {2} geriau ateiti anksčiau. Paskui galime nueiti {3} kavinę.\nErika',
    'Labas, Erika,\nlabai ačiū {4} kvietimą! Aš tikrai noriu eiti. Tik nežinau, {5} ten nuvažiuoti. Ar gali {6} parašyti tikslų adresą?\nDominykas'
  ],
  cards: ['nemokamas', 'su', 'bet', 'į', 'už', 'kaip', 'man', 'be', 'mane'],
  why: ['eiti su kuo? → su manimi', 'prasidės aštuntą, bet geriau ateiti anksčiau', 'nueiti kur? → į kavinę', 'ačiū už ką? → už kvietimą', 'nežinau, kaip nuvažiuoti', 'parašyti kam? → man']
},
r10: {
  ask: 'Ką vyras sako moteriai?', who: ['Moteris', 'Vyras'],
  q: [
    'Atsiprašau, gal galite padėti? Ieškau miesto muziejaus.',
    'O kaip ten nueiti?',
    'Ačiū. Ar ilgai reikės eiti?',
    'Gerai, eisiu pėsčiomis. Gal žinote, iki kelintos valandos muziejus dirba?',
    'Tada turiu daug laiko. Norėčiau pirmiausia papietauti.',
    'Puiku! O ar jūs pats buvote tame muziejuje?',
    'Būtinai pamatysiu. Labai jums ačiū!'
  ],
  opts: [
    'Daug kartų! Antrame aukšte yra labai įdomių senų nuotraukų.',
    'Žinoma. Jis netoli, kitoje upės pusėje.',
    'Ne, maždaug dešimt minučių. Autobuso laukti nereikia.',
    'Prie tilto yra gera kavinė. Ten skanu ir nebrangu.',
    'Eikite tiesiai iki tilto, o už tilto pasukite į kairę.',
    'Ne, bilietų į šį spektaklį jau nėra.',
    'Šiandien ketvirtadienis, todėl iki aštuntos vakaro. Kitomis dienomis – tik iki šeštos.'
  ],
  a: [1, 4, 2, 6, 3, 0]
},
r11: {
  kind: 'film',
  t: [
    ['„PASKUTINIS TRAUKINYS“', 'Du broliai po daugelio metų susitinka traukinyje iš Varšuvos į Vilnių. Per vieną naktį jie papasakoja vienas kitam visą savo gyvenimą. Filmas lenkų kalba su lietuviškais subtitrais. Žiūrovams nuo 12 metų. Trukmė – 2 val. 10 min.'],
    ['„KATINAS PREZIDENTAS“', 'Linksmas animacinis filmas visai šeimai. Katinas Rainis nori tapti miesto prezidentu, bet šunys jam trukdo. Katino balsu kalba žinomas Lietuvos aktorius. Filmą rodome kasdien 11 ir 15 val. Trukmė – 1 val. 20 min.'],
    ['„JŪROS DUGNAS“', 'Filmas apie gyvūnus, kurie gyvena labai giliai jūroje. Režisierius jį kūrė penkerius metus. Po filmo režisierius atsakys į jūsų klausimus. Rodome tik trečiadienį 18 val. Įėjimas nemokamas, bet reikia užsiregistruoti.']
  ],
  ex: ['Šis filmas yra apie brolius.', 0],
  items: [
    ['Už šį filmą mokėti nereikia.', 2],
    ['Šis filmas yra juokingas.', 1],
    ['Šis filmas – ne lietuvių kalba.', 0],
    ['Šį filmą galima pamatyti kiekvieną dieną.', 1],
    ['Po šio filmo galima pasikalbėti su jo autoriumi.', 2],
    ['Šis filmas trunka ilgiau kaip dvi valandas.', 0]
  ]
},
r12: {
  l: [
    'Sveikas, Andriau,\npenktadienį atvažiuoju {0} Vilnių! Būsiu tris dienas. Noriu pasivaikščioti senamiestyje {1} nueiti į kokį nors muziejų. Kaip manai, {2} muziejus yra įdomiausias?\nHenrikas',
    'Labas, Henrikai,\nman labiausiai patinka Pinigų muziejus. Bilieto pirkti nereikia, jis nemokamas. Susitikime šeštadienį, {3} penktadienį aš dirbu iki vėlaus vakaro. Žinau jaukią kavinę, {4} vakarais groja gyva muzika. Parašyk, {5} valandą atvyksta tavo traukinys. Pasitiksiu {6} stotyje!\nAndrius'
  ],
  gaps: [['į'], ['ir', 'bei', 'arba', 'ar'], ['kuris', 'koks'], ['nes', 'kadangi', 'mat', 'o'], ['kur', 'kurioje'], ['kelintą', 'kurią', 'kokią'], ['tave']],
  why: ['pasivaikščioti ir nueiti į muziejų', 'kuris muziejus?', 'kodėl šeštadienį? → nes penktadienį dirbu', 'kavinė, kur groja muzika', 'kada? → kelintą valandą', 'pasitiksiu ką? → tave']
},
r13: {
  ex: { q: 'Pirmadieniais muziejus nedirba.', o: ['Pirmadienį muziejus uždarytas.', 'Muziejus dirba tik pirmadienį.', 'Pirmadienį bilietai pigesni.'], a: 0 },
  items: [
    { q: 'Spektaklis prasideda 18 val. Vėliau į salę įeiti negalima.', o: ['Į spektaklį galima ateiti bet kada.', 'Spektaklis baigiasi šeštą valandą.', 'Reikia ateiti iki šeštos valandos.'], a: 2 },
    { q: 'Lukai, turiu du bilietus į rytojaus koncertą. Ar eisi su manimi? Parašyk šiandien! Ema', lead: 'Lukas turi', o: ['nupirkti bilietus.', 'atsakyti, ar eis.', 'ateiti į koncertą šiandien.'], a: 1 },
    { q: 'Parodoje fotografuoti galima, bet paveikslų neliesti!', o: ['Parodoje galima daryti nuotraukas.', 'Fotografuoti parodoje negalima.', 'Parodoje galima liesti paveikslus.'], a: 0 },
    { q: 'Ekskursija po senamiestį – kiekvieną šeštadienį 11 val. Susitinkame prie Rotušės. Registruotis nereikia.', o: ['Ekskursija vyksta kiekvieną dieną.', 'Reikia iš anksto parašyti gidui.', 'Reikia tiesiog ateiti prie Rotušės.'], a: 2 },
    { q: 'Šiandien miesto šventė! Autobusai į centrą nevažiuoja.', o: ['Šventės šiandien nebus.', 'Šiandien autobusu į centrą nenuvažiuosite.', 'Šventė vyksta autobusų stotyje.'], a: 1 },
    { q: 'Ieškome žmonių, kurie bibliotekoje skaitytų vaikams knygas. Užteks vienos valandos per savaitę.', o: ['Bibliotekai reikia pagalbos.', 'Biblioteka parduoda knygas vaikams.', 'Skaityti reikės kiekvieną dieną.'], a: 0 }
  ]
},
r14: {
  text: `Labas, Adele,
vakar pirmą {0} gyvenime buvau operoje! Mano sesuo ten {1} smuiku, todėl bilietas buvo nemokamas. Sėdėjau pirmoje {2}, labai arti scenos. Dainininkai dainavo itališkai, bet virš scenos buvo lietuviškas {3}, ir aš viską supratau.
Pabaigoje žmonės labai ilgai {4}, kai kurie net atsistojo. Paskui su seserimi ėjome namo pėsčiomis. Naktį mieste labai {5}: nėra nei automobilių, nei žmonių.
Kitą mėnesį bus baletas. Bilietai {6} pigūs, tik penkiolika eurų. Ar eisi su manimi?
Monika`,
  gaps: [
    [['metą', 'kartą', 'vietą'], 1],
    [['groja', 'šoka', 'žaidžia'], 0, 'smuiku groja'],
    [['gatvėje', 'klasėje', 'eilėje'], 2, 'teatro salėje sėdime eilėje'],
    [['vertimas', 'paveikslas', 'megztinis'], 0, 'dainavo itališkai, bet supratau → buvo vertimas'],
    [['miegojo', 'plojo', 'valgė'], 1, 'spektaklis patiko → žmonės plojo'],
    [['garsu', 'karšta', 'tylu'], 2, 'nėra nei automobilių, nei žmonių → tylu'],
    [['per', 'gana', 'nelabai'], 1, 'tik penkiolika eurų → gana pigūs']
  ]
},
w3: {
  pic: 'P12', task: 'Paveikslėlyje matote savo brolio šeimą. Parašykite draugei žinutę apie juos',
  bullets: ['kur jie dabar yra', 'ką jie valgo ir geria', 'ką veikia sūnus', 'kiek metų vaikams'],
  model: 'Labas, Vida! Siunčiu savo brolio šeimos nuotrauką. Ryte jie pusryčiauja virtuvėje: geria sultis, valgo bandeles ir vaisius. Sūnui dešimt metų, jis visada žiūri į telefoną. Dukrai šešeri. Ji labai linksma.'
},
s1: ['Kas jums patinka jūsų mieste?', 'Kaip dažnai einate į kiną arba teatrą?', 'Kokią muziką mėgstate?', 'Kokias vietas parodytumėte svečiams?', 'Koks miestas jums patinka labiausiai? Kodėl?'],
s2: { pics: ['P21', 'P05'], topic: 'miestą ir kultūrą', q: ['Kokiame koncerte arba spektaklyje buvote paskutinį kartą?', 'Kokią vietą Vilniuje patartumėte aplankyti?', 'Ar jums labiau patinka kinas, ar teatras? Kodėl?'], ask: ['Ar jūs dažnai einate į teatrą?', 'Kokia jūsų mėgstamiausia vieta mieste?'] },
s3: {
  icon: '🖼️', about: 'parodą',
  ad: ['Fotografijų paroda „Mano miestas“', 'Miesto galerija, Laisvės g. 12, Šiauliai.', 'Paroda vyksta vasario 2–28 d.', 'Darbo laikas: antradienis–šeštadienis, 11–18 val.', 'Bilietas – 5 Eur, vaikams ir pensininkams – 2 Eur.', 'Šeštadieniais 14 val. – ekskursija su fotografu.'],
  q: ['Kaip vadinasi paroda?', 'Kur ji vyksta?', 'Kokiomis dienomis galerija nedirba?', 'Kiek kainuoja bilietai?', 'Kas vyksta šeštadieniais?'],
  a: ['Paroda vadinasi „Mano miestas“.', 'Ji vyksta Šiauliuose, miesto galerijoje.', 'Galerija nedirba sekmadieniais ir pirmadieniais.', 'Bilietas kainuoja penkis eurus, o vaikams ir pensininkams – du eurus.', 'Šeštadieniais antrą valandą vyksta ekskursija su fotografu.']
},
lex: [['pavogti (pavogė)', 'украсть'], ['paveikslas', 'картина'], ['moneta', 'монета'], ['vartininkas', 'вратарь'], ['eilė', 'ряд; очередь'], ['vaidinti', 'играть (роль)'], ['smuikas', 'скрипка'], ['rotušė', 'ратуша'], ['mugė', 'ярмарка'], ['sankryža', 'перекрёсток'], ['paminklas', 'памятник'], ['priemiestis', 'пригород']]
});
