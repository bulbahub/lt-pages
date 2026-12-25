EXAMS.push({
n: 5, icon: '💼', title: 'Darbas ir mokslas',
l1: {
  places: ['biure', 'universitete', 'vaikų darželyje', 'statybose', 'autoservise', 'siuvykloje', 'kompiuterių parduotuvėje'],
  ex: { a: 2, s: `M Labas rytas! Atvedžiau Moniką. Ji šiandien truputį liūdna.
F Nieko tokio, tuoj piešime ir žaisime.
M Ją pasiims močiutė, ketvirtą valandą.
F Gerai. Monika, eik pas kitus vaikus!` },
  items: [
    { a: 4, s: `M Laba diena. Kas atsitiko?
F Girdžiu keistą garsą, kai važiuoju greitai.
M Pažiūrėsiu ratus ir variklį. Palikite man raktelius.
F Ar galėsiu pasiimti mašiną šiandien?
M Taip, po penktos.` },
    { a: 1, s: `F Ar jau laikei istorijos egzaminą?
M Dar ne, laikysiu penktadienį. Profesorius labai griežtas.
F Eime, tuoj prasidės paskaita! Kuri auditorija?
M Du šimtai dvylikta.` },
    { a: 3, s: `M Atsargiai! Užsidėkite šalmą.
F Ačiū. Kada baigsite trečią aukštą?
M Iki spalio, jeigu bus geras oras.
F O stogą?
M Stogą dengsime lapkritį.` },
    { a: 6, s: `F Man reikia kompiuterio darbui.
M Gal šis? Jis lengvas, sveria tik vieną kilogramą.
F O kokia garantija?
M Dveji metai. Ir šiandien jam taikome nuolaidą.` },
    { a: 0, s: `M Rasa, ar jau išsiuntei sutartį klientui?
F Taip, prieš valandą. Dabar ruošiu dokumentus susirinkimui.
M Puiku. Direktorė laukia mūsų antrą valandą.
F Gerai, tik pirmiausia viską atspausdinsiu.` }
  ]
},
l2: {
  ex: { q: 'Kuo dirba Jurgis?', o: ['@👨‍🍳', '@👨‍🏫', '@👨‍⚕️'], a: 0, s: `F Ar Jurgis vis dar dirba mokykloje?
M Taip, bet jis ne mokytojas.
F O kas? Gal gydytojas?
M Ne, virėjas. Jis gamina pietus trims šimtams vaikų!` },
  items: [
    { q: 'Kelintą dieną vyras pradės dirbti?', o: ['1 d.', '10 d.', '15 d.'], a: 2, s: `F Sveikiname, jūs gavote šį darbą! Ar galite pradėti nuo pirmos dienos?
M Deja, iki dešimtos dienos dar dirbu kitoje įmonėje.
F Tada nuo penkioliktos?
M Puiku, penkioliktą tikrai ateisiu.` },
    { q: 'Ką mergina studijuos?', o: ['@🎨', '@🧪', '@⚖️'], a: 1, s: `M Ką studijuosi po mokyklos? Teisę, kaip mama?
F Ne, teisė man neįdomi.
M Gal tada dailę? Tu gražiai pieši.
F Piešti man patinka, bet studijuosiu chemiją.` },
    { q: 'Ko vyrui reikia darbui?', o: ['@🖨️', '@💻', '@📱'], a: 0, s: `M Mano telefonas naujas, kompiuteris irgi geras.
F Tai ko tau dar reikia?
M Spausdintuvo. Kiekvieną dieną spausdinu daug dokumentų.` },
    { q: 'Kiek vyras uždirbs pirmą mėnesį?', o: ['1 300 €', '1 600 €', '2 000 €'], a: 1, s: `M Kiek uždirbsiu per mėnesį?
F Pirmus tris mėnesius – tūkstantį šešis šimtus eurų.
M O vėliau?
F Vėliau – du tūkstančius.` },
    { q: 'Ką kolegos padovanos Linai?', o: ['@🧣', '@💐', '@📚'], a: 0, s: `F Ką padovanosime Linai? Ji išeina į pensiją.
M Gal gėlių?
F Gėlių jai dovanos direktorius.
M Tada gal knygų? Ji mėgsta skaityti.
F Knygų ji turi daug. Geriau šiltą šaliką.
M Gerai, sutinku!` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį apie lietuvių kalbos kursus',
  s: `F Laba diena! Kalbų mokykla „Abėcėlė“. Klausau jūsų.
M Laba diena! Noriu mokytis lietuvių kalbos. Ar yra vietų vakarinėje grupėje?
F Taip. Ar jau mokėtės lietuvių kalbos?
M Truputį. Metus mokiausi vienas, internetu. Suprantu daug, bet kalbu blogai.
F Tada jums reikia ateiti ir padaryti testą. Testas trunka keturiasdešimt minučių, jis nemokamas.
M Kada galiu ateiti?
F Ketvirtadienį arba penktadienį, penktą valandą.
M Penktadienį dirbu iki vėlaus vakaro, todėl ateisiu ketvirtadienį.
F Puiku. Kursai prasidės vasario pirmą dieną.
M Kiek mokinių bus grupėje?
F Ne daugiau kaip dešimt.
M O kiek kainuoja visas kursas?
F Trys šimtai aštuoniasdešimt eurų.
M Ar knygą gausiu iš jūsų?
F Ne, knygą turite nusipirkti pats. Ji kainuoja dvidešimt du eurus.
M Gerai. O ar mokytoja kalba rusiškai?
F Taip, bet per pamokas visi kalba tik lietuviškai!`,
  ex: { q: 'Vyras nori lankyti', o: ['rytinę grupę.', 'vakarinę grupę.', 'savaitgalio grupę.'], a: 1 },
  items: [
    { q: 'Vyras mokėsi lietuvių kalbos', o: ['mokykloje.', 'su mokytoja.', 'vienas.'], a: 2 },
    { q: 'Testas trunka', o: ['40 minučių.', '60 minučių.', '90 minučių.'], a: 0 },
    { q: 'Vyras ateis daryti testo', o: ['antradienį.', 'ketvirtadienį.', 'penktadienį.'], a: 1 },
    { q: 'Vyras turės nusipirkti', o: ['kompiuterį.', 'sąsiuvinį.', 'knygą.'], a: 2 },
    { q: 'Per pamokas visi kalba', o: ['lietuviškai.', 'rusiškai.', 'angliškai.'], a: 0 }
  ]
},
l4: {
  about: 'darbo mugę', title: 'Kviečiame į darbo mugę!',
  s: `F Ieškote darbo? Ateikite į darbo mugę! Mugė vyks kovo dešimtą dieną Šiaulių arenoje. Čia rasite daugiau kaip penkiasdešimt įmonių. Jos ieško vairuotojų, slaugytojų, virėjų ir programuotojų. Vienuoliktą valandą psichologė papasakos, kaip kalbėti su direktoriumi. Fotografas nemokamai padarys jūsų nuotrauką. Turėkite pasą ir diplomą. Studentai čia gali rasti darbą vasarai. Mugė dirbs iki šeštos valandos vakaro.`,
  ex: ['Darbo mugė bus Šiaulių', 'arenoje', '.'],
  items: [
    ['Mugė vyks', ['kovo'], '10 dieną.'],
    ['Mugėje bus daugiau kaip', ['50', 'penkiasdešimt'], 'įmonių.'],
    ['Psichologė kalbės', ['vienuoliktą', '11'], 'valandą.'],
    ['Reikia turėti pasą ir', ['diplomą'], '.'],
    ['Studentai gali rasti darbą', ['vasarai'], '.']
  ]
},
r1: {
  ex: { q: 'Kur jūs dirbate?', o: ['Banke.', 'Nuo aštuntos.', 'Su kolegomis.'], a: 0 },
  items: [
    { q: 'Kokia jūsų profesija?', o: ['Aš inžinierius.', 'Didelėje įmonėje.', 'Nuo pirmadienio.'], a: 0 },
    { q: 'Kada baigėte mokyklą?', o: ['Minske.', 'Labai gerai.', 'Prieš dešimt metų.'], a: 2 },
    { q: 'Kiek laiko trunka paskaita?', o: ['Pirmą valandą.', 'Pusantros valandos.', 'Antrame aukšte.'], a: 1 },
    { q: 'Ar galite pakartoti?', o: ['Taip, kasdien.', 'Žinoma, klausykite.', 'Ne, nežinau.'], a: 1 },
    { q: 'Kodėl vėluojate?', o: ['Devintą valandą.', 'Į darbą.', 'Nes neatvažiavo autobusas.'], a: 2 },
    { q: 'Su kuo kalbėjote telefonu?', o: ['Su klientu.', 'Apie darbą.', 'Lietuviškai.'], a: 0 }
  ]
},
r2: {
  words: ['Mokytojas', 'Kirpėja', 'Programuotojas', 'Ūkininkas', 'Vertėja', 'Gaisrininkas', 'Buhalterė'],
  desc: ['Jis augina daržoves ir laiko karves.', 'Ji skaičiuoja įmonės pinigus.', 'Jis gesina ugnį ir padeda žmonėms.', 'Jis dirba su vaikais klasėje.', 'Ji tvarko žmonių plaukus.', 'Jis taiso automobilius.', 'Ji padeda žmonėms, kurie kalba skirtingomis kalbomis.', 'Jis visą dieną rašo kodą kompiuteriu.'],
  a: [3, 4, 7, 0, 6, 2, 1]
},
r3: {
  A: { icon: '🍽️', title: 'IEŠKOME PADAVĖJO (-OS)', rows: [['Darbo vieta', 'kavinė Palangoje, prie jūros'], ['Laikas', 'birželis–rugpjūtis'], ['Atlyginimas', '1 200 Eur per mėnesį'], ['Darbo valandos', '12–22 val.'], ['Darbo dienos', 'ketvirtadienis–pirmadienis'], ['Patirtis', 'nereikalinga'], ['Kambarys', 'duodame nemokamai']] },
  B: { icon: '🚚', title: 'IEŠKOME VAIRUOTOJO (-OS)', rows: [['Darbo vieta', 'duonos kepykla Vilniuje'], ['Laikas', 'visus metus'], ['Atlyginimas', '1 700 Eur per mėnesį'], ['Darbo valandos', '4–12 val.'], ['Darbo dienos', 'pirmadienis–penktadienis'], ['Patirtis', '2 metai'], ['Kambarys', 'nėra']] },
  cols: ['Padavėjas', 'Vairuotojas'],
  ex: ['Kuris darbas yra prie jūros?', 0],
  items: [['Kur galima daugiau uždirbti?', 1], ['Kuris darbas yra tik vasarą?', 0], ['Kur reikia labai anksti keltis?', 1], ['Kur gali dirbti žmogus be patirties?', 0], ['Kur nereikia ieškoti, kur gyventi?', 0], ['Kur nereikia dirbti šeštadienį?', 1]]
},
r4: {
  signs: ['Tik darbuotojams', 'Vyksta egzaminas. Tylos!', 'Reikalingas kirpėjas', 'Susirinkimas bus ne 13 val., o 15 val.', 'Puodelius plaukite patys', 'Mokinių atostogos: birželis–rugpjūtis'],
  desc: ['Vasarą pamokų nėra.', 'Čia siūlo darbą.', 'Čia galima pigiau papietauti.', 'Kolegos susitiks vėliau.', 'Kiti žmonės čia eiti negali.', 'Išgėrėte kavos – sutvarkykite indus.', 'Negalima garsiai kalbėti.'],
  a: [4, 6, 1, 3, 5, 0]
},
r5: {
  from: 'draugo Rimanto',
  text: `Labas, Kristina,
turiu gerų naujienų: aš {0} naują darbą!

Dabar aš {1} mažoje reklamos įmonėje. Mano kolegos labai draugiški. Pirmą dieną jie {2} man visą biurą. Kiekvieną rytą mes visi kartu {3} kavą ir kalbamės.

Kitą mėnesį mūsų vadovė {4} į Berlyną, į konferenciją. Rudenį aš taip pat {5} mokytis vokiečių kalbos.

O kaip tavo studijos? Ar tu jau {6} visus egzaminus? Gal šeštadienį mes {7} kavinėje ir tu man viską papasakosi?

Iki!
Rimantas`,
  gaps: [[['gavau', 'gavai', 'gavo'], 0, 'aš → gavau'], [['dirba', 'dirbu', 'dirbi'], 1, 'aš → dirbu'], [['parodžiau', 'parodėte', 'parodė'], 2, 'jie → parodė'], [['geriame', 'geriu', 'geria'], 0, 'mes → geriame'], [['skrisiu', 'skrisi', 'skris'], 2, 'vadovė (ji) → skris'], [['pradėsiu', 'pradėsi', 'pradės'], 0, 'aš → pradėsiu'], [['išlaikiau', 'išlaikei', 'išlaikė'], 1, 'tu → išlaikei'], [['susitiksiu', 'susitiksi', 'susitiksime'], 2, 'mes → susitiksime']]
},
r6: {
  s: [['Nojus', 'Juste, ar tu šiandien biure?'], ['Justė', 'Ne, aš dirbu namie. Į biurą važiuoju tik pirmadieniais ir trečiadieniais.'], ['Nojus', 'Gera tau! O mūsų direktorius sako, kad visi turi dirbti biure kasdien.'], ['Justė', 'Namie irgi ne visada lengva. Sūnus nori žaisti, kaimynai klausosi muzikos...'], ['Nojus', 'O kur tu dirbi? Ar turi atskirą kambarį?'], ['Justė', 'Neturiu. Dirbu virtuvėje, prie lango. Bet kava visada šalia!'], ['Nojus', 'Aš į darbą važiuoju beveik valandą. Autobuse klausausi vokiečių kalbos pamokų.'], ['Justė', 'Puiku! Kam tau reikia vokiečių kalbos?'], ['Nojus', 'Vasarą važiuosiu dirbti į Austriją, į viešbutį.']],
  ex: ['Justė šiandien dirba biure.', false],
  items: [['Justė važiuoja į biurą du kartus per savaitę.', true], ['Nojus kartais dirba namie.', false], ['Justė turi vaiką.', true], ['Justė dirba svetainėje.', false], ['Nojus mokosi kalbos, nes nori dirbti Austrijoje.', true]]
},
r7: {
  about: 'kalbų mokymąsi', title: 'Kaip išmokti naują kalbą?',
  p: ['Ar galima išmokti naują kalbą, kai žmogui jau 40 arba 60 metų? Žinoma! Suaugę žmonės mokosi lėčiau negu vaikai, bet jie geriau supranta gramatiką.', 'Svarbiausia – mokytis kasdien. Geriau 20 minučių kiekvieną dieną negu trys valandos sekmadienį. Naujus žodžius rašykite ant mažų lapelių ir klijuokite namuose: ant šaldytuvo, ant durų, ant veidrodžio.', 'Nebijokite klaidų. Klaidas daro visi. Kalbėkite parduotuvėje, autobuse, su kaimynais. Jeigu nesuprantate, paprašykite žmogaus kalbėti lėčiau.', 'Mokytis padeda ir muzika. Dainose žodžiai kartojasi, todėl juos lengva prisiminti. Filmus žiūrėkite su titrais, bet ne savo gimtąja kalba, o ta kalba, kurios mokotės.', 'Ir dar: raskite draugą, kuris mokosi kartu. Dviese mokytis linksmiau.'],
  ex: { q: 'Vaikai mokosi kalbos', o: ['lėčiau negu suaugę žmonės.', 'greičiau negu suaugę žmonės.', 'tik mokykloje.'], a: 1 },
  items: [
    { q: 'Suaugę žmonės geriau supranta', o: ['gramatiką.', 'dainas.', 'filmus.'], a: 0 },
    { q: 'Geriausia mokytis', o: ['tik sekmadieniais.', 'tris valandas per dieną.', 'kasdien po truputį.'], a: 2 },
    { q: 'Jeigu ko nors nesuprantate, prašykite žmogaus', o: ['viską parašyti.', 'kalbėti lėčiau.', 'kalbėti angliškai.'], a: 1 },
    { q: 'Žodžius iš dainų lengva prisiminti, nes jie', o: ['trumpi.', 'gražūs.', 'kartojasi.'], a: 2 },
    { q: 'Filmų titrai turi būti', o: ['kalba, kurios mokotės.', 'jūsų gimtąja kalba.', 'dviem kalbomis.'], a: 0 }
  ]
},
w1: {
  icon: '📷', ad: ['Fotografijos mokykla „Kadras“ kviečia mokytis!', 'Vakariniai kursai suaugusiesiems, spalis–gruodis.', 'Mokinio anketa: kadras.lt'], title: 'MOKINIO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kuo jūs dirbate?', 'Ką ir kur studijavote?', 'Ar turite fotoaparatą?', 'Ką mėgstate fotografuoti?', 'Kada jums patogu lankyti pamokas?'],
  model: ['Ivanas Petrovas.', 'Dirbu vadybininku kompiuterių įmonėje.', 'Studijavau ekonomiką Minsko universitete.', 'Taip, turiu seną, bet gerą fotoaparatą.', 'Mėgstu fotografuoti gamtą ir savo dukrą.', 'Man patogu antradieniais ir ketvirtadieniais po darbo.']
},
w2: {
  task: 'Jūs ieškote darbo.', what: 'skelbimą',
  bullets: ['kokio darbo ieškote;', 'ką mokate ir kokią patirtį turite;', 'kaip ir kada galima jums paskambinti.'],
  model: 'Ieškau vairuotojo darbo Vilniuje. Turiu B kategorijos pažymėjimą ir penkerių metų patirtį. Moku rusų, anglų ir lietuvių kalbas. Galiu dirbti savaitgaliais. Skambinkite telefonu +37061234567 nuo 9 iki 18 valandos. Ivanas'
},
s1: ['Kur ir kuo jūs dirbate?', 'Kada prasideda ir baigiasi jūsų darbo diena?', 'Kas jums patinka jūsų darbe, o kas nepatinka?', 'Kur mokėtės po mokyklos?', 'Kodėl mokotės lietuvių kalbos?'],
s2: { pics: ['P07', 'P02'], topic: 'darbus namuose', q: ['Kokius darbus darote namuose?', 'Kas jūsų šeimoje tvarko namus?', 'Ar jums patinka dirbti sode? Kodėl?'], ask: ['Ar jūs mėgstate gaminti maistą?', 'Kada jūs tvarkote namus?'] },
s3: {
  icon: '🎤', about: 'paskaitą',
  ad: ['Nemokama paskaita „Kaip rasti gerą darbą?“', 'Paskaitą skaitys psichologė Eglė Rimkutė.', 'Ketvirtadienį, sausio 28 d., 18 val.', 'Vieta – miesto biblioteka, Knygų g. 5, Panevėžys.', 'Vietų skaičius – 40. Po paskaitos – kava!', 'Registracija el. paštu: paskaita@biblioteka.lt'],
  q: ['Apie ką bus paskaita?', 'Kas skaitys paskaitą?', 'Kada vyks paskaita?', 'Kur ji vyks?', 'Kiek žmonių gali ateiti?'],
  a: ['Paskaita bus apie tai, kaip rasti gerą darbą.', 'Paskaitą skaitys psichologė Eglė Rimkutė.', 'Paskaita vyks ketvirtadienį, sausio dvidešimt aštuntą dieną, šeštą valandą vakaro.', 'Ji vyks Panevėžyje, miesto bibliotekoje.', 'Gali ateiti keturiasdešimt žmonių.']
},
lex: [['variklis', 'двигатель'], ['griežtas', 'строгий'], ['šalmas', 'каска, шлем'], ['stogas', 'крыша'], ['sutartis', 'договор'], ['spausdintuvas', 'принтер'], ['uždirbti', 'заработать'], ['atlyginimas', 'зарплата'], ['patirtis', 'опыт'], ['vertėja', 'переводчица'], ['gaisrininkas', 'пожарный'], ['klijuoti', 'клеить']]
});
