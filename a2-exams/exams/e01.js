EXAMS.push({
n: 1, icon: '🏠', title: 'Namai ir kaimynai',
l1: {
  places: ['baldų parduotuvėje', 'banke', 'laiptinėje', 'virtuvėje', 'pašte', 'bibliotekoje', 'autobuse'],
  ex: { a: 2, s: `F Labas vakaras! Ar jūs mūsų naujas kaimynas?
M Labas vakaras! Taip, aš dabar gyvenu trečiame aukšte, šeštame bute.
F Labai malonu. Aš gyvenu antrame aukšte. Deja, liftas šiandien neveikia.
M Nieko tokio, lipsiu laiptais.` },
  items: [
    { a: 4, s: `M Laba diena. Noriu išsiųsti šį siuntinį į Kauną.
F Prašom padėti jį ant svarstyklių. Du kilogramai.
M Kada jis bus Kaune?
F Poryt. Čia parašykite adresą ir telefono numerį.` },
    { a: 0, s: `F Gražus stalas! Ar jis medinis?
M Taip, medinis. Prie jo patogiai sėdi šeši žmonės.
F O kėdės? Ar jos kainuoja atskirai?
M Taip, viena kėdė kainuoja keturiasdešimt eurų. Viską galime atvežti į namus.` },
    { a: 6, s: `F Atsiprašau, ar čia laisva vieta?
M Taip, prašom sėstis.
F Ačiū. Gal žinote, kiek stotelių iki turgaus?
M Dvi. Išlipti reikia prie tilto.` },
    { a: 3, s: `M Kas čia taip skaniai kvepia?
F Kepu obuolių pyragą. Paduok man, prašau, cukraus.
M Kur jis? Šaldytuve?
F Ne, spintelėje, šalia druskos. Ir įjunk virdulį, gersime arbatos.` },
    { a: 1, s: `F Laba diena. Kuo galiu padėti?
M Noriu atidaryti sąskaitą ir gauti kortelę.
F Gerai. Ar turite pasą?
M Taip, prašom. Dar noriu padėti į sąskaitą tris šimtus eurų.` }
  ]
},
l2: {
  ex: { q: 'Ką vyras pirks namams?', o: ['@🛋️', '@🛏️', '@🪑'], a: 1, s: `F Ar jau nusipirkai sofą?
M Ne, sofą turiu. Man reikia naujos lovos, nes senoji labai nepatogi.
F O kėdžių nereikia?
M Ne, kėdes man davė brolis.` },
  items: [
    { q: 'Kelintame aukšte gyvena Rasa?', o: ['2', '5', '7'], a: 2, s: `M Rasa, aš jau prie tavo namo. Kelintas aukštas?
F Septintas. Mano butas dvidešimt penktas.
M Ar liftas veikia?
F Taip. Tik nevažiuok į penktą, kaip praeitą kartą!` },
    { q: 'Koks gyvūnas gyvena pas kaimynę?', o: ['@🦜', '@🐶', '@🐱'], a: 0, s: `M Vakar pas kaimynę kažkas labai garsiai kalbėjo. Ar ji turėjo svečių?
F Ne, svečių nebuvo. Ji turi papūgą!
M Tikrai? Maniau, kad ji turi katę.
F Katę ji turėjo anksčiau. Dabar katė gyvena kaime, pas jos mamą.` },
    { q: 'Kiek kainuoja buto nuoma per mėnesį?', o: ['450 €', '540 €', '650 €'], a: 1, s: `M Laba diena, skambinu dėl buto. Kiek jis kainuoja per mėnesį?
F Penkis šimtus keturiasdešimt eurų.
M Internete mačiau kitą kainą: keturi šimtai penkiasdešimt.
F Tai sena kaina. Dabar bute yra nauji baldai.` },
    { q: 'Ką šeima darys sekmadienį?', o: ['@🌷', '@🧹', '@🖌️'], a: 0, s: `M Gal sekmadienį tvarkome kambarius?
F Kambarius sutvarkysime šeštadienį. Sekmadienį bus gražus oras, todėl sodinsime gėles balkone.
M O kada dažysime sienas?
F Sienas dažysime vasarą, per atostogas.` },
    { q: 'Ko vyras neranda?', o: ['@🔑', '@👓', '@📱'], a: 1, s: `M Ar nematei mano akinių?
F Gal jie ant stalo, šalia telefono?
M Ne, ten tik telefonas ir raktai.
F Pažiūrėk vonioje. Vakar ten skaitei laikraštį!` }
  ]
},
l3: {
  about: 'vyro ir moters pokalbį apie persikraustymą į naują butą',
  s: `M Laba diena! Ar čia firma „Greitas ratas“? Man reikia pagalbos: persikraustau į naują butą.
F Laba diena! Taip, mes galime padėti. Iš kur ir į kur persikraustote?
M Dabar gyvenu Šiauliuose, o naujas butas yra Panevėžyje.
F Supratau. Kada norite važiuoti?
M Balandžio dvyliktą dieną.
F Dvyliktą mes jau neturime laiko. Galime atvažiuoti vienuoliktą arba keturioliktą.
M Tada geriau keturioliktą, nes vienuoliktą aš dar dirbu.
F Gerai. Ar turite daug baldų?
M Ne, butas mažas. Turiu sofą, lovą, du stalus ir šaldytuvą. Spintos nevešiu, ją paliksiu draugui.
F O kiek dėžių?
M Apie dvidešimt. Beveik visose yra knygos!
F Oi, knygos sunkios! Tada atvažiuos trys darbininkai. Kaina – du šimtai dvidešimt eurų.
M Brangu! O jeigu bus tik du darbininkai? Man padės brolis.
F Tada šimtas aštuoniasdešimt eurų.
M Puiku. Kelintą valandą atvažiuosite?
F Devintą ryto. Prašom viską sudėti į dėžes iš vakaro.
M Gerai. Ačiū!`,
  ex: { q: 'Vyras dabar gyvena', o: ['Panevėžyje.', 'Šiauliuose.', 'Vilniuje.'], a: 1 },
  items: [
    { q: 'Vyras persikraustys balandžio', o: ['11 d.', '12 d.', '14 d.'], a: 2 },
    { q: 'Vyras neveš', o: ['šaldytuvo.', 'spintos.', 'sofos.'], a: 1 },
    { q: 'Beveik visose dėžėse yra', o: ['knygos.', 'drabužiai.', 'indai.'], a: 0 },
    { q: 'Vyrui padės', o: ['draugas.', 'sesuo.', 'brolis.'], a: 2 },
    { q: 'Vyras mokės', o: ['180 eurų.', '200 eurų.', '220 eurų.'], a: 0 }
  ]
},
l4: {
  about: 'kaimynų šventę', title: 'Kviečiame į kaimynų šventę!',
  s: `F Mieli kaimynai! Kviečiame visus į kaimynų šventę mūsų kieme. Šventė vyks gegužės trisdešimtą dieną. Pradžia – ketvirtą valandą po pietų. Pirmiausia bus vaikų koncertas, o vėliau – žaidimai ir šokiai. Kiekvieną šeimą prašome atsinešti pyragą arba kitą skanų patiekalą. Arbatos ir sulčių nupirks kaimynas Jonas. Jeigu lis, susitiksime mokyklos salėje. Laukiame visų!`,
  ex: ['Šventė vyks mūsų', 'kieme', '.'],
  items: [
    ['Šventė bus gegužės', ['30', 'trisdešimtą'], 'dieną.'],
    ['Šventė prasidės', ['ketvirtą', '4', '16'], 'valandą.'],
    ['Pirmiausia bus vaikų', ['koncertas'], '.'],
    ['Kiekviena šeima atsineš', ['pyragą'], 'arba kitą patiekalą.'],
    ['Jeigu lis, šventė bus mokyklos', ['salėje'], '.']
  ]
},
r1: {
  ex: { q: 'Ar čia gyvena ponia Rūta?', o: ['Taip, antrame aukšte.', 'Taip, ji graži.', 'Ne, ryte.'], a: 0 },
  items: [
    { q: 'Kiek kambarių yra jūsų bute?', o: ['Trečiame aukšte.', 'Trys.', 'Trečią valandą.'], a: 1 },
    { q: 'Kur stovi lova?', o: ['Prie lango.', 'Labai patogi.', 'Vakare.'], a: 0 },
    { q: 'Ar galima užeiti?', o: ['Taip, sekmadienį buvau.', 'Nėra už ką.', 'Prašom, užeikite!'], a: 2 },
    { q: 'Kieno tai raktai?', o: ['Ant stalo.', 'Mano.', 'Du.'], a: 1 },
    { q: 'Kada tvarkysite butą?', o: ['Šeštadienį.', 'Su žmona.', 'Vonioje.'], a: 0 },
    { q: 'Atsiprašau už triukšmą.', o: ['Ačiū, ir jums.', 'Iki pasimatymo!', 'Nieko tokio.'], a: 2 }
  ]
},
r2: {
  words: ['Svetainė', 'Miegamasis', 'Balkonas', 'Šaldytuvas', 'Spinta', 'Raktas', 'Kaimynas'],
  desc: ['Jame laikome pieną, sūrį ir mėsą.', 'Čia šeima žiūri televizorių ir priima svečius.', 'Čia mes miegame.', 'Joje kabo drabužiai.', 'Šis žmogus gyvena šalia mūsų.', 'Čia plauname rankas ir maudomės.', 'Juo atrakiname duris.', 'Čia galima sėdėti lauke ir auginti gėles.'],
  a: [1, 2, 7, 0, 3, 6, 4]
},
r3: {
  A: { icon: '🏡', title: 'PARDUODAMAS NAMAS MIESTE', rows: [['Kaina', '185 000 Eur'], ['Kambarių skaičius', '4'], ['Plotas', '90 m²'], ['Aukštų skaičius', '2'], ['Metai', '2019'], ['Garažas', 'yra'], ['Autobusų stotelė', '100 m']] },
  B: { icon: '🌳', title: 'PARDUODAMAS NAMAS KAIME', rows: [['Kaina', '62 000 Eur'], ['Kambarių skaičius', '5'], ['Plotas', '120 m²'], ['Aukštų skaičius', '1'], ['Metai', '1985'], ['Garažas', 'nėra'], ['Sodas', 'yra (10 obelų)'], ['Autobusų stotelė', '3 km']] },
  cols: ['Namas mieste', 'Namas kaime'],
  ex: ['Kuris namas yra naujesnis?', 0],
  items: [['Kuris namas yra pigesnis?', 1], ['Kuriame name reikia lipti laiptais?', 0], ['Kuriame name yra daugiau kambarių?', 1], ['Kur automobilis gali stovėti po stogu?', 0], ['Kur rudenį galima skinti savo obuolius?', 1], ['Iš kurio namo patogiau važiuoti autobusu?', 0]]
},
r4: {
  signs: ['Stumti', 'Liftas neveikia', 'Kieme piktas šuo!', 'Šiukšlių nemesti!', 'Dažyta!', 'Parduodama'],
  desc: ['Šį namą arba butą galima pirkti.', 'Reikia lipti laiptais.', 'Čia gyvena pavojingas gyvūnas.', 'Taip reikia atidaryti duris.', 'Popierius ir butelius palikite kitur.', 'Nesėskite ir nelieskite rankomis.', 'Čia galima palikti dviratį.'],
  a: [3, 1, 2, 4, 5, 0]
},
r5: {
  from: 'draugės Eglės',
  text: `Labas, Jonai,
kaip tau sekasi?

Praėjusį mėnesį mes su vyru {0} naują butą. Butas nedidelis, bet labai šviesus. Dabar aš kiekvieną vakarą {1} kambarius. Mano vyras Mantas mėgsta dirbti rankomis, todėl jis vakar visą dieną {2} virtuvės spintelę.

Kitą šeštadienį mes {3} svetainės sienas. Dar neturime sofos, todėl svečiai kol kas {4} ant pagalvių!

Mūsų kaimynai labai malonūs. Vakar kaimynė {5} mums obuolių iš savo sodo.

O kaip tu gyveni? Ar jau {6} naują darbą? Kada tu {7} pas mus į svečius?

Lauksiu tavo atsakymo.
Iki!
Eglė`,
  gaps: [[['nusipirkau', 'nusipirkome', 'nusipirko'], 1, 'mes → nusipirkome'], [['tvarkau', 'tvarkai', 'tvarko'], 0, 'aš → tvarkau'], [['taisiau', 'taisei', 'taisė'], 2, 'jis → taisė'], [['dažysiu', 'dažysime', 'dažys'], 1, 'mes → dažysime'], [['sėdžiu', 'sėdime', 'sėdi'], 2, 'svečiai (jie) → sėdi'], [['atnešė', 'atnešei', 'atnešiau'], 0, 'kaimynė (ji) → atnešė'], [['radau', 'radai', 'rado'], 1, 'tu → radai'], [['atvažiuosiu', 'atvažiuosi', 'atvažiuos'], 1, 'tu → atvažiuosi']]
},
r6: {
  s: [['Darius', 'Labas, Laura! Kodėl tu tokia pavargusi?'], ['Laura', 'Blogai miegojau. Naujas kaimynas visą naktį grojo būgnais.'], ['Darius', 'Būgnais? Naktį? Ar kalbėjai su juo?'], ['Laura', 'Taip, šįryt. Jis labai atsiprašė. Jo vardas Simonas, jis studijuoja muziką.'], ['Darius', 'Ir ką dabar darysite?'], ['Laura', 'Susitarėme, kad jis gros tik dieną, iki aštuntos valandos vakaro. Jis pakvietė mane į savo koncertą penktadienį.'], ['Darius', 'Puiku! O mano kaimynė labai tyli. Jai aštuoniasdešimt metų. Kartais aš nuperku jai vaistų ir duonos.'], ['Laura', 'Tu geras kaimynas! O ką daro ji?'], ['Darius', 'Ji kepa man pyragus. Geriausius visame name!']],
  ex: ['Laura gerai miegojo.', false],
  items: [['Laura jau kalbėjo su kaimynu.', true], ['Simonas dirba mokytoju.', false], ['Simonas galės groti dešimtą valandą vakaro.', false], ['Dariaus kaimynė yra sena moteris.', true], ['Darius kepa kaimynei pyragus.', false]]
},
r7: {
  about: 'namų tvarkymą', title: 'Kaip greitai sutvarkyti namus?',
  p: ['Daug žmonių nemėgsta tvarkyti namų, nes galvoja, kad tam reikia visos dienos. Tai netiesa. Jeigu kasdien tvarkysitės tik 15 minučių, namai visada bus švarūs.', 'Pirma taisyklė – kiekvienas daiktas turi savo vietą. Raktai kabo prie durų, knygos stovi lentynoje, o žaislai guli dėžėje. Tada nereikia nieko ilgai ieškoti.', 'Antra taisyklė – tvarkykite ne visą butą, o vieną kambarį per dieną. Pavyzdžiui, pirmadienį – virtuvę, antradienį – vonią, trečiadienį – miegamąjį. Savaitgalį ilsėkitės!', 'Trečia taisyklė – namus tvarko visa šeima. Maži vaikai gali sudėti žaislus, o didesni – išplauti indus arba išnešti šiukšles.', 'Nepirkite daug brangių priemonių. Langus ir veidrodžius gerai valo paprastas vanduo su actu. Ir dar vienas patarimas: klausykitės linksmos muzikos. Su muzika darbas eina greičiau.'],
  ex: { q: 'Daug žmonių galvoja, kad tvarkyti namus', o: ['labai įdomu.', 'reikia visą dieną.', 'reikia kartą per mėnesį.'], a: 1 },
  items: [
    { q: 'Kasdien namus užtenka tvarkyti', o: ['15 minučių.', '50 minučių.', 'visą vakarą.'], a: 0 },
    { q: 'Kai daiktai turi savo vietą,', o: ['jų nereikia valyti.', 'jie kainuoja pigiau.', 'juos lengva rasti.'], a: 2 },
    { q: 'Savaitgalį geriausia', o: ['tvarkyti virtuvę.', 'ilsėtis.', 'plauti langus.'], a: 1 },
    { q: 'Maži vaikai gali', o: ['plauti indus.', 'sudėti žaislus.', 'išnešti šiukšles.'], a: 1 },
    { q: 'Langams valyti tinka', o: ['vanduo su actu.', 'tik brangios priemonės.', 'vanduo su druska.'], a: 0 }
  ]
},
r8: {
  title: 'Kaip atsirado liftas?',
  text: `Šiandien daug žmonių gyvena {0} namuose ir kasdien važiuoja liftu. Seniau visi lipo laiptais, o sunkius daiktus kėlė rankomis.

{1} saugų liftą sukūrė amerikietis Otisas. Žmonės bijojo važiuoti, bet jis parodė, kad liftas nekrenta. 1857 metais toks liftas pradėjo veikti vienoje Niujorko {2}. Iki {3} aukšto žmonės jau galėjo važiuoti, o ne lipti.

Dabar liftai yra daug {4}. Jie labai padeda {5} žmonėms ir šeimoms, {6} turi mažų vaikų. Bet gydytojai sako, kad lipti laiptais sveika. Jeigu galite, kartais lipkite laiptais!`,
  gaps: [[['aukštuose', 'aukšti', 'aukštų'], 0, 'kokiuose namuose? → aukštuose'], [['Pirmam', 'Pirmą', 'Pirmo'], 1, 'sukūrė kokį liftą? → pirmą'], [['parduotuvė', 'parduotuvės', 'parduotuvėje'], 2, 'kur? → vienoje parduotuvėje'], [['penkto', 'penktas', 'penktą'], 0, 'iki ko? → iki penkto aukšto'], [['greitesnius', 'greitesni', 'greitesnių'], 1, 'liftai yra kokie? → greitesni'], [['seni', 'senus', 'seniems'], 2, 'padeda kam? → seniems žmonėms'], [['kurias', 'kurios', 'kurių'], 1, 'šeimos turi vaikų → kurios']]
},
w1: {
  icon: '🧰', ad: ['Meistras į jūsų namus!', 'Taisome baldus, duris, lempas ir skalbimo mašinas.', 'Užsakymo anketa: meistras-namuose.lt'], title: 'UŽSAKYMO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Koks jūsų adresas?', 'Kas sugedo jūsų namuose?', 'Kada tai atsitiko?', 'Kada meistras gali atvažiuoti?', 'Koks jūsų telefono numeris?'],
  model: ['Ivanas Petrovas.', 'Mano adresas – Antakalnio gatvė 20–12, Vilnius.', 'Sugedo skalbimo mašina ir virtuvės durys.', 'Tai atsitiko vakar vakare.', 'Meistras gali atvažiuoti trečiadienį po penktos valandos.', 'Mano telefono numeris – +37061234567.']
},
w2: {
  task: 'Jūs norite parduoti sofą.', what: 'skelbimą',
  bullets: ['kokia yra sofa;', 'kiek ji kainuoja;', 'kur ir kada galima ją pamatyti.'],
  model: 'Parduodu didelę pilką sofą. Ji patogi ir beveik nauja. Kaina – 120 eurų. Sofą galima pamatyti Antakalnio gatvėje darbo dienomis po šeštos valandos. Skambinkite telefonu +37061234567. Ivanas'
},
// Papildomos užduotys
l5: {
  about: 'kaimynų darbus kieme', q: 'Ką kas darys?',
  who: ['Rimas', 'Daiva', 'Petras', 'Lukas', 'Zita', 'Ona'],
  opts: ['dažys suolą', 'plaus langus', 'tvarkys rūsį', 'pjaus žolę', 'virs sriubą', 'taisys duris', 'sodins gėles'], a: [3, 1, 5, 0, 4, 6],
  s: `F Rimai, šeštadienį visi kaimynai tvarkys kiemą ir namą. Reikia nuspręsti, ką kas darys.
M Gerai. Aš galiu pjauti žolę, kaip ir pernai.
F Puiku. O aš norėčiau sodinti gėles.
M Daiva, gėles visada sodina ponia Ona. Ji jau nupirko tulpių.
F Tiesa, pamiršau. Tada aš plausiu laiptinės langus.
M Labai gerai, jie tikrai nešvarūs. O Petras? Gal jis dažys suolą?
F Petras nemėgsta dažyti. Bet jis geras meistras, todėl gali pataisyti lauko duris.
M Taip, durys jau visą mėnesį blogai užsidaro. O suolą tada dažys Lukas.
F Lukas? Jam tik penkiolika metų!
M Na ir kas? Suolas nedidelis. Vakar Lukas pats manęs paklausė, ar gali jį dažyti.
F Gerai. O ką darys Zita? Jai skauda nugarą, sunkiai dirbti ji negali.
M Zita labai skaniai gamina. Gal ji išvirs visiems sriubos?
F Puiki mintis! Po darbo visi norės valgyti.
M O kas sutvarkys rūsį?
F Rūsį tvarkysime kitą mėnesį. Šeštadienį neturėsime tiek laiko.
M Sutinku. Parašysiu visiems žinutę.`
},
l6: {
  about: 'radijo pokalbį apie labai mažą namą',
  ex: ['Mindaugas gyvena mažame name.', 1],
  items: [
    ['Mindaugui namą statyti padėjo tėvas.', 1],
    ['Jie statė namą dvejus metus.', 0],
    ['Mindaugo namuose yra skalbimo mašina.', 0],
    ['Už šildymą Mindaugas moka nedaug.', 1],
    ['Sode yra vietos dar vienam namui.', 1]
  ],
  s: `F Laba diena! Šiandien mūsų svečias – Mindaugas. Jis gyvena labai mažame name. Mindaugai, ar tikrai jis toks mažas?
M Laba diena. Taip, tik dvidešimt penki kvadratiniai metrai. Namą pastačiau pats, man padėjo tėvas.
F Ar ilgai statėte?
M Vieną vasarą. Pradėjome gegužę, o rugpjūtį aš jau gyvenau naujame name.
F Ar jums užtenka vietos?
M Man vienam užtenka. Turiu lovą, stalą ir mažą virtuvę. Tik skalbimo mašinos neturiu, drabužius skalbiu pas seserį.
F O kaip žiemą? Ar nešalta?
M Ne, mažame name greitai pasidaro šilta. Už šildymą per mėnesį moku tik dvidešimt eurų.
F O jeigu kada nors turėsite šeimą?
M Tada šalia pastatysiu antrą namą! Vietos sode daug.`
},
r9: {
  l: [
    'Sveikas, Mariau,\nšeštadienį persikraustau į {0} butą. Baldai sunkūs, {1} man reikia pagalbos. Ar gali atvažiuoti dešimtą valandą {2} savo dideliu automobiliu? Po darbo visi valgysime picą!\nAsta',
    'Labas, Asta,\nžinoma, {3} galiu! Atvažiuosiu ne dešimtą, o vienuoliktą, {4} ryte turiu eiti {5} gydytoją. Parašyk {6} savo naują adresą.\nIki šeštadienio!\nMarius'
  ],
  cards: ['naują', 'todėl', 'su', 'kad', 'nes', 'pas', 'man', 'prie', 'mane'],
  why: ['baldai sunkūs → todėl reikia pagalbos', 'atvažiuoti su kuo? → su automobiliu', 'žinoma, kad galiu', 'kodėl vienuoliktą? → nes ryte turiu eiti', 'eiti pas ką? → pas gydytoją', 'parašyk kam? → man']
},
r10: {
  ask: 'Ką moteris sako vyrui?', who: ['Vyras', 'Moteris'],
  q: [
    'Laba diena. Skambinu dėl buto nuomos. Ar butas dar laisvas?',
    'Geriau rytoj. Kelintą valandą galiu ateiti?',
    'Tinka. O ar bute yra baldų?',
    'Stalą aš turiu. Dar noriu paklausti: turiu šunį. Ar tai ne problema?',
    'Jis labai ramus. O kur galiu palikti automobilį?',
    'Puiku. Koks tikslus namo adresas?',
    'Gerai, ačiū. Iki rytojaus!'
  ],
  opts: [
    'Jeigu jis mažas ir tylus – ne. Kaimynai nemėgsta triukšmo.',
    'Po darbo, apie šeštą. Ar jums tinka?',
    'Ne, vonios nėra, tik dušas.',
    'Laba diena. Taip, laisvas. Galite jį pamatyti šiandien arba rytoj.',
    'Liepų gatvė devyni. Kai ateisite, paskambinkite – aš atidarysiu duris.',
    'Virtuvėje yra viskas, o kambaryje – tik lova ir spinta. Stalą reikės nusipirkti.',
    'Kieme vietos nedaug, bet gatvėje galima stovėti nemokamai.'
  ],
  a: [3, 1, 5, 0, 6, 4]
},
r11: {
  kind: 'ad',
  t: [
    ['NUOMOJAMAS KAMBARYS', 'Nuomojame kambarį studentui arba studentei netoli universiteto. Kambaryje yra lova, stalas ir spinta. Virtuve ir vonia naudositės kartu su šeimininke. Kaina – 180 eurų per mėnesį, vanduo ir šildymas įskaičiuoti. Rūkyti bute negalima. Skambinkite po 18 val.'],
    ['NUOMOJAMAS BUTAS CENTRE', 'Vieno kambario butas naujame name, penktame aukšte. Name yra liftas. Bute – nauji baldai ir balkonas, pro langus matyti upė. Galima gyventi su katinu arba mažu šunimi. Kaina – 450 eurų per mėnesį. Butas laisvas nuo rugsėjo 1 d.'],
    ['NUOMOJAMAS NAMAS', 'Trijų kambarių namas su sodu ramioje vietoje, 8 km nuo miesto. Yra garažas ir vieta dviem automobiliams. Baldų nėra, tik virtuvėje yra viryklė ir šaldytuvas. Autobusas į miestą važiuoja kas valandą. Kaina – 600 eurų per mėnesį.']
  ],
  ex: ['Čia galima gyventi su gyvūnu.', 1],
  items: [
    ['Čia reikės nusipirkti lovą.', 2],
    ['Virtuve naudosis ne tik nuomininkas.', 0],
    ['Čia yra kur palikti automobilį.', 2],
    ['Į butą nereikia lipti laiptais.', 1],
    ['Už šildymą papildomai mokėti nereikia.', 0],
    ['Čia galima persikraustyti rudenį.', 1]
  ]
},
r12: {
  l: [
    'Labas, Viktorija,\nrašau tau {0} naujo buto! Jis nedidelis, {1} labai šviesus. Lovos dar neturiu, todėl miegu {2} sofos. Šeštadienį važiuosiu {3} baldų parduotuvę. Gal nori važiuoti kartu?\nLaurynas',
    'Sveikas, Laurynai,\nsveikinu! Žinoma, važiuosiu kartu {4} tavimi. Tik parašyk, {5} valandą susitinkame. Ar jau pažįsti savo kaimynus? Mano kaimynė, {6} gyvena antrame aukšte, kiekvieną rytą garsiai dainuoja!\nViktorija'
  ],
  gaps: [['iš'], ['bet', 'tačiau', 'užtat'], ['ant'], ['į'], ['su'], ['kelintą', 'kurią', 'kokią'], ['kuri']],
  why: ['nedidelis, bet šviesus', 'miegu kur? → ant sofos', 'važiuosiu kur? → į parduotuvę', 'kartu su kuo? → su tavimi', 'kada? → kelintą valandą', 'kaimynė, kuri gyvena antrame aukšte']
},
r13: {
  ex: { q: 'Dėmesio! Rytoj nuo 10 iki 14 val. nebus vandens.', o: ['Vandens nebus visą dieną.', 'Vandens nebus kelias valandas.', 'Vandens nėra šiandien.'], a: 1 },
  items: [
    { q: 'Mantai, raktus palikau pas kaimynę Aldoną. Ji namie iki šešių. Rasa', lead: 'Mantas turi', o: ['palikti raktus Aldonai.', 'laukti Rasos namie.', 'pasiimti raktus iš kaimynės.'], a: 2 },
    { q: 'Mieli kaimynai, šeštadienio vakarą švęsiu gimtadienį. Gali būti triukšmo. Atsiprašau! 15 butas', o: ['Kaimynas prašo tylos.', 'Šeštadienį vakare bus garsu.', 'Visus kaimynus kviečia į šventę.'], a: 1 },
    { q: 'Liftas sugedo. Meistras atvyks rytoj. Prašome eiti laiptais.', o: ['Šiandien liftu važiuoti negalima.', 'Laiptais eiti negalima.', 'Meistras jau taiso liftą.'], a: 0 },
    { q: 'Parduodu sofą. Pirkau prieš dvejus metus, labai gera. Reikia pasiimti patiems. 120 Eur', o: ['Sofa yra visai nauja.', 'Pardavėjas atveš sofą.', 'Pirkėjas turi atvažiuoti sofos.'], a: 2 },
    { q: 'Ieva, po valandos iš skalbimo mašinos išimk drabužius, prašau. Aš jau darbe. Mama', lead: 'Ieva turi', o: ['išimti drabužius.', 'nupirkti skalbimo mašiną.', 'paskambinti mamai į darbą.'], a: 0 },
    { q: 'Kieme gali stovėti tik namo gyventojų automobiliai. Svečiams – aikštelė prie parko.', o: ['Svečiai gali palikti automobilį kieme.', 'Svečių automobiliams yra kita vieta.', 'Gyventojai turi stovėti prie parko.'], a: 1 }
  ]
},
r14: {
  text: `Labas, Akvile,
pagaliau gyvenu savo name! Jis senas, todėl manęs dar {0} daug darbo. Vakar su broliu {1} svetainės sienas: dabar jos geltonos. Šaldytuvo dar neturiu, todėl maistą laikau {2}, kur šalta.
Kaimynai labai {3}: pirmą dieną jie atnešė man pyrago. Tik jų šuo naktį garsiai {4}, ir aš negaliu miegoti.
Šeštadienį kviečiu tave į svečius. Iš stoties važiuok septintu {5}, jis sustoja prie pat mano namo. Jeigu nerasi, {6} man, aš tave pasitiksiu.
Rugilė`,
  gaps: [
    [['laukia', 'žino', 'perka'], 0],
    [['skalbėme', 'dažėme', 'kepėme'], 1, 'dabar sienos geltonos → jas dažėme'],
    [['rūsyje', 'orkaitėje', 'lovoje'], 0, 'šalta yra rūsyje'],
    [['pikti', 'tušti', 'malonūs'], 2, 'atnešė pyrago → malonūs žmonės'],
    [['miega', 'loja', 'skaito'], 1, 'šuo loja'],
    [['autobusu', 'lėktuvu', 'laivu'], 0, 'važiuoti iš stoties, sustoja → autobusu'],
    [['pakalbėk', 'paklausyk', 'paskambink'], 2, 'paskambink kam? → man']
  ]
},
w3: {
  pic: 'P29', task: 'Paveikslėlyje matote savo kaimynę Ritą prekybos centre. Parašykite draugei žinutę apie ją',
  bullets: ['kur ji yra', 'su kuo ji yra', 'ką ji nusipirko', 'ką ji mėgsta'],
  model: 'Labas, Egle! Šiandien mačiau savo kaimynę Ritą. Ji buvo prekybos centre su drauge. Jos nešė daug pakelių. Rita nusipirko suknelę ir batus. Ji labai mėgsta gražius drabužius!'
},
s1: ['Ar gyvenate bute, ar name?', 'Kiek kambarių yra jūsų namuose?', 'Kas jums labiausiai patinka jūsų namuose? Kodėl?', 'Ką namuose darote jūs, o ką daro kiti šeimos nariai?', 'Ar pažįstate savo kaimynus? Papasakokite apie juos.'],
s2: { pics: ['P34', 'A14'], topic: 'namus', q: ['Koks kambarys jums patinka labiausiai? Kodėl?', 'Kokių baldų yra jūsų svetainėje?', 'Ar norėtumėte gyventi name prie miško? Kodėl?'], ask: ['Ar jūs gyvenate bute, ar name?', 'Ar jūsų namuose yra balkonas?'] },
s3: {
  icon: '🏢', about: 'naujus butus',
  ad: ['Tik šį sekmadienį!', 'Kviečiame kovo 14 d. apžiūrėti naujus butus name „Saulės kiemas“.', 'Laikas – nuo 11 iki 15 val.', 'Butų kaina – nuo 95 000 Eur.', 'Adresas: Žiedų g. 8, Kaunas.', 'Registracija internetu – sauleskiemas.lt'],
  q: ['Kada galima apžiūrėti butus?', 'Nuo kelintos iki kelintos valandos galima ateiti?', 'Kiek kainuoja pigiausias butas?', 'Kur yra šis namas?', 'Kaip reikia užsiregistruoti?'],
  a: ['Butus galima apžiūrėti sekmadienį, kovo keturioliktą dieną.', 'Galima ateiti nuo vienuoliktos iki trečios valandos.', 'Pigiausias butas kainuoja devyniasdešimt penkis tūkstančius eurų.', 'Namo adresas – Žiedų gatvė aštuoni, Kaunas.', 'Reikia užsiregistruoti internetu.']
},
lex: [['laiptinė', 'подъезд'], ['siuntinys', 'посылка'], ['svarstyklės', 'весы'], ['virdulys', 'чайник (электрический)'], ['persikraustyti', 'переезжать'], ['dėžė', 'коробка'], ['darbininkas', 'рабочий'], ['atrakinti', 'отпереть (ключом)'], ['pagalvė', 'подушка'], ['lentyna', 'полка'], ['šiukšlės', 'мусор'], ['sugesti (sugenda, sugedo)', 'сломаться']]
});
