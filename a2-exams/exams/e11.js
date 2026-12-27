EXAMS.push({
n: 11, icon: '👨‍👩‍👧', title: 'Aš ir mano šeima',
l1: {
  places: ['migracijos skyriuje', 'ligoninėje', 'žaidimų aikštelėje', 'viešbutyje', 'santuokų rūmuose', 'geležinkelio stotyje', 'mokykloje'],
  ex: { a: 2, s: `F Ar čia jūsų sūnus, su raudona kepure?
M Taip, tai Jokūbas. Jam penkeri metai. O jūsų vaikas kur?
F Mano dukra žaidžia smėlyje. Jai šešeri.
M Gal jie nori žaisti kartu?` },
  items: [
    { a: 0, s: `F Kokia jūsų pilietybė?
M Baltarusijos. Noriu gauti naują leidimą gyventi Lietuvoje.
F Prašom pasą ir dvi nuotraukas. Ar jūsų adresas tas pats?
M Ne, dabar gyvenu kitoje gatvėje.` },
    { a: 5, s: `F Štai jie! Matau tetą Aldoną prie trečio vagono.
M O kur dėdė?
F Išlipa su lagaminais. Eik, padėk jam!
M Einu. Kaip gerai, kad jie atvažiavo laiku!` },
    { a: 1, s: `M Kokia ji maža! Kiek ji sveria?
F Tris kilogramus.
M Į ką ji panaši?
F Nosis tavo, o akys mano. Gydytoja sakė, kad rytoj jau galėsime važiuoti namo.` },
    { a: 4, s: `M Ar jūs, Ingrida, norite būti Andriaus žmona?
F Taip, noriu!
M Prašom čia pasirašyti. Dabar jūs – vyras ir žmona!
F Kokia aš laiminga!` },
    { a: 6, s: `F Laba diena, aš Luko mama. Kaip jam sekasi?
M Matematika sekasi puikiai, o lietuvių kalba – sunkiau.
F O ar jis per pamokas nekalba?
M Ne, jis ramus ir draugiškas.` }
  ]
},
l2: {
  ex: { q: 'Kaip atrodo Tomo brolis?', o: ['@🧔', '@👨‍🦲', '@👨‍🦰'], a: 1, s: `F Tomai, kuris vyras nuotraukoje yra tavo brolis? Su barzda?
M Ne, su barzda – mano pusbrolis.
F Tai tas, kurio plaukai raudoni?
M Ne, čia mūsų kaimynas. Brolis visai be plaukų!` },
  items: [
    { q: 'Kiek vaikų turi Regina?', o: ['2', '3', '4'], a: 1, s: `M Regina, ar turi vaikų?
F Taip, du sūnus ir vieną dukrą.
M Kokia didelė šeima! O kiek vaikų turi tavo sesuo?
F Net keturis!` },
    { q: 'Kada Luko gimtadienis?', o: ['kovo 5 d.', 'gegužės 5 d.', 'gegužės 15 d.'], a: 2, s: `F Kada tavo gimtadienis, Lukai? Kovo mėnesį?
M Ne, gegužės mėnesį.
F Penktą dieną, kaip mano?
M Ne, penkioliktą.` },
    { q: 'Ką mėgsta veikti močiutė?', o: ['@💃', '@🧶', '@🎨'], a: 0, s: `M Ką veikia tavo močiutė? Tikriausiai mezga?
F Ne! Močiutė kiekvieną savaitę eina šokti.
M Tikrai?
F Taip! O piešti mėgsta senelis.` },
    { q: 'Koks yra moters telefono numeris?', o: ['612 45 378', '612 54 378', '621 45 378'], a: 1, s: `F Užsirašyk mano numerį: šeši šimtai dvylika, penkiasdešimt keturi, trys šimtai septyniasdešimt aštuoni.
M Šeši šimtai dvylika, keturiasdešimt penki...
F Ne, penkiasdešimt keturi!
M Gerai, užsirašiau.` },
    { q: 'Kur dabar gyvena Jono sesuo?', o: ['@🇮🇹', '@🇫🇷', '@🇳🇴'], a: 2, s: `F Jonai, ar tavo sesuo vis dar gyvena Italijoje?
M Ne, ji jau metus gyvena Norvegijoje.
F Ar jai ten nešalta?
M Jai patinka. O vasarą visi važiuosime atostogauti į Prancūziją.` }
  ]
},
l3: {
  about: 'moters ir vyro pokalbį kalbų kursuose',
  s: `F Labas! Ar čia laisva? Aš esu Marta.
M Labas! Taip, sėskis. Aš – Davidas.
F Iš kur tu, Davidai? Iš Ispanijos?
M Ne, iš Gruzijos. Gimiau Batumyje, prie jūros. O tu?
F Aš iš Lenkijos. Ar seniai gyveni Lietuvoje?
M Dvejus metus. Mano žmona – lietuvė.
F Kaip gražu! O kur susipažinote?
M Kalnuose! Ji atvažiavo į Gruziją slidinėti, o aš buvau jos mokytojas.
F Ar turite vaikų?
M Taip, dukrą Elenę. Jai aštuoni mėnesiai. O tu?
F Aš dar neturiu šeimos, gyvenu su draugais. Studijuoju mediciną, noriu būti vaikų gydytoja.
M Puiku! O kodėl mokaisi lietuvių kalbos?
F Kitais metais dirbsiu ligoninėje, o pacientai ne visada kalba angliškai.
M Aš mokausi, nes noriu kalbėti su žmonos tėvais. Jie kalba tik lietuviškai!
F Tada mokykimės kartu!`,
  ex: { q: 'Davidas atvažiavo iš', o: ['Ispanijos.', 'Gruzijos.', 'Lenkijos.'], a: 1 },
  items: [
    { q: 'Lietuvoje Davidas gyvena', o: ['aštuonis mėnesius.', 'vienus metus.', 'dvejus metus.'], a: 2 },
    { q: 'Davidas ir jo žmona susipažino', o: ['kalnuose.', 'prie jūros.', 'kursuose.'], a: 0 },
    { q: 'Davidas turi', o: ['sūnų.', 'dukrą.', 'du vaikus.'], a: 1 },
    { q: 'Marta nori būti', o: ['mokytoja.', 'vertėja.', 'gydytoja.'], a: 2 },
    { q: 'Davidas nori lietuviškai kalbėti su', o: ['žmonos tėvais.', 'pacientais.', 'kolegomis.'], a: 0 }
  ]
},
l4: {
  about: 'šeimų šventę', title: 'Kviečiame į Šeimos dieną!',
  s: `F Brangios šeimos! Gegužės šešioliktą dieną kviečiame visus į Šeimos dieną prie ežero. Pradžia – vienuoliktą valandą. Vaikai ir tėčiai žais futbolą. Mamos galės dalyvauti pyragų konkurse. Seneliai papasakos, kaip žmonės gyveno seniau. Didžiausia šeima gaus dovanų keturis dviračius. Fotografas padarys gražią jūsų šeimos nuotrauką. Pietums išvirsime didelį puodą košės. Pasiimkite kamuolį ir pledą!`,
  ex: ['Šventė vyks prie', 'ežero', '.'],
  items: [
    ['Šventė prasidės', ['vienuoliktą', '11'], 'valandą.'],
    ['Mamos galės dalyvauti', ['pyragų'], 'konkurse.'],
    ['Didžiausia šeima gaus keturis', ['dviračius'], '.'],
    ['Pietums visi valgys', ['košę', 'košės'], '.'],
    ['Reikia pasiimti kamuolį ir', ['pledą'], '.']
  ]
},
r1: {
  ex: { q: 'Koks jūsų vardas?', o: ['Tomas.', 'Aš mokytojas.', 'Man gerai.'], a: 0 },
  items: [
    { q: 'Kiek jums metų?', o: ['Keturiasdešimt dveji.', 'Aštuntą valandą.', 'Prieš metus.'], a: 0 },
    { q: 'Kokia jūsų tautybė?', o: ['Lietuviškai.', 'Aš ukrainietis.', 'Kijeve.'], a: 1 },
    { q: 'Kur jūs gimėte?', o: ['Pavasarį.', 'Prieš trisdešimt metų.', 'Mažame kaime.'], a: 2 },
    { q: 'Ar turite brolių arba seserų?', o: ['Taip, turiu vyresnę seserį.', 'Taip, turiu laiko.', 'Ne, jie namie.'], a: 0 },
    { q: 'Į ką panašus jūsų sūnus?', o: ['Į mokyklą.', 'Į mamą.', 'Septyneri metai.'], a: 1 },
    { q: 'Kaip atrodo jūsų brolis?', o: ['Jis inžinierius.', 'Jis dabar namie.', 'Jis aukštas, jo plaukai tamsūs.'], a: 2 }
  ]
},
r2: {
  words: ['Teta', 'Anūkas', 'Dvyniai', 'Uošvė', 'Vaikystė', 'Parašas', 'Pensininkas'],
  desc: ['Jie gimė tą pačią dieną ir dažnai yra labai panašūs.', 'Tai mano žmonos mama.', 'Tai mano mamos arba tėčio sesuo.', 'Jam daug metų ir jis jau nedirba.', 'Tada žmogus dar mažas ir daug žaidžia.', 'Jį ranka rašome dokumento pabaigoje.', 'Tai mano sūnaus arba dukros sūnus.', 'Ji moko vaikus mokykloje.'],
  a: [2, 6, 0, 1, 4, 5, 3]
},
r3: {
  A: { icon: '👩‍🦳', title: 'AUKLĖ DANUTĖ', rows: [['Amžius', '58 metai'], ['Šeima', 'trys vaikai, du anūkai'], ['Patirtis', '30 metų'], ['Kalbos', 'lietuvių, rusų'], ['Kada gali dirbti', 'I–V 8–17 val.'], ['Automobilis', 'neturi'], ['Kaina', '10 Eur už valandą']] },
  B: { icon: '👩', title: 'AUKLĖ SIMONA', rows: [['Amžius', '22 metai'], ['Šeima', 'vaikų neturi'], ['Patirtis', '1 metai'], ['Kalbos', 'lietuvių, anglų'], ['Kada gali dirbti', 'vakarais ir savaitgaliais'], ['Automobilis', 'turi'], ['Kaina', '7 Eur už valandą']] },
  cols: ['Danutė', 'Simona'],
  ex: ['Kuri auklė yra jaunesnė?', 1],
  items: [['Kuri auklė turi daugiau patirties?', 0], ['Kuri auklė gali dirbti šeštadienį?', 1], ['Kuri auklė kalba angliškai?', 1], ['Kuri auklė turi savo vaikų?', 0], ['Kuri auklė gali pavežti vaiką automobiliu?', 1], ['Kuriai auklei reikia mokėti daugiau?', 0]]
},
r4: {
  signs: ['Paimkite numerėlį', 'Vietos keleiviams su vaikais', 'Vaikų nepalikti vienų!', 'Pasirašykite čia', 'Šeimos bilietas – pigiau', 'Pasų nuotraukos per 5 min.'],
  desc: ['Tėvai turi būti šalia.', 'Paimkite rašiklį ir parašykite savo pavardę.', 'Čia sėdi mamos ir tėčiai su mažyliais.', 'Palaukite, kol pamatysite savo skaičių.', 'Čia galima palikti šunį.', 'Čia jus greitai nufotografuos.', 'Kai visi eina kartu, moka mažiau.'],
  a: [3, 2, 0, 1, 6, 5]
},
r5: {
  from: 'pusbrolio Igno',
  text: `Labas, Ula,
siunčiu tau mūsų šeimos {0}.

Kairėje stovi mano vyresnis {1} Paulius su žmona. Jie turi du {2}: sūnų ir dukrą. Sūnus Kipras labai panašus į {3}. Viduryje sėdi mūsų močiutė Ona. {4} jau aštuoniasdešimt devyneri metai! Dešinėje – teta Rasa. Ji dirba {5} mažame miestelyje.

Mano tėvų nuotraukoje nėra, nes tą dieną jie {6} Palangoje.

Kitą mėnesį mes visi vėl {7}, nes bus dėdės Algio gimtadienis. Ar atvažiuosi?

Iki!
Pusbrolis Ignas`,
  gaps: [[['nuotrauka', 'nuotrauką', 'nuotraukos'], 1, 'siųsti ką? → nuotrauką'], [['brolis', 'brolį', 'brolio'], 0, 'stovi kas? → brolis'], [['vaikai', 'vaikų', 'vaikus'], 2, 'turi ką? → du vaikus'], [['tėtis', 'tėtį', 'tėčio'], 1, 'panašus į ką? → į tėtį'], [['Jai', 'Ji', 'Ją'], 0, 'kam? → jai … metai'], [['mokytoją', 'mokytojos', 'mokytoja'], 2, 'dirbti kuo? → mokytoja'], [['buvome', 'buvo', 'bus'], 1, 'tą dieną jie → buvo'], [['susitikome', 'susitiko', 'susitiksime'], 2, 'kitą mėnesį mes → susitiksime']]
},
r6: {
  s: [['Arnas', 'Liepa, kas ta moteris nuotraukoje? Ji labai panaši į tave!'], ['Liepa', 'Tai mano sesuo Austėja. Mes – dvynės.'], ['Arnas', 'Nežinojau, kad turi seserį! Ar jūs abi gydytojos?'], ['Liepa', 'Ne, Austėja yra virėja. Ji dirba laive.'], ['Arnas', 'Laive? Ar dažnai ją matai?'], ['Liepa', 'Tik du kartus per metus, vasarą ir per Kalėdas. Bet kasdien rašome viena kitai žinutes.'], ['Arnas', 'O kuri iš jūsų vyresnė?'], ['Liepa', 'Aš! Gimiau dešimt minučių anksčiau.'], ['Arnas', 'Ar jūsų charakteriai irgi panašūs?'], ['Liepa', 'Visai ne. Aš rami, mėgstu būti namie, o ji visada nori keliauti ir šokti.'], ['Arnas', 'O mes su broliu labai panašūs. Abu nemėgstame anksti keltis!']],
  ex: ['Liepa turi seserį.', true],
  items: [['Abi seserys dirba ligoninėje.', false], ['Seserys susitinka kiekvieną mėnesį.', false], ['Liepa yra vyresnė už Austėją.', true], ['Liepa mėgsta šokti ir keliauti.', false], ['Arnas turi brolį.', true]]
},
r7: {
  about: 'lietuviškus vardus', title: 'Lietuviški vardai',
  p: ['Ar žinote, kad daug lietuviškų vardų atėjo iš gamtos? Rūta – tai gėlė, Eglė ir Ąžuolas – medžiai, o Aušra – ankstyvo ryto šviesa.', 'Dabar tėvai dažnai renkasi trumpus vardus, pavyzdžiui, Lukas, Jonas arba Ema. Juos lengva ištarti ir kitose šalyse.', 'Lietuvių pavardės taip pat įdomios. Jeigu vyro pavardė Kazlauskas, jo žmona dažniausiai yra Kazlauskienė, o dukra – Kazlauskaitė. Bet dabar moterys gali turėti ir trumpą pavardę, pavyzdžiui, Kazlauskė.', 'Lietuvoje žmonės švenčia ne tik gimtadienį, bet ir vardo dieną. Tada jie dažnai vaišina kolegas tortu arba saldainiais. Birželio 24 dieną yra Joninės. Šią dieną sveikiname visus Jonus ir Janinas.', 'Kai kalbame su žmogumi, jo vardą truputį pakeičiame: „Labas, Jonai!“, „Labas, Egle!“ Nebijokite, tai tas pats vardas!'],
  ex: { q: 'Daug lietuviškų vardų atėjo iš', o: ['filmų.', 'gamtos.', 'kitų šalių.'], a: 1 },
  items: [
    { q: 'Rūta yra', o: ['medis.', 'gėlė.', 'upė.'], a: 1 },
    { q: 'Trumpus vardus patogu turėti, nes juos', o: ['lengva ištarti užsienyje.', 'greitai parašome.', 'mėgsta seneliai.'], a: 0 },
    { q: 'Kazlauskaitė yra Kazlausko', o: ['žmona.', 'mama.', 'dukra.'], a: 2 },
    { q: 'Birželio 24 dieną sveikiname', o: ['Jonus.', 'Lukus.', 'Tomus.'], a: 0 },
    { q: 'Kai kalbame su Egle, sakome', o: ['„Labas, Eglė!“', '„Labas, Egle!“', '„Labas, Eglę!“'], a: 1 }
  ]
},
r8: {
  title: 'Motinos diena',
  text: `Motinos diena Lietuvoje yra {0} gegužės sekmadienį. Ši šventė atsirado maždaug prieš šimtą metų. Tą dieną vaikai sveikina savo mamas ir {1}. Maži vaikai darželyje piešia {2} atvirukus, o suaugusieji perka gėlių. Vaikai, {3} mamos gyvena toli, joms būtinai paskambina.

Dažnai visa šeima susitinka prie {4} stalo ir valgo pyragą su {5}. Jeigu oras gražus, visi kartu eina pasivaikščioti į parką. Mama tą dieną ilsisi: indus plauna tėtis ir vaikai.

Tėvo diena yra birželio pradžioje. {6} vaikai taip pat ruošia dovanas.`,
  gaps: [[['pirmas', 'pirmą', 'pirmo'], 1, 'kada? → pirmą sekmadienį'], [['močiutės', 'močiučių', 'močiutes'], 2, 'sveikina ką? → močiutes'], [['gražūs', 'gražius', 'gražių'], 1, 'piešia kokius atvirukus? → gražius'], [['kurių', 'kurie', 'kuriuos'], 0, 'kieno mamos? vaikų → kurių'], [['didelis', 'didelį', 'didelio'], 2, 'prie kokio stalo? → prie didelio'], [['uogomis', 'uogos', 'uogas'], 0, 'su kuo? → su uogomis'], [['Tėčiai', 'Tėčiams', 'Tėčius'], 1, 'ruošia kam? → tėčiams']]
},
w1: {
  icon: '📺', ad: ['Televizijos laida „Mano šeima“ ieško naujų dalyvių!', 'Papasakokite apie savo šeimą ir laimėkite kelionę.', 'Dalyvio anketa: manoseima-tv.lt'], title: 'DALYVIO ANKETA',
  q: ['Koks jūsų vardas, kokia pavardė?', 'Kur ir kada gimėte?', 'Kiek žmonių yra jūsų šeimoje?', 'Kuo dirba jūsų žmona, vyras arba tėvai?', 'Ką jūsų šeima mėgsta veikti kartu?', 'Kodėl norite dalyvauti laidoje?'],
  model: ['Ivanas Petrovas.', 'Gimiau Minske 1991 metų gegužės 15 dieną.', 'Mūsų šeimoje yra trys žmonės: aš, žmona ir dukra.', 'Mano žmona Irina dirba buhaltere banke.', 'Mes mėgstame keliauti ir žaisti stalo žaidimus.', 'Noriu laimėti kelionę ir susipažinti su kitomis šeimomis.']
},
w2: {
  task: 'Jūsų šeimoje gimė vaikas.', what: 'žinutę draugams',
  bullets: ['kas ir kada gimė;', 'koks vaiko vardas ir kaip jis atrodo;', 'kada draugai gali ateiti į svečius.'],
  model: 'Mieli draugai! Turime gerą naujieną: kovo 3 dieną gimė mūsų sūnus Adomas. Jis sveria keturis kilogramus, jo akys mėlynos. Kviečiame į svečius kitą sekmadienį, trečią valandą. Ivanas ir Irina'
},
// Papildomos užduotys
l5: {
  about: 'vienos šeimos pomėgius', q: 'Ką kas mėgsta daryti?',
  who: ['Jolita', 'Remigijus', 'Adomas', 'Miglė', 'Močiutė', 'Senelis'],
  opts: ['fotografuoti', 'žvejoti', 'skaityti', 'megzti', 'piešti', 'groti gitara', 'gaminti maistą'], a: [2, 0, 5, 4, 6, 1],
  s: `M Jolita, ką jūsų šeima veikia laisvalaikiu?
F Visi turime ką veikti! Aš labai mėgstu skaityti. Per savaitę perskaitau vieną knygą.
M O jūsų vyras? Ar jis irgi mėgsta knygas?
F Ne, Remigijui skaityti nuobodu. Jis mėgsta fotografuoti. Mūsų namuose ant visų sienų kabo jo nuotraukos!
M Gražu! O sūnus? Gal irgi fotografuoja?
F Ne, Adomas groja gitara. Kiekvieną vakarą namie turime koncertą!
M Linksma! O dukra Miglė?
F Miglė mėgsta piešti. Ji piešia gyvūnus, dažniausiai kates.
M Kokia įdomi šeima! Ar močiutė ir senelis gyvena su jumis?
F Taip. Močiutė anksčiau daug mezgė, bet dabar ji blogai mato. Todėl ji gamina maistą visai šeimai. Jai tai labai patinka.
M Jums labai pasisekė! O senelis turbūt žiūri televizorių?
F Ne, savaitgalį jis važiuoja prie ežero žvejoti. Kartais grįžta be žuvies, bet visada laimingas.
M Suprantu jį. Prie ežero gera ir ramu.
F Tada kitą kartą važiuokite kartu su juo!
M Mielai!`
},
l6: {
  about: 'radijo pokalbį su penkių vaikų tėvu',
  ex: ['Donatas turi penkis vaikus.', 1],
  items: [
    ['Jauniausias Donato vaikas yra berniukas.', 0],
    ['Pusryčius gamina žmona.', 0],
    ['Vaikai padeda namuose.', 1],
    ['Šeima važinėja paprastu automobiliu.', 0],
    ['Penktadienio vakarą tėvai išeina be vaikų.', 1]
  ],
  s: `F Šiandien mūsų svečias – Donatas. Jis augina penkis vaikus! Donatai, kiek metų jūsų vaikams?
M Vyriausiam sūnui šešiolika, o jauniausiai dukrai – tik dveji.
F Koks yra jūsų rytas?
M Keliuosi pirmas ir gaminu pusryčius. Žmona tada žadina vaikus. Turime tik vieną vonios kambarį, todėl ryte prie jo visada eilė!
F Ar vaikai padeda namuose?
M Taip, kiekvienas turi savo darbą. Vyresni plauna indus, o mažesni tvarko žaislus.
F O kokį automobilį turite?
M Mažą autobusą! Paprastame automobilyje mums visiems per mažai vietos.
F Ar turite laiko sau?
M Nedaug. Bet penktadienio vakarą pas vaikus ateina močiutė, o mes su žmona einame į kiną.
F Ar norėtumėte dar vieno vaiko?
M Ne, ačiū! Dabar norime šuns.`
},
r9: {
  l: [
    'Sveika, mama,\nturiu {0} naujieną: mums gimė sūnus! Žmona {1} sūnus jaučiasi gerai. Rytoj jie grįš {2} ligoninės. Mūsų dukra labai džiaugiasi, {3} dabar turi brolį.\nMartynas',
    'Mielas Martynai,\nsveikiname jus! Norime greičiau {4} pamatyti. Atvažiuosime sekmadienį ir atvešime ne žaislų, {5} šiltų drabužių. Jie jau guli {6} stalo!\nMama'
  ],
  cards: ['didelę', 'ir', 'iš', 'kad', 'jį', 'o', 'ant', 'jam', 'į'],
  why: ['žmona ir sūnus', 'grįš iš kur? → iš ligoninės', 'džiaugiasi, kad turi brolį', 'pamatyti ką? anūką → jį', 'ne žaislų, o drabužių', 'guli kur? → ant stalo']
},
r10: {
  ask: 'Ką sesuo sako broliui?', who: ['Brolis', 'Sesuo'],
  q: [
    'Labas, Rūta! Ar žinai, kad mamai greitai bus šešiasdešimt metų?',
    'Gal pakviesime visus į restoraną?',
    'Gerai, bet kas gamins maistą? Bus trisdešimt žmonių!',
    'Puiki mintis. O ką padovanosime?',
    'Tai brangu, bet jeigu visi duosime pinigų, užteks.',
    'Gerai. Tik nieko nesakyk mamai!',
    'Tada sutarta. Iki!'
  ],
  opts: [
    'Mama restoranų nemėgsta. Geriau švęskime sodyboje.',
    'Aš irgi taip galvoju. Paskambinsiu tetai ir paklausiu, kiek ji gali duoti.',
    'Žinoma! Jau galvoju, kaip švęsime.',
    'Tikrai nesakysiu. Ji sužinos tik per šventę!',
    'Kiekviena šeima atveš po vieną patiekalą. O tortą užsakysiu aš.',
    'Ne, vestuvės bus tik kitais metais.',
    'Ji seniai nori pamatyti Paryžių. Gal nupirkime kelionę?'
  ],
  a: [2, 0, 4, 6, 1, 3]
},
r11: {
  kind: 'ad',
  t: [
    ['VASAROS STOVYKLA', 'Kviečiame 8–13 metų vaikus! Savaitė miške: žygiai, plaukimas ir dainos prie laužo. Vaikai gyvena nameliuose po keturis. Telefonais galima naudotis tik vakare, vieną valandą. Kaina – 290 eurų, antram tos pačios šeimos vaikui – 250.'],
    ['ŠEIMOS FOTOGRAFĖ', 'Fotografuoju šeimas namuose, parke arba prie jūros. Su mažais vaikais dirbu jau dešimt metų. Turiu gražių drabužių vaikams – galėsite pasiskolinti. Po savaitės gausite 50 nuotraukų ir vieną didelę nuotrauką ant sienos.'],
    ['VAIKŲ GIMTADIENIAI', 'Klounas Bimas atvažiuos pas jus su balionais, muzika ir triušiu! Žaidžiame lauke arba viduje. Tortą galite užsisakyti pas mus arba iškepti patys. Savaitgalį kaina didesnė. Skambinkite bent prieš dvi savaites.']
  ],
  ex: ['Čia vaikai kelias dienas gyvena be tėvų.', 0],
  items: [
    ['Darbo dienomis tai kainuoja pigiau.', 2],
    ['Vaikai gali pasiskolinti drabužių.', 1],
    ['Vaikai negali visą dieną naudotis telefonu.', 0],
    ['Čia vaikai pamatys gyvūną.', 2],
    ['Jeigu važiuoja du broliai, už vieną mokėsite mažiau.', 0],
    ['Rezultato reikia laukti septynias dienas.', 1]
  ]
},
r12: {
  l: [
    'Miela sese,\n{0} mus viskas gerai. Vaikai jau dideli: Jokūbas eina {1} mokyklą, o Barbora – į darželį. Mama kiekvieną dieną klausia, {2} tu atvažiuosi: vasarą ar rudenį? Tėtis pastatė namelį sode, {3} dabar turime daug vietos svečiams.\nDovydas',
    'Mielas Dovydai,\nlabai jūsų pasiilgau! Atvažiuosiu ne vasarą, o žiemą, {4} Kalėdas. Atskrisiu ne viena, o {5} savo draugu Adamu. Labai noriu, {6} jis pamatytų Lietuvą. Galime miegoti ir ant grindų!\nAgota'
  ],
  gaps: [['pas'], ['į'], ['kada', 'kuomet'], ['todėl', 'tad', 'taigi', 'tai', 'ir', 'kur', 'kuriame'], ['per', 'prieš', 'apie'], ['su'], ['kad', 'jog']],
  why: ['eina kur? → į mokyklą', 'kada? → vasarą ar rudenį', 'yra namelis → todėl turime daug vietos', 'kada? → per Kalėdas', 'ne viena → su draugu', 'noriu, kad jis pamatytų']
},
r13: {
  ex: { q: 'Kviečiame į mūsų vestuves birželio 12 d.! Ar ateisite, parašykite iki gegužės 1 d.', o: ['Vestuvės bus gegužės mėnesį.', 'Svečiai turi atsakyti iki gegužės.', 'Vestuvės jau buvo.'], a: 1 },
  items: [
    { q: 'Močiute, nupiešiau tau katę. Tai dovana tavo gimtadieniui! Austėja', o: ['Anūkė dovanoja piešinį.', 'Anūkė nori turėti katę.', 'Šiandien anūkės gimtadienis.'], a: 0 },
    { q: 'Vasarą vaikų darželis nedirba. Jūsų vaikų vėl laukiame nuo rugpjūčio 25 d.', o: ['Darželis dirba visą vasarą.', 'Vaikai į darželį grįš vasaros pabaigoje.', 'Darželis dirbs tik žiemą.'], a: 1 },
    { q: 'Brangieji, mums gimė dukra Elzė! Ji sveika, mama jaučiasi puikiai. Laimingas tėtis', o: ['Šeimoje dabar yra kūdikis.', 'Dukra serga.', 'Mama jaučiasi blogai.'], a: 0 },
    { q: 'Dovydai, šiandien tu paimk sesę iš mokyklos, aš būsiu susitikime. Pamokos baigiasi antrą. Tėtis', lead: 'Dovydas turi', o: ['eiti į susitikimą.', 'nuvesti sesę į mokyklą.', 'antrą valandą būti prie mokyklos.'], a: 2 },
    { q: 'Šeimos bilietas (2 suaugusieji ir iki 3 vaikų) – 25 Eur.', o: ['Šį bilietą gali pirkti tėvai su dviem vaikais.', 'Kiekvienas mokės po 25 eurus.', 'Bilietas tinka penkiems suaugusiesiems.'], a: 0 },
    { q: 'Teta Regina atvažiuos ne penktadienį, o šeštadienį. Pasitiksi? Mama', o: ['Teta neatvažiuos.', 'Teta atvažiuos penktadienį.', 'Teta atvažiuos diena vėliau.'], a: 2 }
  ]
},
r14: {
  text: `Miela pussesere,
klausei apie mūsų {0}, tai rašau viską. Mano seneliai jau nedirba, jie yra {1}. Jie gyvena kaime ir {2} daržoves. Vyresnysis brolis Kazys pernai {3}, jo žmona Rasa yra mokytoja. Jie laukia kūdikio, todėl greitai aš būsiu {4}!
Jaunesnioji sesuo Saulė dar {5} mokykloje, jai šešiolika metų. Ji labai panaši į mamą.
O aš? Aš gyvenu Kaune {6}, bet man nenuobodu: turiu katiną Murklį ir daug draugų. Kada atvažiuosi mūsų visų aplankyti?
Rūta`,
  gaps: [
    [['šeimą', 'orą', 'darbą'], 0],
    [['studentai', 'vaikai', 'pensininkai'], 2, 'seneliai jau nedirba → pensininkai'],
    [['augina', 'skaito', 'siuva'], 0, 'daržoves augina'],
    [['ištekėjo', 'vedė', 'išsiskyrė'], 1, 'vyras vedė, moteris ištekėjo'],
    [['teta', 'močiutė', 'mama'], 0, 'brolis turės vaiką → aš būsiu teta'],
    [['moko', 'mokosi', 'vėluoja'], 1, 'jai šešiolika metų → ji dar mokosi'],
    [['kartu', 'dažnai', 'viena'], 2, 'be šeimos → viena']
  ]
},
w3: {
  pic: 'P07', task: 'Paveikslėlyje matote, kaip šiandien dirba jūsų šeima. Parašykite draugei žinutę',
  bullets: ['kur jūs esate', 'koks yra oras', 'ką kas daro', 'ką veiksite po darbo'],
  model: 'Labas, Lauryna! Šiandien visi dirbame sodyboje. Oras gražus ir šiltas. Žmona valo langus, sūnus taiso stalą, o dukra dirba darže. Vakare kepsime mėsą ir ilsėsimės. Atvažiuok pas mus!'
},
s1: ['Papasakokite apie save: kas jūs, iš kur esate?', 'Papasakokite apie savo šeimą.', 'Kaip atrodo jūsų geriausias draugas arba draugė?', 'Koks jūsų charakteris?', 'Ką jūsų šeima veikia savaitgalį?'],
s2: { pics: ['A07', 'A01'], topic: 'šeimą', q: ['Ar jūsų šeima didelė?', 'Kaip dažnai matote savo tėvus?', 'Ką jūsų šeima mėgsta veikti kartu?'], ask: ['Ar jūs turite brolių arba seserų?', 'Kur gyvena jūsų tėvai?'] },
s3: {
  icon: '📸', about: 'šeimos nuotraukas',
  ad: ['Šeimos nuotraukos prie jūros!', 'Fotografė Ieva Jankutė laukia jūsų Nidoje.', 'Visą liepos mėnesį, kasdien nuo 18 iki 21 val.', 'Viena valanda – 90 Eur. Gausite 20 nuotraukų.', 'Galima ateiti su šunimi!', 'Registracija telefonu +370 600 77 123.'],
  q: ['Kur dirba fotografė Ieva Jankutė?', 'Kurį mėnesį galima pas ją ateiti?', 'Nuo kelintos iki kelintos valandos ji dirba?', 'Kiek kainuoja viena valanda ir kiek nuotraukų gausite?', 'Ar galima ateiti su gyvūnu?'],
  a: ['Ji dirba Nidoje, prie jūros.', 'Pas ją galima ateiti liepos mėnesį.', 'Ji dirba nuo šeštos iki devintos valandos vakaro.', 'Viena valanda kainuoja devyniasdešimt eurų. Gausime dvidešimt nuotraukų.', 'Taip, galima ateiti su šunimi.']
},
lex: [['pilietybė', 'гражданство'], ['tautybė', 'национальность'], ['leidimas gyventi', 'вид на жительство'], ['panašus į', 'похож на'], ['dvyniai', 'близнецы'], ['uošvė', 'тёща'], ['auklė', 'няня'], ['anūkas', 'внук'], ['megzti (mezga)', 'вязать'], ['smėlis', 'песок'], ['ištarti', 'произнести'], ['laimėti', 'выиграть']]
});
