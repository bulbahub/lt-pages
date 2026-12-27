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
r8: {
  title: 'Kaip atsirado telefonas?',
  text: `Šiandien telefonas yra mūsų {0} draugas. O kaip jis atsirado? 1876 metais Aleksandras Belas paskambino savo {1}, {2} buvo kitame kambaryje. Belas pasakė: „Ateikite čia, noriu jus pamatyti!“

Lietuvoje telefonas atsirado 1882 metais mažame {3} – Rietave. Pirmieji telefonai buvo dideli, o skambinti buvo brangu.

1973 metais žmonės pamatė pirmą mobilųjį telefoną. Jis svėrė daugiau negu vieną {4}! Dabar telefonai daug lengvesni. Jais galima ne tik skambinti, bet ir klausytis {5}, rašyti {6} žinutes, fotografuoti arba mokėti parduotuvėje. Tik nepamirškite kartais telefono išjungti!`,
  gaps: [[['geriausias', 'geriausią', 'geriausio'], 0, 'koks draugas? → geriausias'], [['kolega', 'kolegą', 'kolegai'], 2, 'paskambino kam? → kolegai'], [['kuris', 'kurį', 'kuriam'], 0, 'kolega buvo kambaryje → kuris'], [['miestelis', 'miestelyje', 'miestelio'], 1, 'kur? → mažame miestelyje'], [['kilogramas', 'kilogramo', 'kilogramą'], 2, 'svėrė kiek? → vieną kilogramą'], [['muzika', 'muziką', 'muzikos'], 2, 'klausytis ko? → muzikos'], [['trumpos', 'trumpas', 'trumpų'], 1, 'rašyti kokias žinutes? → trumpas']]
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
// Papildomos užduotys
l5: {
  about: 'svečius', q: 'Kaip kas atvyks į gimtadienį?',
  who: ['Akvilė', 'Rūta', 'Marius', 'Inga', 'Domantas', 'Aldona'],
  opts: ['automobiliu', 'dviračiu', 'motociklu', 'pėsčiomis', 'autobusu', 'taksi', 'traukiniu'], a: [4, 6, 1, 3, 0, 5],
  s: `M Akvile, ačiū, kad padedi! Mano gimtadienis jau rytoj. Kaip tu pati atvažiuosi?
F Atvažiuosiu autobusu. Jis sustoja prie tavo namo.
M Puiku. O Rūta? Ji gyvena Kaune.
F Rūta norėjo važiuoti automobiliu, bet jis sugedo. Todėl ji atvažiuos traukiniu.
M Gerai, aš ją pasitiksiu stotyje. O Marius turbūt atvažiuos motociklu?
F Motociklą jis pardavė. Dabar jis visur važiuoja dviračiu, net kai lyja!
M Šaunuolis! O Inga? Gal ji atvažiuos su tavimi?
F Ne, ji ateis pėsčiomis. Ji sako, kad iki tavo namų eina tik dešimt minučių.
M Taip, ji gyvena kitoje parko pusėje. O Domantas?
F Domantas atvažiuos automobiliu, nes veš gitarą ir didelį tortą.
M Tortą? Kokį tortą?
F Oi! Aš nieko nesakiau!
M Gerai, gerai, nieko negirdėjau. O kaip atvyks teta Aldona? Jai sunku vaikščioti.
F Jai aš užsakiau taksi. Ji bus pas tave šeštą valandą.
M Labai ačiū, Akvile! Tu geriausia draugė.`
},
l6: {
  about: 'pokalbį apie kalbų kavinę',
  ex: ['Vakar Ramunė buvo kalbų kavinėje.', 1],
  items: [
    ['Kalbų kavinėje reikia išjungti telefoną.', 1],
    ['Kalbų kavinėje dirba mokytojas.', 0],
    ['Už susitikimą mokėti nereikia.', 1],
    ['Susitikimai vyksta kiekvieną savaitę.', 0],
    ['Vyras, kuris kalba su Ramune, nenori eiti į kalbų kavinę.', 0]
  ],
  s: `M Labas, Ramune! Kur vakar buvai? Skambinau, bet tu neatsakei.
F Labas! Buvau kalbų kavinėje. Ten telefonus reikia išjungti.
M Kalbų kavinė? Kas tai?
F Ten susitinka žmonės iš įvairių šalių, geria kavą ir kalba lietuviškai. Ant kiekvieno stalo yra kortelės su klausimais.
M Ar ten yra mokytojas?
F Ne, tai ne pamoka. Bet visada ateina keli lietuviai. Jie mums padeda.
M O kiek tai kainuoja?
F Nieko. Moki tik už savo kavą.
M Įdomu. Bet aš kalbu su klaidomis.
F Visi kalba su klaidomis! Vakar vienas vyras norėjo pasakyti „noriu sūrio“, o pasakė „noriu sūnaus“. Visi juokėmės, jis irgi.
M Gerai! Kada tu vėl eisi?
F Susitinkame du kartus per mėnesį. Kitas susitikimas bus po dviejų savaičių, ketvirtadienį.
M Puiku, einu su tavimi!`
},
r9: {
  l: [
    'Sveikas, Ignai,\nšeštadienį švenčiu {0} gimtadienį. Šventė bus kavinėje {1} upės. Atsinešk gitarą, {2} norime dainuoti. Pakviesk ir Robertą, nes aš neturiu {3} telefono numerio.\nGoda',
    'Labas, Goda,\nlabai ačiū, kad pakvietei {4}! Robertas ateis {5} aštuntą, nes ilgai dirba. Ar galiu ateiti {6} drauge? Jos vardas Emilija.\nIgnas'
  ],
  cards: ['savo', 'prie', 'nes', 'jo', 'mane', 'tik', 'su', 'man', 'į'],
  why: ['kavinė kur? → prie upės', 'kodėl gitarą? → nes norime dainuoti', 'kieno numerio? Roberto → jo', 'pakvietei ką? → mane', 'ne anksčiau → tik aštuntą', 'ateiti su kuo? → su drauge']
},
r10: {
  ask: 'Ką vyras sako moteriai?', who: ['Moteris', 'Vyras'],
  q: [
    'Labas, Arvydai! Seniai tave mačiau. Kaip gyveni?',
    'Aš neseniai grįžau iš Ispanijos. Gyvenau ten pusę metų.',
    'Mokiau vaikus anglų kalbos. Dabar vėl ieškau darbo.',
    'Tikrai? Labai gerai! Gal galime susitikti ir pasikalbėti?',
    'Rytoj man tinka. Kur susitinkame?',
    'Žinoma, prisimenu! Ten buvo skaniausi pyragaičiai.',
    'Ačiū! Tada iki rytojaus!'
  ],
  opts: [
    'Gal toje pačioje kavinėje prie universiteto? Ar dar ją prisimeni?',
    'Mano sesers mokykloje reikia anglų kalbos mokytojos. Galiu duoti jos numerį.',
    'Ne, futbolo aš nežiūriu.',
    'Oho! Ką ten veikei?',
    'Jie ir dabar tokie pat skanūs. Šį kartą aš mokėsiu už mus abu.',
    'Labas, Sigita! Gerai, tik labai daug dirbu. O tu?',
    'Žinoma. Šį vakarą negaliu, bet rytoj po darbo esu laisvas.'
  ],
  a: [5, 3, 1, 6, 0, 4]
},
r11: {
  kind: 'msg',
  t: [
    ['Živilė', 'Labas! Penktadienį Tado gimtadienis. Gal nupirkime jam dovaną kartu? Jis seniai nori kelioninės kuprinės. Mačiau gražią už 75 eurus. Jeigu sutinkate, rytoj po darbo ją nupirksiu. Pinigus atiduosite vėliau.'],
    ['Nojus', 'Sveika, Živile! Puiki mintis, bet kuprinę jis jau turi – mačiau ją vakar. Gal geriau bilietas į krepšinio varžybas? Mano brolis dirba arenoje, todėl bilietas kainuos pigiau. O tortą iškepsiu aš.'],
    ['Karina', 'Labas! Man patinka Nojaus pasiūlymas. Duosiu 25 eurus. Tik penktadienį vėluosiu, nes iki aštuonių mano anglų kalbos pamoka. Ar galite su tortu manęs palaukti? Atviruką jau nupiešiau!']
  ],
  ex: ['Rašo, kad draugas jau turi kuprinę.', 1],
  items: [
    ['Pirmas (-a) pasiūlė pirkti dovaną kartu.', 0],
    ['Į šventę ateis vėliau.', 2],
    ['Moka kepti tortą.', 1],
    ['Mokosi užsienio kalbos.', 2],
    ['Gali nupirkti dovaną rytoj.', 0],
    ['Gali pigiau nupirkti bilietą.', 1]
  ]
},
r12: {
  l: [
    'Labas, Renatai,\nar gali {0} padėti? Sugedo mano kompiuteris, {1} rytoj turiu išsiųsti labai svarbų darbą. Skambinau {2} taisyklą, bet ten niekas neatsako. Tu juk viską žinai {3} kompiuterius!\nSaulė',
    'Sveika, Saule,\nnesijaudink! Atvažiuosiu pas tave šiandien {4} darbo, apie šeštą valandą. Atvešiu ir savo kompiuterį, {5} galėtum dirbti šį vakarą. Tik parašyk, {6} aukšte tu gyveni. Namo numerį prisimenu.\nRenatas'
  ],
  gaps: [['man'], ['o', 'bet', 'ir', 'tačiau'], ['į'], ['apie'], ['po', 'iš'], ['kad', 'kuriuo'], ['kelintame', 'kuriame', 'kokiame']],
  why: ['kompiuteris sugedo, o rytoj turiu išsiųsti darbą', 'skambinau kur? → į taisyklą', 'žinai apie ką? → apie kompiuterius', 'kada? → po darbo', 'kam? → kad galėtum dirbti', 'kelintame aukšte?']
},
r13: {
  ex: { q: 'Kirpykla dirba be registracijos – tiesiog ateikite!', o: ['Kirpykla šiandien nedirba.', 'Reikia užsiregistruoti internetu.', 'Registruotis nereikia.'], a: 2 },
  items: [
    { q: 'Vaidai, vėluoju 20 minučių. Užsakyk man kavos! Toma', lead: 'Vaidas turi', o: ['užsakyti kavos Tomai.', 'ateiti po 20 minučių.', 'nupirkti Tomai maisto.'], a: 0 },
    { q: 'Batus pataisysime per dvi dienas. Jeigu reikia greičiau – per valandą, bet dvigubai brangiau.', o: ['Visada reikia laukti dvi dienas.', 'Jeigu skubate, mokėsite daugiau.', 'Per valandą batų pataisyti negali.'], a: 1 },
    { q: 'Ieškau draugės, su kuria galėčiau kalbėti lietuviškai. Esu iš Gruzijos, skaniai gaminu! Nino', o: ['Nino parduoda maistą.', 'Nino nori daugiau kalbėti lietuviškai.', 'Nino moko gruzinų kalbos.'], a: 1 },
    { q: 'Pirma paimkite numerėlį prie durų, tada laukite.', o: ['Čia nereikia laukti.', 'Laukti reikia lauke.', 'Pirmiausia turite paimti numerėlį.'], a: 2 },
    { q: 'Labas, dabar negaliu kalbėti, esu pas gydytoją. Vakare paskambinsiu. Rita', o: ['Rita paskambins vėliau.', 'Rita prašo jai paskambinti vakare.', 'Rita dirba gydytoja.'], a: 0 },
    { q: 'Taisome telefonus. Jeigu nepataisysime, mokėti nereikės.', o: ['Taisyti telefoną visada nemokama.', 'Čia parduoda naujus telefonus.', 'Mokėsite tik tada, kai telefonas veiks.'], a: 2 }
  ]
},
r14: {
  text: `Sveikas, Rimvydai,
ar mane {0}? Prieš dvejus metus kartu lankėme lietuvių kalbos kursus. Vakar tvarkiau stalą ir {1} mūsų grupės nuotrauką. Kaip greitai bėga {2}!
Dabar gyvenu Klaipėdoje ir dirbu kirpykloje. Turiu daug klientų, todėl lietuviškai kalbu kasdien. Kartais dar darau {3}, bet visi mane supranta.
Kitą savaitę {4} į Vilnių. Gal galime susitikti? Norėčiau kartu {5} kur nors kavinėje ir prisiminti mokytoją Reginą. Ji buvo tokia {6}, niekada ant mūsų nepyko! Parašyk, kada turi laiko.
Nijolė`,
  gaps: [
    [['pažadini', 'prisimeni', 'nusiperki'], 1],
    [['radau', 'išgėriau', 'paklausiau'], 0, 'tvarkiau stalą ir radau nuotrauką'],
    [['oras', 'darbas', 'laikas'], 2, 'greitai bėga laikas'],
    [['pietų', 'klaidų', 'nuotraukų'], 1, 'dar darau klaidų, bet mane supranta'],
    [['atvažiuosiu', 'gyvensiu', 'pasiliksiu'], 0, 'į Vilnių atvažiuosiu'],
    [['paplaukioti', 'pamiegoti', 'papietauti'], 2, 'kavinėje galima papietauti'],
    [['pikta', 'gera', 'griežta'], 1, 'niekada nepyko → gera']
  ]
},
w3: {
  pic: 'P08', task: 'Paveikslėlyje matote savo draugę Neringą. Ji išvažiuoja autobusu. Parašykite kitai draugei žinutę',
  bullets: ['kur išvažiuoja Neringa', 'kas yra su ja stotyje', 'ką daro kiti žmonės', 'kada Neringa grįš'],
  model: 'Labas, Daina! Šiandien Neringa išvažiavo į Rygą. Stotyje buvo jos vyras, jis stovėjo prie autobuso. Kiti žmonės dėjo lagaminus ir rodė bilietus. Neringa grįš sekmadienį vakare. Pasitikime ją kartu!'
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
