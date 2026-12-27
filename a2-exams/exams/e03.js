EXAMS.push({
n: 3, icon: '🩺', title: 'Sveikata ir sportas',
l1: {
  places: ['vaistinėje', 'odontologo kabinete', 'baseine', 'sporto salėje', 'optikoje', 'ligoninėje', 'parke'],
  ex: { a: 2, s: `F Vanduo šiandien labai šiltas!
M Taip, dvidešimt aštuoni laipsniai. Ar plauksime iki galo?
F Palauk, užsidėsiu akinius ir kepuraitę.
M Gerai. Tik nebėk, čia slidu!` },
  items: [
    { a: 5, s: `M Kaip jaučiatės po operacijos?
F Geriau, ačiū, gydytojau. Kada galėsiu eiti namo?
M Manau, poryt. Šiandien dar gulėkite lovoje.
F O ar vyras gali mane aplankyti?
M Taip, po ketvirtos.` },
    { a: 3, s: `F Atsiprašau, ar jau baigiate? Aš irgi noriu bėgti ant šio takelio.
M Dar dvi minutės.
F Gerai, tada kol kas kilnosiu svarmenis.
M Treneris sako, kad po to reikia ir tempimo pratimų.` },
    { a: 0, s: `M Laba diena. Man skauda gerklę ir kosiu.
F Ar turite temperatūros?
M Ne, neturiu.
F Tada gerkite šias tabletes: po vieną tris kartus per dieną. Penki eurai šešiasdešimt centų.` },
    { a: 6, s: `F Oi, kiek daug žmonių šiandien bėgioja!
M Taip, oras puikus. Pasėdėkime ant suoliuko po medžiu.
F Gerai. Žiūrėk, antys plaukia prie mūsų!
M Neduok joms duonos, joms tai nesveika.` },
    { a: 1, s: `M Prašom atsisėsti ir plačiai išsižioti. Kurioje pusėje skauda?
F Dešinėje, kai geriu šaltą vandenį.
M Matau. Čia yra maža skylutė.
F Ar bus labai skaudu?
M Ne, duosiu vaistų, nieko nejausite.` }
  ]
},
l2: {
  ex: { q: 'Ką vyrui skauda?', o: ['@🦷', '@👂', '@🦵'], a: 2, s: `F Kodėl taip lėtai eini?
M Skauda koją. Vakar žaidžiau futbolą.
F Ar buvai pas gydytoją?
M Ne, buvau tik pas odontologą, bet jau seniai.` },
  items: [
    { q: 'Ką dabar lanko berniukas?', o: ['@🏊', '@⚽', '@🎾'], a: 0, s: `M Kur dabar sportuoja jūsų sūnus?
F Praėjusiais metais žaidė futbolą, bet jam nepatiko.
M Gal jis nori žaisti tenisą su mano dukra?
F Ačiū, bet jis jau lanko plaukimą. Labai patenkintas!` },
    { q: 'Kelintą valandą vyras eis pas gydytoją?', o: ['8.00', '10.00', '12.00'], a: 1, s: `M Laba diena, noriu užsiregistruoti pas gydytoją Kazlauską.
F Gydytojas laisvas rytoj, aštuntą valandą. Ar tinka?
M Ne, aštuntą vedu vaiką į darželį.
F Tada dešimtą arba dvyliktą.
M Dvyliktą jau dirbu. Prašom dešimtą.` },
    { q: 'Ko vyrui negalima valgyti?', o: ['@🍎', '@🍞', '@🍫'], a: 2, s: `F Jūsų kraujyje per daug cukraus.
M Ar man negalima valgyti vaisių?
F Vieną obuolį per dieną galima. Negalima šokolado ir saldainių.
M O duonos?
F Juodos duonos galite valgyti.` },
    { q: 'Kokia dabar vaiko temperatūra?', o: ['37,5 °C', '38,5 °C', '39,5 °C'], a: 1, s: `M Kaip Lukas? Ar temperatūra dar aukšta?
F Taip, bet jau mažesnė. Ryte buvo trisdešimt devyni su puse, o dabar – trisdešimt aštuoni su puse.
M Gerai. Duok jam daugiau arbatos.` },
    { q: 'Kaip moteris dabar keliauja į darbą?', o: ['@🚗', '@🚴‍♀️', '@🚶‍♀️'], a: 2, s: `M Tu puikiai atrodai! Ar lankai sporto klubą?
F Ne, tiesiog dabar nevažiuoju į darbą automobiliu.
M Važiuoji dviračiu?
F Ne, dviračio neturiu. Einu pėsčiomis, tris kilometrus per dieną!` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį apie bėgimo varžybas',
  s: `F Labas, Mindaugai! Girdėjau, kad bėgsi maratoną. Ar tai tiesa?
M Labas! Ne visą maratoną. Bėgsiu dešimt kilometrų.
F Vis tiek šaunu! Kada bus varžybos?
M Rugsėjo dvyliktą dieną, Vilniuje.
F Ar seniai bėgioji?
M Pradėjau prieš pusę metų. Gydytojas pasakė, kad man reikia daugiau judėti, nes visą dieną sėdžiu prie kompiuterio.
F Ar bėgioji kasdien?
M Ne, keturis kartus per savaitę, ryte prieš darbą. Keliuosi pusę šešių!
F Oi, kaip anksti! Ar bėgioji vienas?
M Ne, su savo šunimi. Jis bėga greičiau už mane!
F O kiek kainuoja dalyvauti varžybose?
M Dvidešimt penkis eurus. Už šiuos pinigus gausiu marškinėlius ir medalį.
F Gal ir man pabandyti?
M Žinoma! Yra ir trijų kilometrų bėgimas. Jis tau tiks.
F Gerai, šiandien užsiregistruosiu! Tik pirmiausia turiu nusipirkti sportinius batelius.`,
  ex: { q: 'Vyras bėgs', o: ['3 kilometrus.', '10 kilometrų.', '42 kilometrus.'], a: 1 },
  items: [
    { q: 'Varžybos bus', o: ['rugpjūčio 12 d.', 'rugsėjo 2 d.', 'rugsėjo 12 d.'], a: 2 },
    { q: 'Vyrui daugiau judėti patarė', o: ['gydytojas.', 'draugė.', 'treneris.'], a: 0 },
    { q: 'Vyras bėgioja', o: ['kiekvieną dieną.', '4 kartus per savaitę.', '2 kartus per savaitę.'], a: 1 },
    { q: 'Vyras bėgioja kartu su', o: ['kolega.', 'žmona.', 'šunimi.'], a: 2 },
    { q: 'Prieš varžybas moteris nori', o: ['nusipirkti batelius.', 'nueiti pas gydytoją.', 'pailsėti prie jūros.'], a: 0 }
  ]
},
l4: {
  about: 'sveikatos dieną poliklinikoje', title: 'Sveikatos diena poliklinikoje',
  s: `F Gerbiami pacientai! Lapkričio penktą dieną mūsų poliklinikoje vyks Sveikatos diena. Pradžia – devintą valandą ryto. Galėsite nemokamai pasimatuoti kraujospūdį ir patikrinti akis. Antrame aukšte gydytoja Inga papasakos, kaip sveikai maitintis. Vienuoliktą valandą sporto salėje bus mankšta senjorams. Prašome apsirengti patogiais drabužiais ir atsinešti rankšluostį. Vaikai gaus dovanų dantų šepetėlį. Registruotis nereikia. Būkite sveiki!`,
  ex: ['Lapkričio 5 dieną vyks', 'Sveikatos', 'diena.'],
  items: [
    ['Sveikatos diena prasidės', ['devintą', '9'], 'valandą.'],
    ['Apie sveiką maistą gydytoja kalbės', ['antrame', '2'], 'aukšte.'],
    ['Vienuoliktą valandą sporto salėje bus mankšta', ['senjorams'], '.'],
    ['Į mankštą reikia atsinešti', ['rankšluostį'], '.'],
    ['Vaikai gaus dantų', ['šepetėlį'], '.']
  ]
},
r1: {
  ex: { q: 'Sveikinu! Jūs laimėjote!', o: ['Ačiū!', 'Nieko tokio.', 'Labanakt.'], a: 0 },
  items: [
    { q: 'Kas jums atsitiko?', o: ['Susilaužiau ranką.', 'Ligoninėje.', 'Rytoj.'], a: 0 },
    { q: 'Kiek kartų per dieną gerti vaistus?', o: ['Po valgio.', 'Tris.', 'Su vandeniu.'], a: 1 },
    { q: 'Į kurį kabinetą man eiti?', o: ['Dešimtą valandą.', 'Labai skauda.', 'Į penktą.'], a: 2 },
    { q: 'Ar turite alergiją vaistams?', o: ['Ne, neturiu.', 'Taip, brangūs.', 'Vaistinėje.'], a: 0 },
    { q: 'Koks sportas jums patinka?', o: ['Du kartus.', 'Krepšinis.', 'Stadione.'], a: 1 },
    { q: 'Linkiu greitai pasveikti!', o: ['Man labai gaila.', 'Skanaus!', 'Ačiū, labai malonu.'], a: 2 }
  ]
},
r2: {
  words: ['Akiniai', 'Termometras', 'Slaugytoja', 'Stadionas', 'Vaistininkas', 'Šalikas', 'Dviratis'],
  desc: ['Jis parduoda tabletes ir duoda patarimų.', 'Juo matuojame temperatūrą.', 'Jie padeda geriau matyti.', 'Čia sportininkai bėgioja ir žaidžia futbolą.', 'Jis turi du ratus.', 'Juo valome dantis.', 'Ji padeda gydytojui ligoninėje.', 'Jis šildo kaklą žiemą.'],
  a: [2, 1, 6, 3, 0, 7, 4]
},
r3: {
  A: { icon: '🏋️', title: 'SPORTO KLUBAS „ENERGIJA“', rows: [['Kaina', '45 Eur per mėnesį'], ['Darbo laikas', 'I–VII, visą parą'], ['Vieta', 'miesto centras'], ['Kas gali lankyti', 'nuo 16 metų'], ['Rankšluostis', 'duodame nemokamai'], ['Treneris', '20 Eur už valandą'], ['Kavinė', 'nėra']] },
  B: { icon: '🏊', title: 'BASEINAS „BANGA“', rows: [['Kaina', '6 Eur už vieną kartą'], ['Darbo laikas', 'I–VI 7–21 val.'], ['Vieta', 'prie miško, 5 km nuo miesto'], ['Kas gali lankyti', 'nuo 3 metų'], ['Rankšluostis', 'reikia atsinešti'], ['Pirtis', 'yra'], ['Kavinė', 'yra']] },
  cols: ['Sporto klubas', 'Baseinas'],
  ex: ['Kur galima plaukioti?', 1],
  items: [['Kur galima sportuoti naktį?', 0], ['Kur galima ateiti su penkerių metų vaiku?', 1], ['Kur galima mokėti tik už vieną kartą?', 1], ['Kur nereikia atsinešti rankšluosčio?', 0], ['Kur po sporto galima pavalgyti?', 1], ['Kur galima sportuoti sekmadienį?', 0]]
},
r4: {
  signs: ['Registratūra', 'Skubioji pagalba', 'Gydytoja atostogauja', 'Prašome išjungti telefoną', 'Tik su receptu', 'Saugoti nuo vaikų'],
  desc: ['Negalima skambinti.', 'Padėkite vaistus aukštai, kur mažyliai jų nepaims.', 'Čia užsirašome pas gydytoją.', 'Čia galima nusipirkti sportinių batelių.', 'Be gydytojo šių vaistų nenusipirksite.', 'Čia atveža žmones, kai jiems labai blogai.', 'Šiandien ji nepriima pacientų.'],
  a: [2, 5, 6, 0, 4, 1]
},
r5: {
  from: 'draugo Domo',
  text: `Labas, Greta,
ačiū, kad vakar {0}, kaip jaučiuosi.

Praėjusią savaitę aš {1} slidėmis ir nukritau. Draugai mane iš karto {2} į ligoninę. Gydytojas apžiūrėjo mano koją ir {3}, kad ji sveika, tik kelias dienas skaudės.

Dabar aš {4} namuose ir skaitau knygas. Vakarais mes su broliu {5} šachmatais. Kol kas laimi jis!

Gydytojas sako, kad po dviejų savaičių aš vėl {6} sportuoti. O ką tu {7} savaitgalį? Gal aplankysi mane?

Iki!
Domas`,
  gaps: [[['paklausiau', 'paklausei', 'paklausė'], 1, 'tu → paklausei'], [['važiavau', 'važiavai', 'važiavo'], 0, 'aš → važiavau'], [['nuvežiau', 'nuvežėte', 'nuvežė'], 2, 'draugai (jie) → nuvežė'], [['pasakė', 'pasakiau', 'pasakei'], 0, 'gydytojas (jis) → pasakė'], [['guli', 'gulime', 'guliu'], 2, 'aš → guliu'], [['žaidžiu', 'žaidžiame', 'žaidžia'], 1, 'mes → žaidžiame'], [['galėsiu', 'galėsi', 'galės'], 0, 'aš → galėsiu'], [['veiks', 'veiksi', 'veiksiu'], 1, 'tu → veiksi']]
},
r6: {
  s: [['Andrius', 'Živile, jau trečia savaitė, kai man labai sunku užmigti.'], ['Živilė', 'Kada paprastai eini miegoti?'], ['Andrius', 'Apie pirmą valandą nakties. Prieš miegą dar žiūriu filmus telefone.'], ['Živilė', 'Tai blogai! O kiek kavos išgeri per dieną?'], ['Andrius', 'Keturis puodelius. Paskutinį – po vakarienės.'], ['Živilė', 'Tada aišku, kodėl nemiegi! Aš kavą geriu tik ryte, o vakare – žolelių arbatą.'], ['Andrius', 'O kas dar padeda?'], ['Živilė', 'Prieš miegą aš pusvalandį vaikštau su šunimi, paskui skaitau knygą. Telefoną palieku virtuvėje.'], ['Andrius', 'Šuns neturiu, bet vaikščioti galiu. Nuo šiandien pradedu!']],
  ex: ['Andrius gerai miega.', false],
  items: [['Andrius eina miegoti po vidurnakčio.', true], ['Andrius geria kavą ir vakare.', true], ['Živilė negeria kavos.', false], ['Živilės telefonas naktį yra miegamajame.', false], ['Andrius turi šunį.', false]]
},
r7: {
  about: 'vaikščiojimą', title: 'Vaikščiokite daugiau!',
  p: ['Gydytojai sako, kad kiekvienas žmogus turi daugiau judėti. Nereikia eiti į brangų sporto klubą. Geriausias ir pigiausias sportas yra vaikščiojimas. Jam nereikia nei trenerio, nei bilieto.', 'Kiek reikia vaikščioti? Suaugusiam žmogui užtenka maždaug vienos valandos per dieną. Jeigu neturite valandos, eikite tris kartus po 20 minučių.', 'Vaikščioti geriausia parke arba miške, kur oras švarus. Apsiaukite patogius batus ir pasiimkite vandens. Jeigu lyja, vaikščiokite su skėčiu!', 'Žmonės, kurie daug vaikšto, geriau miega ir rečiau serga. Jie būna linksmesni, nes gamtoje pamiršta savo problemas.', 'Kaip pradėti? Į darbą važiuokite autobusu, bet išlipkite viena stotele anksčiau. Nevažiuokite liftu, lipkite laiptais. O savaitgalį pakvieskite draugus į ilgą žygį.'],
  ex: { q: 'Pigiausias sportas yra', o: ['plaukimas.', 'tenisas.', 'vaikščiojimas.'], a: 2 },
  items: [
    { q: 'Kasdien reikia vaikščioti apie', o: ['20 minučių.', '1 valandą.', '3 valandas.'], a: 1 },
    { q: 'Geriausia vaikščioti', o: ['gamtoje.', 'sporto klube.', 'miesto centre.'], a: 0 },
    { q: 'Žmonės, kurie daug vaikšto,', o: ['dažniau serga.', 'mažiau valgo.', 'geriau miega.'], a: 2 },
    { q: 'Kai važiuojate autobusu,', o: ['nesėdėkite, stovėkite.', 'išlipkite anksčiau.', 'nepirkite bilieto.'], a: 1 },
    { q: 'Savaitgalį gera idėja', o: ['eiti į žygį su draugais.', 'ilgiau miegoti.', 'važiuoti dviračiu.'], a: 0 }
  ]
},
r8: {
  title: 'Krepšinis Lietuvoje',
  text: `Krepšinis yra {0} sportas Lietuvoje. 1937 ir 1939 metais Lietuvos krepšininkai laimėjo Europos čempionatus. Po {1} pergalės krepšinį mylėjo jau visa šalis. 1944 metais Kaune atsirado „Žalgirio“ komanda, {2} žino visa Europa. Dabar komanda žaidžia didelėje arenoje prie upės.

Šiandien krepšinį žaidžia ir vaikai, ir suaugusieji. Daug {3} nori būti krepšininkais. Krepšinio aikštelė yra beveik {4} kieme. Kai žaidžia Lietuvos komanda, gatvės būna tuščios. Žmonės susitinka {5} ir žiūri rungtynes su {6}. Kai komanda laimi, visi dainuoja ir džiaugiasi iki ryto.`,
  gaps: [[['populiariausias', 'populiariausią', 'populiariausio'], 0, 'koks sportas? → populiariausias'], [['antra', 'antrą', 'antros'], 2, 'po ko? → po antros pergalės'], [['kuri', 'kurią', 'kurios'], 1, 'žino ką? komandą → kurią'], [['berniukų', 'berniukai', 'berniukus'], 0, 'daug ko? → berniukų'], [['kiekvienas', 'kiekvieną', 'kiekviename'], 2, 'kur? → kiekviename kieme'], [['kavinės', 'kavinėse', 'kavines'], 1, 'kur? → kavinėse'], [['draugai', 'draugų', 'draugais'], 2, 'su kuo? → su draugais']]
},
w1: {
  icon: '🏊', ad: ['Plaukimo pamokos suaugusiesiems!', 'Mažos grupės, geri treneriai, šiltas vanduo.', 'Registracijos anketa: ismok-plaukti.lt'], title: 'REGISTRACIJOS ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kada jūs gimėte?', 'Ar mokate plaukti?', 'Kodėl norite lankyti pamokas?', 'Kokiomis dienomis ir kada galite ateiti?', 'Ar turite sveikatos problemų?'],
  model: ['Ivanas Petrovas.', 'Gimiau 1991 metų gegužės 15 dieną.', 'Moku plaukti, bet nelabai gerai.', 'Noriu būti sveikas ir nebijoti gilaus vandens.', 'Galiu ateiti antradieniais ir ketvirtadieniais po šeštos valandos.', 'Ne, sveikatos problemų neturiu.']
},
w2: {
  task: 'Jūs sergate ir negalite ateiti į darbą.', what: 'žinutę vadovui',
  bullets: ['kas jums atsitiko;', 'kiek laiko nebūsite darbe;', 'kas padarys jūsų darbą.'],
  model: 'Laba diena! Šiandien negaliu ateiti į darbą, nes sergu: skauda gerklę ir turiu temperatūros. Darbe nebūsiu tris dienas. Mano darbą padarys kolega Tomas. Ivanas'
},
// Papildomos užduotys
l5: {
  about: 'draugų sportą', q: 'Kaip kas sportuoja?',
  who: ['Rasa', 'Mindaugas', 'Egidijus', 'Vytenis', 'Jurga', 'Lina'],
  opts: ['lanko jogą', 'žaidžia tenisą', 'bėgioja', 'važiuoja dviračiu', 'šoka', 'plaukia', 'žaidžia krepšinį'], a: [5, 3, 1, 6, 4, 2],
  s: `F Mindaugai, ar tu sportuoji?
M Dabar jau taip. Gydytojas pasakė, kad man reikia daugiau judėti. O tu, Rasa?
F Aš du kartus per savaitę einu į baseiną. Plaukti man patinka labiausiai.
M O aš vandens nemėgstu. Pirmiausia pradėjau bėgioti, bet man skaudėjo koją. Todėl nusipirkau dviratį ir važiuoju juo kiekvieną vakarą.
F Šaunuolis! O tavo brolis Egidijus? Ar jis dar žaidžia krepšinį?
M Krepšinį jis žaidė mokykloje. Dabar jis su kolegomis žaidžia tenisą.
F Įdomu! O mano vyras Vytenis be krepšinio negali gyventi. Jis žaidžia jau dvidešimt metų.
M O Jurga? Ji turbūt bėgioja?
F Ne, Jurga šoka. Kitą mėnesį ji šoks net televizijoje!
M Oho, to nežinojau. O Lina? Ji anksčiau lankė jogą.
F Jogos ji jau nelanko, jai buvo nuobodu. Dabar ji kiekvieną rytą bėgioja parke su savo šunimi.
M Su šunimi tikrai linksmiau! Gal ir man nusipirkti šunį?
F Pirmiausia nusipirk šalmą. Važiuoti dviračiu be šalmo pavojinga!
M Tu teisi. Šiandien pat nusipirksiu.`
},
l6: {
  about: 'pokalbį su gydytoja apie miegą',
  ex: ['Gydytoja kalba apie miegą.', 1],
  items: [
    ['Prieš miegą gydytoja pataria žiūrėti televizorių.', 0],
    ['Vaikai turi miegoti ilgiau negu suaugusieji.', 1],
    ['Savaitgalį gydytoja pataria miegoti iki pietų.', 0],
    ['Geriausia sportuoti vėlai vakare.', 0],
    ['Miegamajame neturi būti karšta.', 1]
  ],
  s: `M Gydytoja, daug žmonių sako, kad blogai miega. Ką jiems daryti?
F Pirmiausia pagalvokite, kiek kavos geriate. Po pietų kavos geriau negerti.
M O ar vakare galima žiūrėti televizorių?
F Prieš miegą geriau ne. Valandą prieš miegą išjunkite ir televizorių, ir telefoną. Paskaitykite knygą arba paklausykite ramios muzikos.
M Kiek valandų turi miegoti suaugęs žmogus?
F Septynias arba aštuonias. Vaikams reikia daugiau, apie dešimt valandų.
M O ar savaitgalį galima miegoti iki pietų?
F Suprantu, kad labai norisi! Bet geriau keltis tuo pačiu laiku, kaip ir darbo dienomis.
M Ar padeda sportas?
F Taip, bet ne vėlai vakare. Geriausia sportuoti ryte arba dieną. Ir dar: miegamajame turi būti vėsu.
M Ačiū, gydytoja! Šį vakarą taip ir padarysiu.`
},
r9: {
  l: [
    'Labas, Dovile,\nšiandien neisiu į {0}. Ryte buvau {1} gydytoją. Jis pasakė, {2} aš turiu gulėti lovoje ir gerti vaistus {3} valgio.\nJustas',
    'Sveikas, Justai,\nnesijaudink! Treneriui aš paskambinsiu ir viską {4} pasakysiu. Galiu nueiti į vaistinę, {5} tau reikia vaistų. Vakare atnešiu medaus {6} citrinų.\nDovilė'
  ],
  cards: ['baseiną', 'pas', 'kad', 'po', 'jam', 'jeigu', 'ir', 'į', 'mane'],
  why: ['buvau pas ką? → pas gydytoją', 'jis pasakė, kad turiu gulėti', 'gerti kada? → po valgio', 'pasakysiu kam? treneriui → jam', 'galiu nueiti, jeigu tau reikia', 'medaus ir citrinų']
},
r10: {
  ask: 'Ką gydytoja sako pacientui?', who: ['Pacientas', 'Gydytoja'],
  q: [
    'Laba diena, gydytoja.',
    'Nugarą. Negaliu nei sėdėti, nei vairuoti.',
    'Prieš tris dienas. Padėjau draugui nešti šaldytuvą.',
    'Ne, vaistų namie neturiu.',
    'Gerai. O ar galiu sportuoti?',
    'Suprantu. Kada man vėl ateiti pas jus?',
    'Labai ačiū. Viso gero!'
  ],
  opts: [
    'Aišku, šaldytuvas labai sunkus. Ar gėrėte kokių nors vaistų?',
    'Šią savaitę – ne. Tik ramiai vaikščiokite. Vėliau bus gerai plaukioti baseine.',
    'Kada tai prasidėjo?',
    'Po dešimties dienų. Jeigu skaudės labiau, skambinkite iš karto.',
    'Laba diena. Prašom sėstis. Ką jums skauda?',
    'Jūsų akys sveikos, akinių nereikia.',
    'Tada išrašysiu jums receptą. Vieną tabletę gersite ryte, kitą – vakare.'
  ],
  a: [4, 2, 0, 6, 1, 3]
},
r11: {
  kind: 'ad',
  t: [
    ['MASAŽO SALONAS „RANKOS“', 'Ar jums skauda nugarą? Ateikite pas mus! Masažas trunka nuo 30 minučių iki valandos. Pirmą kartą mokėsite perpus mažiau. Dirbame kasdien nuo 9 iki 21 val., net ir sekmadieniais. Užsiregistruoti galite tik internetu.'],
    ['DANTŲ KLINIKA „ŠYPSENA“', 'Gydome suaugusiųjų ir vaikų dantis. Mūsų gydytojai kalba lietuviškai, angliškai ir ukrainietiškai. Jeigu dantį labai skauda, priimsime tą pačią dieną. Klinika yra prekybos centre, antrame aukšte.'],
    ['VAISTINĖ „RAMUNĖ“', 'Mūsų vaistinė yra prie ligoninės ir dirba visą parą. Čia rasite vaistų, vitaminų ir kremų. Vaistininkė nemokamai pamatuos jūsų kraujospūdį. Vyresniems kaip 65 metų žmonėms trečiadieniais taikome 10 % nuolaidą.']
  ],
  ex: ['Čia padės, kai skauda dantį.', 1],
  items: [
    ['Čia dirba ir naktį.', 2],
    ['Pirmas kartas čia kainuoja pigiau.', 0],
    ['Čia kalba užsienio kalbomis.', 1],
    ['Čia negalima užsiregistruoti telefonu.', 0],
    ['Vieną dieną per savaitę senesni žmonės čia moka mažiau.', 2],
    ['Čia gydo ir vaikus.', 1]
  ]
},
r12: {
  l: [
    'Labas, Audriau,\ngirdėjau, {0} tu ligoninėje. Kas atsitiko? Rytoj, iš karto {1} darbo, noriu tave aplankyti. Parašyk, {2} tau atnešti: gal vaisių, gal sulčių? Ar tiesa, kad lankyti galima tik nuo trečios {3} septintos valandos?\nEdita',
    'Sveika, Edita,\nnieko baisaus! Slidinėjau ir susilaužiau koją. Jaučiuosi gerai, {4} vaikščioti dar negaliu. Vaisių turiu, geriau atnešk knygą {5} sportą. Ligoninė yra netoli parko, {6} upės. Aš guliu trečiame aukšte.\nAudrius'
  ],
  gaps: [['kad'], ['po'], ['ką', 'ko'], ['iki', 'ligi'], ['bet', 'tačiau', 'tik', 'nors', 'o'], ['apie'], ['prie', 'už', 'šalia', 'netoli', 'greta', 'anapus']],
  why: ['rytoj, iš karto po darbo', 'ką atnešti? → vaisių, sulčių', 'nuo trečios iki septintos', 'jaučiuosi gerai, bet negaliu vaikščioti', 'knyga apie sportą', 'yra kur? → prie upės']
},
r13: {
  ex: { q: 'Gydytoja Rimkienė serga. Jos pacientus priima gydytojas Jankus.', o: ['Šiandien pacientų niekas nepriima.', 'Gydytojas Jankus serga.', 'Pacientai turi eiti pas kitą gydytoją.'], a: 2 },
  items: [
    { q: 'Gerti du kartus per dieną, po valgio. Vaikams iki 12 metų netinka.', o: ['Šiuos vaistus reikia gerti prieš pusryčius.', 'Dešimties metų vaikas negali jų gerti.', 'Juos reikia gerti kas dvi valandas.'], a: 1 },
    { q: 'Primename: rytoj 9.20 val. jūsų vizitas pas dantų gydytoją. Jeigu negalite atvykti, paskambinkite šiandien.', o: ['Pacientas turi atvykti rytoj.', 'Gydytojas rytoj nedirba.', 'Pacientas turi paskambinti rytoj.'], a: 0 },
    { q: 'Baseine bėgioti negalima! Grindys šlapios.', o: ['Baseinas šiandien uždarytas.', 'Čia reikia eiti lėtai.', 'Vanduo baseine šaltas.'], a: 1 },
    { q: 'Sveika, trenere! Šiandien į treniruotę neateisiu, skauda koją. Kitą savaitę būsiu. Julius', o: ['Julius nori kitos trenerės.', 'Šį vakarą Julius ateis vėliau.', 'Šiandien Julius nesportuos.'], a: 2 },
    { q: 'Ieškote draugų bėgioti? Susitinkame antradieniais 19 val. parke. Greitai bėgti nereikia!', o: ['Čia kviečia tik gerus bėgikus.', 'Susitikimai vyksta rytais.', 'Bėgioti gali ir tie, kurie bėga lėtai.'], a: 2 },
    { q: 'Kraujo tyrimai – tik ryte, nuo 7.30 iki 10 val. Prieš tyrimą nevalgykite.', o: ['Pusryčiauti reikia po tyrimo.', 'Tyrimą galima daryti ir po pietų.', 'Prieš tyrimą reikia papusryčiauti.'], a: 0 }
  ]
},
r14: {
  text: `Labas, Linai,
mano gyvenimas labai pasikeitė! Prieš metus daug sirgau ir dažnai {0} pas gydytoją. Jis pasakė, kad turiu mažiau sėdėti ir daugiau {1}. Dabar į darbą einu pėsčiomis, o liftu beveik {2} nevažiuoju. Vietoj saldumynų valgau {3}: obuolius, kriaušes, bananus.
Pradžioje buvo labai {4}, greitai pavargdavau. Bet po trijų mėnesių jau buvau daug {5}. Dabar gerai miegu ir man neskauda galvos.
Pavasarį noriu bėgti maratoną. Gal ir tu nori {6} kartu su manimi?
Skirmantas`,
  gaps: [
    [['žaisdavau', 'pirkdavau', 'eidavau'], 2],
    [['judėti', 'gulėti', 'žiūrėti'], 0, 'mažiau sėdėti → daugiau judėti'],
    [['visada', 'niekada', 'dažnai'], 1, 'niekada nevažiuoju'],
    [['daržoves', 'pyragus', 'vaisius'], 2, 'obuoliai, kriaušės, bananai → vaisius'],
    [['sunku', 'lengva', 'skanu'], 0, 'greitai pavargdavau → buvo sunku'],
    [['silpnesnis', 'stipresnis', 'jaunesnis'], 1, 'gerai miegu, neskauda galvos → stipresnis'],
    [['bėgioti', 'gydytis', 'ilsėtis'], 0, 'noriu bėgti maratoną → bėgioti kartu']
  ]
},
w3: {
  pic: 'P03', task: 'Paveikslėlyje matote miesto aikštę, kurioje jūs švenčiate. Parašykite draugei žinutę',
  bullets: ['kokia šiandien šventė', 'kas stovi aikštėje', 'kaip žmonės apsirengę', 'kaip jūs jaučiatės'],
  model: 'Sveika, Rūta! Linksmų Kalėdų! Dabar esu miesto aikštėje. Čia stovi didelė eglutė, o danguje – fejerverkai. Žmonės dėvi šiltas striukes ir kepures. Man labai smagu. Gaila, kad tavęs čia nėra!'
},
s1: ['Kaip šiandien jaučiatės?', 'Ką darote, kai sergate?', 'Ar sportuojate? Kaip dažnai?', 'Ką reikia daryti, jeigu žmogus nori būti sveikas?', 'Kada paskutinį kartą buvote pas gydytoją?'],
s2: { pics: ['P16b', 'P39'], topic: 'sveikatą ir sportą', q: ['Ar jūs dažnai sergate?', 'Kokį sportą mėgstate žiūrėti?', 'Ar jūs darbe daug sėdite? Ar tai sveika?'], ask: ['Ar jūs sportuojate?', 'Kaip dažnai jūs einate pas gydytoją?'] },
s3: {
  icon: '🧘', about: 'jogos pamokas',
  ad: ['Nemokama joga parke!', 'Kviečiame kiekvieną antradienį birželio ir liepos mėnesiais.', 'Vieta – Vingio parkas, prie didžiosios scenos.', 'Pradžia – 19 val. Trukmė – 1 val.', 'Reikia atsinešti kilimėlį ir vandens.', 'Treneris – Tomas Butkus. Daugiau informacijos: joga-parke.lt'],
  q: ['Kur vyksta jogos pamokos?', 'Kurią savaitės dieną jos vyksta?', 'Kelintą valandą prasideda ir kiek trunka pamoka?', 'Kiek kainuoja pamoka?', 'Ką reikia atsinešti?'],
  a: ['Jogos pamokos vyksta Vingio parke, prie didžiosios scenos.', 'Jos vyksta kiekvieną antradienį.', 'Pamoka prasideda septintą valandą vakaro ir trunka vieną valandą.', 'Pamoka nieko nekainuoja, ji nemokama.', 'Reikia atsinešti kilimėlį ir vandens.']
},
lex: [['slidu', 'скользко'], ['aplankyti', 'навестить'], ['išsižioti', 'открыть рот'], ['varžybos', 'соревнования'], ['kraujospūdis', 'давление (кровяное)'], ['mankšta', 'зарядка'], ['rankšluostis', 'полотенце'], ['slaugytoja', 'медсестра'], ['užmigti', 'заснуть'], ['judėti', 'двигаться'], ['pirtis', 'баня'], ['kilimėlis', 'коврик']]
});
