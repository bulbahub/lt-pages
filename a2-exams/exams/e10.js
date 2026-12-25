EXAMS.push({
n: 10, icon: '🎉', title: 'Draugai ir paslaugos',
l1: {
  places: ['kirpykloje', 'telefonų taisykloje', 'kavinėje', 'fotostudijoje', 'kino teatre', 'automobilių plovykloje', 'gimtadienio vakarėlyje'],
  ex: { a: 2, s: `F Gal užsisakome po gabalėlį torto?
M Gerai. Ir dvi kavas su pienu.
F Kur atsisėsime?
M Prie lango, ten jauku. O, padavėja jau ateina.` },
  items: [
    { a: 0, s: `F Kaip norėsite?
M Šonuose trumpai, o viršuje palikite ilgesnius.
F Ar plausime galvą?
M Taip, prašom. Ir barzdą truputį sutvarkykite.` },
    { a: 4, s: `M Kur mūsų vietos?
F Devinta eilė, viduryje.
M Nupirkau spragėsių. Ar jau prasidėjo?
F Dar ne, dabar reklama. Išjunk telefoną.` },
    { a: 6, s: `F Sveikinu! Štai tau dovana.
M Ačiū! Užeik, visi jau čia. Tuoj valgysime tortą.
F Kiek žvakučių?
M Trisdešimt! O paskui šoksime.` },
    { a: 1, s: `M Nukrito ant grindų ir dabar ekranas juodas.
F Pažiūrėsiu. Reikės naujo ekrano, tai kainuos aštuoniasdešimt eurų.
M O mano nuotraukos ir kontaktai?
F Viskas liks. Ateikite rytoj po dvyliktos.` },
    { a: 3, s: `F Atsisėskite čia ir žiūrėkite į mane.
M Ar galima šypsotis?
F Paso nuotraukoje negalima. Nusiimkite akinius, prašom.
M O kada galėsiu pasiimti?
F Po dešimties minučių gausite keturias nuotraukas.` }
  ]
},
l2: {
  ex: { q: 'Ką draugai veiks šeštadienį?', o: ['@🎳', '@🚣', '@🎲'], a: 2, s: `F Ar šeštadienį plauksime valtimi?
M Šeštadienį lis. Geriau ateikite pas mane, žaisime stalo žaidimus.
F Gerai! O boulingas?
M Boulingą žaisime kitą savaitę.` },
  items: [
    { q: 'Kaip dabar atrodo Dovilė?', o: ['@👩‍🦰', '@👱‍♀️', '@👩‍🦳'], a: 0, s: `M Šiandien oro uoste susitinku su Dovile. Ar jos plaukai šviesūs?
F Anksčiau buvo šviesūs. Dabar jos plaukai raudoni!
M Ar ji skrenda viena?
F Ne, su mama. Mamos plaukai žili.` },
    { q: 'Kelintą valandą moteris eis į kirpyklą?', o: ['12.00', '14.00', '16.00'], a: 1, s: `M Kirpykla „Grožis“, klausau.
F Laba diena, noriu ateiti rytoj, dvyliktą valandą.
M Dvyliktą vietų nėra. Gal antrą arba ketvirtą?
F Ketvirtą pasiimu vaiką iš mokyklos. Tada antrą.` },
    { q: 'Ką Paulius padovanojo draugei?', o: ['@💍', '@💐', '@🎧'], a: 2, s: `F Paulius man padovanojo ausines!
M Ne žiedą?
F Dar ne! O gėlių gavau iš kolegų.` },
    { q: 'Kiek svečių bus vakarėlyje?', o: ['8', '10', '12'], a: 1, s: `F Kiek svečių ateis į vakarėlį?
M Pakviečiau dvylika žmonių.
F Bet Jonas ir Inga negali ateiti.
M Tada bus dešimt.` },
    { q: 'Kas dar neveikia?', o: ['@📺', '@🚿', '@💻'], a: 0, s: `M Ar meistras pataisė kompiuterį?
F Taip, kompiuteris jau veikia. Ir dušas veikia.
M O televizorius?
F Dar ne. Televizorių meistras taisys rytoj.` }
  ]
},
l3: {
  about: 'vyro ir moters pokalbį apie vestuves',
  s: `M Kristina, girdėjau naujieną! Ar tikrai tu išteki?
F Taip! Vestuvės bus rugpjūčio septintą dieną.
M Sveikinu! O kas tas laimingas žmogus?
F Jo vardas Erikas. Susipažinome prieš trejus metus šokių pamokoje.
M Kaip romantiška! O kur bus vestuvės?
F Bažnyčioje Kaune, o paskui švęsime sodyboje prie ežero.
M Ar bus daug svečių?
F Ne, tik keturiasdešimt. Eriko tėvai atvažiuos iš Estijos.
M Ar jau turi suknelę?
F Taip. Ją siuva mano teta, ji siuvėja. Dar neturime tik fotografo.
M Mano draugas Aurimas puikiai fotografuoja! Duosiu tau jo numerį.
F Labai ačiū! Ir, žinoma, kviečiame tave su žmona!
M Ačiū! Kokios dovanos norėtumėte?
F Daiktų nereikia, viską turime. Po vestuvių norime keliauti į Islandiją, todėl geriausia dovana – pinigai kelionei.
M Supratau. O ar galiu ateiti su džinsais?
F Su džinsais galėsi ateiti antrą dieną, kai plauksime valtimis!`,
  ex: { q: 'Vestuvės bus', o: ['birželį.', 'liepą.', 'rugpjūtį.'], a: 2 },
  items: [
    { q: 'Kristina ir Erikas susipažino', o: ['sodyboje.', 'šokių pamokoje.', 'Estijoje.'], a: 1 },
    { q: 'Vestuvėse bus', o: ['40 svečių.', '60 svečių.', '80 svečių.'], a: 0 },
    { q: 'Suknelę siuva Kristinos', o: ['mama.', 'draugė.', 'teta.'], a: 2 },
    { q: 'Kristina dar ieško', o: ['sodybos.', 'fotografo.', 'muzikantų.'], a: 1 },
    { q: 'Geriausia dovana vestuvėms yra', o: ['gėlės.', 'indai.', 'pinigai.'], a: 2 }
  ]
},
l4: {
  about: 'šokių vakarus', title: 'Kviečiame į šokių vakarus!',
  s: `F Mėgstate šokti, bet neturite su kuo? Ateikite į šokių vakarus! Šokame kiekvieną ketvirtadienį kultūros centre. Pirma valanda – pamoka tiems, kurie šokti dar nemoka. Mokysimės tango ir valso. Paskui groja gyva muzika ir visi šoka iki dešimtos valandos. Bilietas kainuoja aštuonis eurus, studentams – penkis. Čia tikrai rasite, su kuo šokti! Pasiimkite tik patogius batus. Kavinėje galima nusipirkti sulčių ir sausainių. Iki pasimatymo!`,
  ex: ['Šokių vakarai vyksta kultūros', 'centre', '.'],
  items: [
    ['Šokiai vyksta kiekvieną', ['ketvirtadienį'], '.'],
    ['Per pamoką mokysimės tango ir', ['valso'], '.'],
    ['Visi šoka iki', ['dešimtos', '10', '22'], 'valandos.'],
    ['Studentai už bilietą moka', ['5', 'penkis'], 'eurus.'],
    ['Reikia pasiimti patogius', ['batus'], '.']
  ]
},
r1: {
  ex: { q: 'Susipažinkite, čia mano draugas Linas.', o: ['Labai malonu!', 'Iki greito!', 'Nieko tokio.'], a: 0 },
  items: [
    { q: 'Kiek laiko pažįstate Liną?', o: ['Prieš penkerius metus.', 'Penkerius metus.', 'Kiekvieną dieną.'], a: 1 },
    { q: 'Ar jūs vedęs?', o: ['Taip, mano žmona Asta.', 'Taip, trisdešimt.', 'Ne, turiu brolį.'], a: 0 },
    { q: 'Su kuo eisite į vakarėlį?', o: ['Į klubą.', 'Šeštadienį.', 'Su pussesere.'], a: 2 },
    { q: 'Koks jūsų draugo charakteris?', o: ['Vadybininkas.', 'Ramus ir geras.', 'Trisdešimt metų.'], a: 1 },
    { q: 'Atsiprašau, kad vėluoju!', o: ['Nieko tokio, aš irgi ką tik atėjau.', 'Ačiū, ir jums.', 'Su gimtadieniu!'], a: 0 },
    { q: 'Ką veikiate šį vakarą?', o: ['Vakar buvau kine.', 'Taip, vakare.', 'Nieko. Gal susitinkame?'], a: 2 }
  ]
},
r2: {
  words: ['Kirpykla', 'Kvietimas', 'Vestuvės', 'Pusbrolis', 'Meistras', 'Šukos', 'Svečias'],
  desc: ['Jame rašome, kada ir kur bus šventė.', 'Tai mano tetos sūnus.', 'Jis taiso televizorius arba baldus.', 'Čia žmonėms kerpa plaukus.', 'Jomis tvarkome plaukus.', 'Tą dieną vyras ir moteris tampa šeima.', 'Šis žmogus ateina pas mus, kai švenčiame.', 'Ji moko vaikus šokti.'],
  a: [3, 0, 5, 1, 2, 4, 6]
},
r3: {
  A: { icon: '✂️', title: 'KIRPYKLA „ŽIRKLĖS“', rows: [['Kirpimas vyrams', '12 Eur'], ['Kirpimas moterims', '20 Eur'], ['Darbo laikas', 'I–V 9–18 val.'], ['Registracija', 'nereikia'], ['Vieta', 'šalia turgaus'], ['Kitos paslaugos', 'nėra'], ['Automobilių aikštelė', 'yra']] },
  B: { icon: '💅', title: 'GROŽIO SALONAS „ROŽĖ“', rows: [['Kirpimas vyrams', '25 Eur'], ['Kirpimas moterims', '45 Eur'], ['Darbo laikas', 'I–VII 10–21 val.'], ['Registracija', 'tik internetu'], ['Vieta', 'senamiestis'], ['Kitos paslaugos', 'manikiūras, masažas'], ['Automobilių aikštelė', 'nėra'], ['Kava', 'nemokamai']] },
  cols: ['„Žirklės“', '„Rožė“'],
  ex: ['Kur kirpimas yra brangesnis?', 1],
  items: [['Kur galima ateiti be registracijos?', 0], ['Kur galima eiti sekmadienį?', 1], ['Kur galima išgerti kavos?', 1], ['Kur galima palikti automobilį?', 0], ['Kur sutvarkys ir rankų nagus?', 1], ['Kur moteris mokės tik dvidešimt eurų?', 0]]
},
r4: {
  signs: ['Tuoj grįšiu', 'Neveikia. Meistras atvažiuos rytoj', 'Dėmesio! Vaizdo kameros', 'Nuo 17 val. – vestuvės', 'Prašome nusiauti batus', 'Nemokamas internetas'],
  desc: ['Toliau eikite be batų.', 'Jus čia filmuoja.', 'Čia galite skaityti naujienas telefonu ir nieko nemokėti.', 'Palaukite kelias minutes.', 'Vakare kiti žmonės čia ateiti negalės.', 'Čia galima palikti vaiką.', 'Šiandien aparatu naudotis negalima.'],
  a: [3, 6, 1, 4, 0, 2]
},
r5: {
  from: 'draugės Gabijos',
  text: `Labas, Austėja,
noriu pakviesti tave į savo {0}!

Šventė bus birželio dvyliktą {1}, šeštą valandą vakaro. Švęsime kavinėje su dideliu {2}. Ateis mano draugai iš darbo ir mano {3}, kurį tu jau pažįsti. Daug dovanų man {4}, svarbiausia – gera nuotaika. Mes {5} ir žaisime iki vėlaus vakaro.

Jeigu gali, atsinešk savo {6}. Visi nori išgirsti, kaip tu groji! Paskambink {7} iki penktadienio ir pasakyk, ar ateisi.

Labai lauksiu!
Gabija`,
  gaps: [[['gimtadienis', 'gimtadienį', 'gimtadienio'], 1, 'pakviesti į ką? → į gimtadienį'], [['dieną', 'diena', 'dienos'], 0, 'kada? → dvyliktą dieną'], [['balkonas', 'balkoną', 'balkonu'], 2, 'su kuo? → su balkonu'], [['brolio', 'brolis', 'brolį'], 1, 'ateis kas? → brolis'], [['nereikia', 'nereikiu', 'nereiki'], 0, 'man → nereikia'], [['šoksiu', 'šoksime', 'šoks'], 1, 'mes → šoksime'], [['gitara', 'gitaros', 'gitarą'], 2, 'atsinešti ką? → gitarą'], [['man', 'mane', 'manęs'], 0, 'paskambinti kam? → man']]
},
r6: {
  s: [['Dainius', 'Kamile, ar prisimeni Vytą iš mūsų klasės?'], ['Kamilė', 'Žinoma! Aukštas, su akiniais, visada linksmas. Kaip jam sekasi?'], ['Dainius', 'Vakar jį mačiau banke. Jis ten dirba! Jau be akinių ir be plaukų.'], ['Kamilė', 'Negali būti! Ar jis vedęs?'], ['Dainius', 'Taip, turi du berniukus. Jiems dveji metai.'], ['Kamilė', 'O aš iš klasės draugų kalbuosi tik su Renata. Ji gyvena Norvegijoje, bet kiekvieną savaitę man skambina.'], ['Dainius', 'Kitais metais bus dvidešimt metų, kai baigėme mokyklą. Gal susitinkame visa klasė?'], ['Kamilė', 'Puiki idėja! Gegužę, mokyklos kieme?'], ['Dainius', 'Gegužę visi labai daug dirba. Geriau rugpjūtį, tada visi atostogauja.'], ['Kamilė', 'Gerai. Aš parašysiu merginoms, o tu – vaikinams.']],
  ex: ['Kamilė neprisimena Vyto.', false],
  items: [['Vytas dirba banke.', true], ['Vytas turi du sūnus.', true], ['Renata gyvena Lietuvoje.', false], ['Klasė susitiks gegužės mėnesį.', false], ['Kamilė rašys merginoms.', true]]
},
r7: {
  about: 'draugus naujame mieste', title: 'Kaip rasti draugų naujame mieste?',
  p: ['Kai žmogus persikrausto į naują miestą, jam dažnai būna liūdna. Darbas yra, butas yra, o draugų – ne. Suaugusiam žmogui rasti draugų sunkiau negu vaikui, bet galima.', 'Pirmiausia susipažinkite su kaimynais. Kartais užtenka pasakyti „Laba diena“ ir nusišypsoti. Galite iškepti pyragą ir pakviesti kaimyną arbatos.', 'Antra, lankykite kokį nors klubą arba kursus: šokius, sportą, lietuvių kalbą. Ten rasite žmonių, kurie mėgsta tą patį kaip jūs. Svarbu ateiti ne vieną kartą: draugystei reikia laiko.', 'Trečia, jeigu turite šunį, eikite su juo į parką. Žmonės, kurie turi šunų, visada randa, apie ką kalbėti.', 'Ir nebijokite paskambinti pirmas. Daug žmonių galvoja: „Jeigu jis norės, pats paskambins.“ Taip abu laukia ir abu būna vieni. Pakvieskite žmogų kavos, ir gal po metų jis bus geriausias jūsų draugas.'],
  ex: { q: 'Naujame mieste žmogui dažnai būna', o: ['liūdna.', 'linksma.', 'šalta.'], a: 0 },
  items: [
    { q: 'Suaugusiam žmogui rasti draugų', o: ['visai negalima.', 'lengviau negu vaikui.', 'sunkiau negu vaikui.'], a: 2 },
    { q: 'Kaimyną galima pakviesti', o: ['arbatos.', 'į kiną.', 'į parką.'], a: 0 },
    { q: 'Į klubą arba kursus reikia ateiti', o: ['vieną kartą.', 'daug kartų.', 'su draugu.'], a: 1 },
    { q: 'Žmonėms, kurie turi šunų, lengva', o: ['bėgioti.', 'keliauti.', 'kalbėtis.'], a: 2 },
    { q: 'Jeigu norite draugauti, geriau', o: ['laukti skambučio.', 'paskambinti pirmam.', 'būti vienam.'], a: 1 }
  ]
},
w1: {
  icon: '💬', ad: ['Kalbų kavinė ieško naujų draugų!', 'Kiekvieną antradienį kalbamės lietuviškai, angliškai ir rusiškai.', 'Dalyvio anketa: kalbu-kavine.lt'], title: 'DALYVIO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kokia jūsų gimtoji kalba?', 'Kiek laiko mokotės lietuvių kalbos?', 'Ką mėgstate veikti laisvalaikiu?', 'Apie ką mėgstate kalbėtis?', 'Kas jums papasakojo apie mūsų kavinę?'],
  model: ['Ivanas Petrovas.', 'Mano gimtoji kalba – baltarusių.', 'Lietuvių kalbos mokausi dvejus metus.', 'Laisvalaikiu žiūriu filmus ir žaidžiu futbolą.', 'Mėgstu kalbėtis apie filmus, keliones ir maistą.', 'Apie kavinę man papasakojo kolega.']
},
w2: {
  task: 'Jūs negalite ateiti į draugės gimtadienį.', what: 'jai žinutę',
  bullets: ['kodėl negalite ateiti;', 'ko jai linkite;', 'kada norite susitikti.'],
  model: 'Labas, Egle! Labai ačiū už kvietimą, bet negaliu ateiti, nes serga dukra. Sveikinu tave su gimtadieniu! Linkiu laimės ir sveikatos. Gal susitinkame kitą šeštadienį kavinėje? Ivanas'
},
s1: ['Ar turite daug draugų? Papasakokite apie geriausią draugą.', 'Ką veikiate su draugais savaitgalį?', 'Kaip švenčiate savo gimtadienį?', 'Kur susipažinote su savo draugais?', 'Kaip dažnai einate į kirpyklą?'],
s2: { pics: ['P37', 'P31b'], topic: 'draugus ir šventes', q: ['Kada jūsų gimtadienis?', 'Ką paprastai dovanojate draugams?', 'Ar mėgstate žiūrėti filmus su draugais? Kokius?'], ask: ['Ar jūs dažnai susitinkate su draugais?', 'Kokios dovanos jums patinka?'] },
s3: {
  icon: '🎲', about: 'žaidimų vakarą',
  ad: ['Stalo žaidimų vakaras!', 'Kiekvieną trečiadienį, 18–22 val.', 'Vieta – kavinė „Kauliukas“, Upės g. 9, Vilnius.', 'Daugiau kaip 100 žaidimų! Kaina – 4 Eur, arbata nemokamai.', 'Galima ateiti vienam – čia rasite draugų!', 'Staliuką užsisakykite telefonu +370 600 55 443.'],
  q: ['Kada vyksta žaidimų vakarai?', 'Kur jie vyksta?', 'Kiek kainuoja vakaras?', 'Ar galima ateiti be draugų? Kodėl?', 'Kaip galima užsisakyti staliuką?'],
  a: ['Žaidimų vakarai vyksta kiekvieną trečiadienį, nuo šeštos iki dešimtos valandos vakaro.', 'Jie vyksta Vilniuje, kavinėje „Kauliukas“.', 'Vakaras kainuoja keturis eurus, o arbata nemokama.', 'Taip, galima, nes ten rasime naujų draugų.', 'Staliuką galima užsisakyti telefonu.']
},
lex: [['šonas', 'бок'], ['barzda', 'борода'], ['spragėsiai', 'попкорн'], ['žili plaukai', 'седые волосы'], ['ausinės', 'наушники'], ['žiedas', 'кольцо'], ['ištekėti', 'выйти замуж'], ['siūti (siuva, siuvo)', 'шить'], ['gabalėlis', 'кусочек'], ['šukos', 'расчёска'], ['nusiauti', 'разуться'], ['nuotaika', 'настроение']]
});
