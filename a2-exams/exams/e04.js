EXAMS.push({
n: 4, icon: '🧳', title: 'Kelionės ir transportas',
l1: {
  places: ['viešbutyje', 'taksi', 'oro uoste', 'traukinyje', 'degalinėje', 'turizmo informacijos centre', 'autobusų stotyje'],
  ex: { a: 2, s: `F Prašom jūsų pasą ir bilietą.
M Prašom. Ar galiu pasiimti šią kuprinę į lėktuvą?
F Taip, bet lagaminą padėkite čia. Jūsų vartai – dvylikti.
M Ačiū. Ar lėktuvas skrenda laiku?` },
  items: [
    { a: 1, s: `M Labas vakaras. Kur važiuojame?
F Į Žalgirio gatvę, prašom. Kiek tai kainuos?
M Apie aštuonis eurus.
F Gerai. Ar galite sustoti prie bankomato? Neturiu grynųjų.` },
    { a: 4, s: `F Laba diena. Kiek benzino pylėte?
M Pilną baką. Mano automobilis – prie trečios kolonėlės.
F Šešiasdešimt du eurai. Ar norėsite kavos į kelionę?
M Taip. Ir vandens langams plauti, prašom.` },
    { a: 0, s: `F Laba diena. Užsakiau kambarį internetu, dviem naktims.
M Taip, matau. Štai jūsų raktas: kambarys trečiame aukšte.
F O kada pusryčiai?
M Nuo septintos iki dešimtos, restorane pirmame aukšte.` },
    { a: 3, s: `M Laba diena, prašom parodyti bilietus.
F Vieną minutę... Štai. Ar laiku atvažiuosime į Klaipėdą?
M Vėluojame penkias minutes.
F O kur čia galima nusipirkti kavos?
M Trečiame vagone.` },
    { a: 5, s: `F Laba diena! Esame jūsų mieste pirmą kartą. Ką patartumėte pamatyti?
M Būtinai aplankykite pilį ir senąjį turgų. Štai jums žemėlapis.
F Ačiū. O ar yra ekskursijų anglų kalba?
M Taip, kasdien vienuoliktą valandą. Gidas laukia čia, prie mūsų durų.` }
  ]
},
l2: {
  ex: { q: 'Kuo šeima važiuos prie jūros?', o: ['@🚗', '@🚆', '@🚌'], a: 1, s: `F Ar prie jūros važiuosime automobiliu?
M Automobilis servise.
F Tai gal autobusu?
M Autobusu per ilgai. Jau nupirkau traukinio bilietus.` },
  items: [
    { q: 'Iš kurio kelio išvyksta traukinys į Kauną?', o: ['2', '3', '5'], a: 2, s: `F Atsiprašau, ar traukinys į Kauną išvyksta iš antro kelio?
M Ne, iš antro kelio išvyksta traukinys į Šiaulius.
F O į Kauną?
M Iš penkto. Paskubėkite, liko trys minutės!` },
    { q: 'Ką moteris pamiršo viešbutyje?', o: ['@🧳', '@📷', '@☂️'], a: 1, s: `M Ar viską pasiėmei? Lagaminas čia.
F Taip, ir skėtį turiu. Palauk... Kur fotoaparatas?
M Gal jis liko viešbutyje, ant stalo?
F Taip! Tuoj skambinu į viešbutį.` },
    { q: 'Kur draugai atostogaus?', o: ['@🏔️', '@🏖️', '@🏕️'], a: 0, s: `F Ar šią vasarą vėl važiuosime prie jūros?
M Ne, prie jūros buvome jau tris kartus. Gal važiuojame į kalnus?
F Puiku! Ar miegosime palapinėje?
M Ne, kalnuose naktį šalta. Užsakysiu namelį.` },
    { q: 'Kiek laiko skrenda lėktuvas į Romą?', o: ['2 val.', '2,5 val.', '4 val.'], a: 1, s: `M Kiek laiko skrisime į Romą? Dvi valandas?
F Ne, truputį ilgiau. Dvi su puse.
M Gerai. Praėjusį kartą į Ispaniją skridome net keturias.` },
    { q: 'Kur draugai eis pirmiausia?', o: ['@🦁', '@🏰', '@⛪'], a: 2, s: `F Kur eisime pirmiausia? Į pilį?
M Pilis atsidaro tik dvyliktą.
F Tai gal į bažnyčią? Ji čia pat.
M Gerai, o paskui į pilį. Zoologijos sodą aplankysime rytoj.` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį apie automobilio nuomą',
  s: `F Laba diena! Noriu išsinuomoti automobilį.
M Laba diena! Kelioms dienoms?
F Penkioms. Nuo liepos trečios iki liepos aštuntos.
M Kiek žmonių važiuos?
F Keturi: aš, vyras ir du vaikai.
M Gerai. Turiu baltą ir mėlyną automobilį. Baltas kainuoja trisdešimt eurų per dieną, mėlynas – keturiasdešimt.
F Kodėl mėlynas brangesnis?
M Jis naujesnis ir jame daugiau vietos lagaminams.
F Turime daug daiktų, todėl geriau mėlyną.
M Puiku. Ar jums reikia vaikiškos kėdutės?
F Taip, vienos. Dukrai ketveri metai. Sūnui jau dvylika, jam nereikia.
M O kur važiuosite?
F Pirmiausia į Nidą, o paskui į Latviją, pas draugus.
M Gerai, į Latviją mūsų automobiliu važiuoti galima.
F Kur galėsiu pasiimti automobilį?
M Oro uoste arba mūsų biure, Stoties gatvėje.
F Geriau biure, gyvenu netoli.
M Gerai. Prašom atsinešti pasą ir vairuotojo pažymėjimą.`,
  ex: { q: 'Moteris nori', o: ['parduoti automobilį.', 'išsinuomoti automobilį.', 'pataisyti automobilį.'], a: 1 },
  items: [
    { q: 'Automobilio moteriai reikia', o: ['3 dienoms.', '5 dienoms.', '8 dienoms.'], a: 1 },
    { q: 'Moteris pasirinko automobilį, kuris yra', o: ['baltas.', 'raudonas.', 'mėlynas.'], a: 2 },
    { q: 'Vaikiškos kėdutės reikia', o: ['ketverių metų mergaitei.', 'dvylikos metų berniukui.', 'dviem vaikams.'], a: 0 },
    { q: 'Šeima aplankys draugus', o: ['Nidoje.', 'Latvijoje.', 'Lenkijoje.'], a: 1 },
    { q: 'Moteris pasiims automobilį', o: ['oro uoste.', 'viešbutyje.', 'biure.'], a: 2 }
  ]
},
l4: {
  about: 'kelionę laivu', title: 'Kviečiame į kelionę laivu!',
  s: `F Kviečiame į kelionę laivu Nemuno upe! Laivas išplaukia iš Kauno kiekvieną šeštadienį, devintą valandą ryto. Kelionė trunka penkias valandas. Pro langus matysite gražius kaimus ir senas pilis. Laive veikia kavinė, todėl maisto pasiimti nereikia. Bilietas suaugusiam žmogui kainuoja trisdešimt penkis eurus, vaikams iki septynerių metų kelionė nemokama. Atgal į Kauną grįšite autobusu. Pasiimkite šiltą megztinį, nes ant upės pučia vėjas.`,
  ex: ['Laivas plaukia Nemuno', 'upe', '.'],
  items: [
    ['Laivas išplaukia kiekvieną', ['šeštadienį'], '.'],
    ['Kelionė trunka', ['5', 'penkias'], 'valandas.'],
    ['Keliautojai matys kaimus ir senas', ['pilis'], '.'],
    ['Bilietas suaugusiam žmogui kainuoja', ['35', 'trisdešimt penkis'], 'eurus.'],
    ['Atgal į Kauną keliautojai grįš', ['autobusu'], '.']
  ]
},
r1: {
  ex: { q: 'Ar toli stotis?', o: ['Ne, penkios minutės pėsčiomis.', 'Taip, laiku.', 'Stotyje.'], a: 0 },
  items: [
    { q: 'Kada išvyksta autobusas?', o: ['Iš stoties.', 'Į Alytų.', 'Po dešimties minučių.'], a: 2 },
    { q: 'Ar čia laisva vieta?', o: ['Taip, laisva.', 'Taip, čia centras.', 'Ne, netoli.'], a: 0 },
    { q: 'Kuo atvažiavote?', o: ['Vakar.', 'Traukiniu.', 'Iš Rygos.'], a: 1 },
    { q: 'Laimingo kelio!', o: ['Ačiū!', 'Sveiki atvykę!', 'Labai toli.'], a: 0 },
    { q: 'Kiek sveria jūsų lagaminas?', o: ['Raudonas.', 'Keturiasdešimt eurų.', 'Aštuoniolika kilogramų.'], a: 2 },
    { q: 'Kaip nueiti į pilį?', o: ['Ji labai sena.', 'Eikite tiesiai, paskui į kairę.', 'Nuo dešimtos valandos.'], a: 1 }
  ]
},
r2: {
  words: ['Lagaminas', 'Pasas', 'Vairuotojas', 'Tiltas', 'Žemėlapis', 'Sala', 'Viešbutis'],
  desc: ['Jis veža žmones autobusu arba taksi.', 'Jame matome miestus, kelius ir upes.', 'Į jį dedame drabužius, kai keliaujame.', 'Juo einame arba važiuojame per upę.', 'Šį dokumentą parodome oro uoste.', 'Čia stovi automobiliai.', 'Aplink ją yra tik vanduo.', 'Čia turistai nakvoja.'],
  a: [2, 4, 0, 3, 1, 6, 7]
},
r3: {
  A: { icon: '⛰️', title: 'KELIONĖ Į KALNUS', rows: [['Šalis', 'Slovakija'], ['Trukmė', '4 dienos'], ['Kaina', '290 Eur'], ['Transportas', 'autobusas'], ['Nakvynė', 'kalnų namelis'], ['Maistas', 'tik pusryčiai'], ['Veikla', 'ilgi žygiai pėsčiomis'], ['Pasiimkite', 'šiltą striukę, gerus batus']] },
  B: { icon: '🏖️', title: 'KELIONĖ Į SALĄ', rows: [['Šalis', 'Graikija'], ['Trukmė', '8 dienos'], ['Kaina', '750 Eur'], ['Transportas', 'lėktuvas'], ['Nakvynė', 'viešbutis prie jūros'], ['Maistas', 'pusryčiai, pietūs, vakarienė'], ['Veikla', 'poilsis paplūdimyje'], ['Pasiimkite', 'kepurę nuo saulės']] },
  cols: ['Kalnai', 'Sala'],
  ex: ['Kuri kelionė yra ilgesnė?', 1],
  items: [['Kuri kelionė yra pigesnė?', 0], ['Kur turistai daug vaikščios?', 0], ['Kur reikia skristi?', 1], ['Kur nereikia pirkti vakarienės?', 1], ['Kur gali būti šalta?', 0], ['Kur galima maudytis jūroje?', 1]]
},
r4: {
  signs: ['Bagažo saugykla', 'Bilietų kasa', 'Skrydis atšauktas', 'Kelio darbai', 'Stovėti draudžiama', 'Laisvų kambarių nėra'],
  desc: ['Viešbutyje vietų jau nebėra.', 'Čia galima palikti lagaminą.', 'Vairuotojai turi važiuoti lėtai.', 'Čia galima išsinuomoti dviratį.', 'Lėktuvas šiandien neskris.', 'Automobilį reikia palikti kitur.', 'Čia mokame už kelionę.'],
  a: [1, 6, 4, 2, 5, 0]
},
r5: {
  from: 'draugės Ievos',
  text: `Labas, Mariau,
rašau tau iš {0}!

Mes čia atvažiavome {1}, nes automobilis sugedo. Vakar mes visą dieną {2} po senamiestį. Gyvename mažame viešbutyje prie {3}. Kambarys pigus, bet jame nėra {4}.

Rytoj mes {5} į Jūrmalą ir maudysimės jūroje. Nupirkau tau dovaną – gražų {6}!

Grįšime {7} vakare.
Iki greito!
Ieva`,
  gaps: [[['Ryga', 'Rygoje', 'Rygos'], 2, 'iš ko? → iš Rygos'], [['traukiniu', 'traukinys', 'traukinį'], 0, 'važiuoti kuo? → traukiniu'], [['vaikščiojau', 'vaikščiojome', 'vaikščiojo'], 1, 'mes → vaikščiojome'], [['upė', 'upę', 'upės'], 2, 'prie ko? → prie upės'], [['televizoriaus', 'televizorius', 'televizorių'], 0, 'nėra ko? → televizoriaus'], [['važiavome', 'važiuosime', 'važiuos'], 1, 'rytoj mes → važiuosime'], [['puodelis', 'puodelio', 'puodelį'], 2, 'nupirkau ką? → puodelį'], [['sekmadienis', 'sekmadienį', 'sekmadieniui'], 1, 'kada? → sekmadienį']]
},
r6: {
  s: [['Rokas', 'Ugne, kaip atostogos Portugalijoje?'], ['Ugnė', 'Atostogos buvo puikios, bet kelionė – siaubinga! Pirmiausia lėktuvas vėlavo keturias valandas.'], ['Rokas', 'Ką darėte oro uoste?'], ['Ugnė', 'Su sese žaidėme kortomis ir gėrėme kavą. O kai atskridome, neradau savo lagamino!'], ['Rokas', 'Oi! Kur jis buvo?'], ['Ugnė', 'Lagaminas nuskrido į Paryžių. Jį atvežė į viešbutį tik po dviejų dienų.'], ['Rokas', 'O kuo tu rengeisi tas dvi dienas?'], ['Ugnė', 'Sesers drabužiais. Gerai, kad mūsų dydis toks pats!'], ['Rokas', 'Ar kitais metais vėl skrisi?'], ['Ugnė', 'Žinoma! Bet svarbiausius daiktus dėsiu į kuprinę.']],
  ex: ['Ugnė atostogavo Portugalijoje.', true],
  items: [['Lėktuvas skrido laiku.', false], ['Ugnė keliavo viena.', false], ['Ugnės lagaminas buvo Paryžiuje.', true], ['Ugnė nusipirko naujų drabužių.', false], ['Kitais metais Ugnė vėl nori skristi.', true]]
},
r7: {
  about: 'pigias keliones', title: 'Kaip keliauti pigiai?',
  p: ['Daug žmonių galvoja, kad kelionės labai brangios. Tačiau keliauti galima ir pigiai. Reikia tik gerai planuoti.', 'Pirma, keliaukite ne vasarą, o pavasarį arba rudenį. Tada bilietai ir viešbučiai kainuoja mažiau, o muziejuose nėra daug žmonių.', 'Antra, bilietus pirkite anksti, geriausia prieš du ar tris mėnesius. Jeigu pirksite paskutinę savaitę, mokėsite daug brangiau. Dažnai pigiausia skristi antradienį ir trečiadienį.', 'Trečia, nevalgykite restoranuose prie garsių vietų. Ten valgo tik turistai. Paklauskite miesto gyventojų, kur jie pietauja. Dar pigiau – nusipirkti maisto turguje ir pavalgyti parke.', 'Ketvirta, ne visada reikia viešbučio. Galima gyventi pas draugus arba pasikeisti butais su kita šeima: jūs gyvenate jų bute, o jie – jūsų. Tada nakvynė nieko nekainuoja!'],
  ex: { q: 'Jeigu norite keliauti pigiai, reikia', o: ['daug dirbti.', 'gerai planuoti.', 'keliauti vienam.'], a: 1 },
  items: [
    { q: 'Pigiau keliauti', o: ['vasarą.', 'per Kalėdas.', 'rudenį.'], a: 2 },
    { q: 'Bilietus geriausia pirkti', o: ['prieš kelis mėnesius.', 'prieš savaitę.', 'oro uoste.'], a: 0 },
    { q: 'Dažnai pigiausia skristi', o: ['penktadienį.', 'trečiadienį.', 'sekmadienį.'], a: 1 },
    { q: 'Restoranuose prie garsių vietų valgo', o: ['miesto gyventojai.', 'studentai.', 'turistai.'], a: 2 },
    { q: 'Jeigu pasikeisite butais su kita šeima,', o: ['nemokėsite už nakvynę.', 'mokėsite daug brangiau.', 'gyvensite viešbutyje.'], a: 0 }
  ]
},
r8: {
  title: 'Kelionė į Nidą',
  text: `Nida yra mažas miestelis tarp {0} ir marių. Kiekvieną {1} čia atvažiuoja daug {2}. Iš Klaipėdos pirmiausia reikia plaukti {3} keltu, o paskui dar maždaug 50 kilometrų važiuoti autobusu.

Žmonės čia maudosi, vaikšto pajūriu ir valgo rūkytą žuvį. Nidoje yra aukštos smėlio kopos, nuo {4} matyti ir jūra, ir marios. Vakare daug kas eina žiūrėti, kaip leidžiasi saulė.

Miestelyje stovi rašytojo Tomo Mano namas. Dabar {5} name yra muziejus. Nida labai patinka {6} su vaikais: oras čia švarus, o gatvės ramios.`,
  gaps: [[['jūros', 'jūra', 'jūrą'], 0, 'tarp ko? → tarp jūros ir marių'], [['vasara', 'vasarą', 'vasaros'], 1, 'kada? → kiekvieną vasarą'], [['turistų', 'turistai', 'turistus'], 0, 'daug ko? → turistų'], [['didelis', 'didelį', 'dideliu'], 2, 'plaukti kokiu keltu? → dideliu'], [['kurios', 'kurių', 'kurias'], 1, 'nuo ko? nuo kopų → nuo kurių'], [['šis', 'šį', 'šiame'], 2, 'kur? → šiame name'], [['šeimoms', 'šeimos', 'šeimas'], 0, 'patinka kam? → šeimoms']]
},
w1: {
  icon: '🚴', ad: ['Keliaukime kartu!', 'Kelionė dviračiais po Latviją, liepos 10–17 d.', 'Keliautojo anketa: ratais-kartu.lt'], title: 'KELIAUTOJO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Iš kokios šalies esate?', 'Kokias kalbas mokate?', 'Ar turite savo dviratį?', 'Kokiose šalyse jau buvote?', 'Kodėl norite keliauti su mumis?'],
  model: ['Ivanas Petrovas.', 'Esu iš Baltarusijos, dabar gyvenu Vilniuje.', 'Moku baltarusių, rusų ir anglų kalbas, mokausi lietuvių kalbos.', 'Taip, turiu gerą kalnų dviratį.', 'Buvau Lenkijoje, Estijoje ir Italijoje.', 'Mėgstu gamtą ir noriu rasti naujų draugų.']
},
w2: {
  task: 'Jūs radote lagaminą.', what: 'skelbimą',
  bullets: ['kur ir kada jį radote;', 'kaip jis atrodo;', 'kaip žmogus gali jį atsiimti.'],
  model: 'Dėmesio! Vakar vakare autobusų stotyje, prie kasos, radau mažą juodą lagaminą. Ant jo yra raudona juostelė. Lagaminą galima atsiimti Antakalnio gatvėje 20. Skambinkite telefonu +37061234567 po 17 valandos.'
},
// Papildomos užduotys
l5: {
  about: 'kolegų atostogas', q: 'Kur kas atostogaus?',
  who: ['Sandra', 'Gytis', 'Audrius', 'Vilija', 'Nerijus', 'Ieva'],
  opts: ['kalnuose', 'kaime', 'Paryžiuje', 'Latvijoje', 'prie jūros', 'Ispanijoje', 'namie'], a: [2, 4, 0, 6, 3, 5],
  s: `F Gyti, greitai vasara! Ar jau žinai, kur atostogausi?
M Dar galvoju. O tu, Sandra?
F Aš su draugėmis skrendu į Paryžių. Jau turiu bilietus!
M Puiku! Aš norėjau skristi į Ispaniją, bet bilietai per brangūs. Todėl važiuosiu prie jūros, į Palangą.
F Palangoje vasarą labai gera. O Audrius, kaip visada, bus kaime?
M Ne, šiemet ne. Jo tėvai pardavė namą kaime. Audrius su sūnumi važiuos į Lenkiją, į kalnus.
F Kalnuose gražu, bet aš bijau aukščio. O kur atostogaus Vilija?
M Vilija niekur nevažiuos. Ji nori dažyti sienas ir pirkti naujus baldus, todėl per atostogas bus namie.
F Oi, tai sunkus darbas! O Nerijus?
M Nerijaus žmona yra iš Latvijos, jos tėvai gyvena Rygoje. Nerijus su žmona ten bus dvi savaites.
F Rygoje gražu. O Ieva vakar man rodė naujus saulės akinius. Ji skrenda į Ispaniją!
M Tikrai? Ar ji pirko tokius brangius bilietus?
F Ne, ji juos nusipirko dar žiemą, kai jie buvo pigūs. Kitais metais ir tu pirk anksčiau!
M Taip ir padarysiu.`
},
l6: {
  about: 'gidės pasakojimą turistams autobuse',
  ex: ['Turistai pirmiausia važiuos į Kernavę.', 0],
  items: [
    ['Turistams reikės pirkti bilietus į pilį.', 0],
    ['Už pietus turistai mokės patys.', 1],
    ['Kernavėje reikės patogių batų.', 1],
    ['Vandenį autobuse reikia pirkti.', 0],
    ['Vakare autobusas sustos prie viešbučio.', 0]
  ],
  s: `F Labas rytas! Aš esu jūsų gidė Vaiva. Šiandien važiuosime į Trakus ir į Kernavę.
F Pirmiausia sustosime Trakuose. Ten būsime tris valandas. Kartu aplankysime pilį, o paskui turėsite laisvo laiko.
F Bilietus į pilį jau turime, todėl eilėje stovėti nereikės.
F Pietausime prie ežero. Būtinai paragaukite kibinų! Už pietus mokėsite patys.
F Antrą valandą važiuosime į Kernavę. Ten daug lipsime į piliakalnius, todėl apsiaukite patogius batus.
F Šiandien karšta, beveik trisdešimt laipsnių. Autobuse rasite nemokamo vandens.
F Į Vilnių grįšime apie septintą vakaro. Autobusas sustos prie traukinių stoties, o ne prie viešbučio.
F Jeigu turite klausimų, klauskite manęs. Geros kelionės!`
},
r9: {
  l: [
    'Sveikas, Pauliau,\nmes jau {0}! Gyvename {1} pat jūros, gražiame viešbutyje {2} baseinu. Oras geras, {3} vanduo jūroje dar šaltas.\nLina',
    'Sveika, Lina,\nlabai ačiū {4} laišką! Aš dirbu {5} penktadienio, o šeštadienį atvažiuosiu {6} jus. Ar viešbutyje dar yra laisvų kambarių?\nPaulius'
  ],
  cards: ['Palangoje', 'prie', 'su', 'bet', 'už', 'iki', 'pas', 'kad', 'apie'],
  why: ['gyvename kur? → prie pat jūros', 'viešbutis su kuo? → su baseinu', 'oras geras, bet vanduo šaltas', 'ačiū už ką? → už laišką', 'dirbu iki kada? → iki penktadienio', 'atvažiuosiu pas ką? → pas jus']
},
r10: {
  ask: 'Ką vyras sako moteriai?', who: ['Moteris', 'Vyras'],
  q: [
    'Rytoj keliamės penktą. Ar jau susidėjai daiktus?',
    'Puiku. O kur mūsų pasai?',
    'Gerai. Kaip važiuosime į oro uostą? Autobusai taip anksti nevažiuoja.',
    'Šaunuolis! Ar žiūrėjai, koks oras bus Romoje?',
    'Tai gerai, turėsiu daugiau vietos lagamine. O kas maitins mūsų katę?',
    'Kokia ji gera! Ką jai parvešime?',
    'Gera mintis. O dabar eikime miegoti.'
  ],
  opts: [
    'Kalbėjau su kaimyne. Ji ateis kiekvieną vakarą.',
    'Ne, viešbutyje baseino nėra.',
    'Beveik. Lagaminas jau stovi prie durų.',
    'Užsakiau taksi. Jis atvažiuos pusę šešių.',
    'Taip, bus šilta ir saulėta. Striukių mums nereikės.',
    'Gal itališko sūrio? Ji labai jį mėgsta.',
    'Mano kuprinėje. Ten yra ir bilietai.'
  ],
  a: [2, 6, 3, 4, 0, 5]
},
r11: {
  kind: 'ad',
  t: [
    ['VIEŠBUTIS „CENTRAS“', 'Šiuolaikinis viešbutis, 5 minutės nuo traukinių stoties. 80 kambarių, restoranas ir sporto salė. Pusryčiai – nuo 6 iki 11 val. Registratūra dirba visą parą. Automobilio vieta – 10 eurų už naktį. Su gyvūnais, deja, negalima.'],
    ['KEMPINGAS „PRIE EŽERO“', 'Vieta palapinėms ir nameliams tarp miško ir ežero. Yra dušai, bendra virtuvė ir vieta laužui. Galima išsinuomoti valtį arba dviratį. Dirbame nuo gegužės iki rugsėjo. Restorano nėra, bet netoli yra parduotuvė.'],
    ['SVEČIŲ NAMAI „PAS GENUTĘ“', 'Maži, jaukūs namai senamiestyje, tik 6 kambariai. Šeimininkė Genutė kiekvieną rytą kepa blynus. Gyvūnai laukiami! Mokėti galima tik grynaisiais pinigais. Prašome atvykti iki 20 val., nes vėliau šeimininkė miega.']
  ],
  ex: ['Čia galima sportuoti salėje.', 0],
  items: [
    ['Žiemą čia apsistoti negalima.', 1],
    ['Čia galima atvažiuoti su šunimi.', 2],
    ['Čia galima atvykti ir naktį.', 0],
    ['Čia negalima mokėti kortele.', 2],
    ['Čia svečiai gali patys gaminti maistą.', 1],
    ['Čia reikia mokėti už automobilio vietą.', 0]
  ]
},
r12: {
  l: [
    'Labas, Eglute,\nsveikinimai {0} Romos! Gyvename mažame viešbutyje, {1} yra netoli centro. Vakar buvome prie jūros. Nuo viešbučio {2} jūros – tik trisdešimt kilometrų. Šiandien einu pirkti dovanų: {3} tau parvežti?\nEmilija',
    'Miela Emilija,\nlabai gražios nuotraukos! Man nieko nereikia, tik viską papasakok, {4} grįši. Pasiimk į lėktuvą striukę, {5} čia šalta ir lyja. Aš pasitiksiu tave oro uoste. Tavo katė miega tavo lovoje ir laukia, {6} tu grįši.\nEglutė'
  ],
  gaps: [['iš'], ['kuris'], ['iki', 'ligi'], ['ką', 'ko'], ['kai', 'kada'], ['nes', 'kadangi', 'mat'], ['kada', 'kol']],
  why: ['viešbutis, kuris yra netoli centro', 'nuo viešbučio iki jūros', 'ką parvežti? → dovaną', 'papasakok kada? → kai grįši', 'kodėl striukę? → nes šalta ir lyja', 'laukia, kada tu grįši']
},
r13: {
  ex: { q: 'Traukinys Vilnius–Kaunas vėluoja 25 minutes.', o: ['Traukinys atvyks anksčiau.', 'Traukinio reikės palaukti.', 'Traukinio šiandien nebus.'], a: 1 },
  items: [
    { q: 'Bilietus pirkite kasoje arba internetu. Vairuotojas bilietų neparduoda.', o: ['Autobuse bilieto nusipirkti negalima.', 'Bilietą reikia pirkti iš vairuotojo.', 'Internetu bilietų nėra.'], a: 0 },
    { q: 'Vida, aš jau oro uoste. Mano lagaminas neatvyko! Palauk manęs, dar kalbu su darbuotojais. Pavelas', lead: 'Vida turi', o: ['ieškoti lagamino.', 'važiuoti namo.', 'laukti Pavelo.'], a: 2 },
    { q: 'Iš kambario prašome išeiti iki 11 val. Lagaminus galite palikti pas mus.', o: ['Į kambarį galima įeiti vienuoliktą valandą.', 'Po vienuoliktos kambaryje būti negalima.', 'Lagaminų viešbutyje palikti negalima.'], a: 1 },
    { q: 'Gatvė uždaryta, vyksta remontas. Į centrą važiuokite per tiltą.', o: ['Tiltas uždarytas.', 'Į centrą nuvažiuoti negalima.', 'Į centrą reikia važiuoti kitu keliu.'], a: 2 },
    { q: 'Dviračių nuoma: pirma valanda – 5 Eur, kiekviena kita – 2 Eur. Reikia turėti pasą.', o: ['Kas nori išsinuomoti dviratį, turi parodyti pasą.', 'Antra valanda kainuoja brangiau.', 'Visa diena kainuoja 5 eurus.'], a: 0 },
    { q: 'Labas, tėti! Jau atvažiavome. Vaikai miegojo visą kelią. Rytoj parašysiu daugiau. Rasa', o: ['Kelionėje vaikai garsiai žaidė.', 'Rasa dar važiuoja.', 'Rasa su vaikais jau yra vietoje.'], a: 2 }
  ]
},
r14: {
  text: `Miela Barbora,
sveikinimai iš Talino! Mes čia {0} jau trečią dieną. Į Taliną {1} autobusu, kelionė truko beveik devynias valandas. Viešbutis nedidelis, bet švarus. Pro langą {2} senamiestį.
Vakar visą dieną lijo, todėl vaikščiojome su {3}. Paskui mažoje kavinėje gėrėme karštą šokoladą. Šiandien oras daug {4}: šviečia saulė, todėl plauksime laivu į salą.
Nupirkau tau dovaną, bet nesakysiu, kokią. Namo {5} sekmadienį. Ar gali mane pasitikti {6}? Autobusas atvyks dešimtą valandą vakaro.
Indrė`,
  gaps: [
    [['esame', 'turime', 'einame'], 0],
    [['atskridome', 'atplaukėme', 'atvažiavome'], 2, 'autobusu → atvažiavome'],
    [['matome', 'girdime', 'rašome'], 0, 'pro langą matome'],
    [['lagaminais', 'skėčiais', 'šaukštais'], 1, 'lijo → su skėčiais'],
    [['blogesnis', 'geresnis', 'šaltesnis'], 1, 'vakar lijo, o šiandien šviečia saulė → oras geresnis'],
    [['grįšime', 'gyvensime', 'pamiršime'], 0, 'namo grįšime'],
    [['uoste', 'viešbutyje', 'stotyje'], 2, 'autobusas atvyksta į stotį → pasitikti stotyje']
  ]
},
w3: {
  pic: 'P37', task: 'Paveikslėlyje matote savo draugės gimtadienį. Parašykite žinutę draugui, kuris neatėjo',
  bullets: ['kas švenčia ir kiek jai metų', 'kur vyksta šventė', 'kas yra ant stalo', 'ką veikia draugai'],
  model: 'Labas, Dariau! Šiandien Ievos gimtadienis, jai trisdešimt metų. Švenčiame jos bute. Ant stalo yra tortas su žvakėmis, pica ir vaisiai. Draugai dovanoja dovanas ir šypsosi. Visiems linksma! Gaila, kad sergi.'
},
s1: ['Kokiose šalyse jau buvote?', 'Kuo dažniausiai važiuojate į darbą?', 'Kur norėtumėte keliauti? Kodėl?', 'Ką pasiimate į kelionę?', 'Ar jums labiau patinka keliauti su šeima, ar su draugais? Kodėl?'],
s2: { pics: ['P08', 'P15a'], topic: 'keliones', q: ['Kur atostogavote praėjusią vasarą?', 'Kokį transportą labiausiai mėgstate? Kodėl?', 'Kokias gražias vietas Lietuvoje matėte?'], ask: ['Ar jūs mėgstate keliauti?', 'Kur jūs atostogausite kitais metais?'] },
s3: {
  icon: '🚌', about: 'ekskursiją',
  ad: ['Kviečiame į ekskursiją autobusu į Kernavę!', 'Šeštadienį, balandžio 24 d.', 'Išvykstame 9 val. iš Vilniaus, nuo Katedros aikštės.', 'Grįžtame 17 val.', 'Kaina – 25 Eur (autobusas, gidas ir pietūs).', 'Registracija telefonu +370 600 11 223.'],
  q: ['Kada vyks ekskursija?', 'Iš kur ir kelintą valandą išvyksta autobusas?', 'Kiek kainuoja ekskursija?', 'Ką gausite už šiuos pinigus?', 'Kaip galima užsiregistruoti?'],
  a: ['Ekskursija vyks šeštadienį, balandžio dvidešimt ketvirtą dieną.', 'Autobusas išvyksta devintą valandą iš Vilniaus, nuo Katedros aikštės.', 'Ekskursija kainuoja dvidešimt penkis eurus.', 'Gausime vietą autobuse, gidą ir pietus.', 'Užsiregistruoti galima telefonu.']
},
lex: [['vartai', 'ворота; выход на посадку'], ['degalinė', 'заправка'], ['kolonėlė', 'колонка (на заправке)'], ['žemėlapis', 'карта'], ['kelias (iš penkto kelio)', 'путь (на вокзале)'], ['palapinė', 'палатка'], ['išsinuomoti', 'взять в аренду'], ['pilis', 'замок'], ['pučia vėjas', 'дует ветер'], ['nakvynė', 'ночлег'], ['vėluoti', 'опаздывать'], ['skrydis', 'рейс, полёт']]
});
