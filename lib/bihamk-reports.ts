// SAMODEJNO ZAJETO: BIHAMK stanje na cestah (BiH, bihamk.ba/spi).
export interface BihReportGroup { label: string; items: { title: string; text: string }[] }
export const BIHAMK_REPORTS: BihReportGroup[] = [
 {
  "label": "Autoceste",
  "items": [
   {
    "title": "Sarajevo zapad-Lepenica",
    "text": "Zbog izvođenja neophodnih radova na A-1 Sarajevo zapad-Lepenica, saobraćaj je preusmjeren u preticajnu traku."
   },
   {
    "title": "Zenica jug-Zenica sjever",
    "text": "Zbog sanacije potpornog zida na ulazu u tunel Klopče, saobraća se usporeno, a radovi se izvode u desnoj traci."
   }
  ]
 },
 {
  "label": "Magistralne ceste",
  "items": [
   {
    "title": "Dobro Polje-Miljevina",
    "text": "09.11.2026. godine - Kako smo upravo obaviješteni iz Policijske stanice Foča, počelo je saobraćanje vozila do 30 tona na magistralnoj cesti Dobro Polje-Miljevina."
   },
   {
    "title": "Jablanica-Blidinje",
    "text": "Dozvoljen je saobraćaj za vozila do 3,5 tone, dok je za vozila preko 3,5 t saobraćaj i dalje obustavljen."
   },
   {
    "title": "Podromanija-Sumbulovac (prevoj Romanija)",
    "text": "Zbog radova na izgradnji dodatne trake za spora vozila na magistralnom putu Podromanija-Sumbulovac, prevoj Romanija (uspon iz pravca Podromanije) dolazit će do povremenih obustava saobraćaja."
   },
   {
    "title": "Mostar-Čitluk-brdo Hum",
    "text": "U toku su sanacioni radovi, zbog čega se svakog dana (osim nedjelje), saobraća usporeno, naizmjeničnim propuštanjem vozila."
   },
   {
    "title": "Grude-Privalj",
    "text": "Na magistralnoj cesti Grude-Privalj, zbog radova na izgradnji pješačke staze svaki dan osim nedjelje od 05 do 16 sati saobraća se naizmjenično, jednom trakom."
   },
   {
    "title": "Lončari-Pelagićevo",
    "text": "U toku je izgradnja kružne raskrsnice, zbog čega se putnička vozila usmjeravaju na alernativni pravac, dok teretna vozila prolaze kroz raskrsnicu. Obavezno je poštivanje postavljene signalizacije."
   },
   {
    "title": "Izmjena režima saobraćaja u Bužimu",
    "text": "Na magistralnoj cesti M-4.3 u Bužimu, zbog urušavanja potpornog zida i pješačke staze na dionici između Doma zdravlja i Osnovne škole u Bužimu ( dužini od 35 metara) putnička vozila saobraćaju naizmjenično, jednom trakom, dok je saobaćaj obustavljen za teretna vozila."
   },
   {
    "title": "Čevljanovići-Nišići",
    "text": "Zbog izgradnje pješačke staze, svakog radnog dana, u vremenu od 7 do 18 sati, saobraća se usporeno-jednom trakom."
   },
   {
    "title": "Husino-Šićki Brod",
    "text": "Na magistralnoj cesti Husino-Šićki Brod zbog radova saobraća se usporeno od 07 do 16 sati, uz regulaciju semafora."
   },
   {
    "title": "Srbljani-Bosanska Krupa",
    "text": "Zbog oštećenja na mostu, zabranjen je saobraćaj za vozila čija ukupna masa prelazi 20 tona (osim autobusa), dok vozila do 20 tona preko mosta saobraćaju naizmjenično, jednom trakom. Alternativni pravac za vozila iznad 20 tona je Srbljani-Cazin-Ljusina."
   },
   {
    "title": "Brod na Drini-GP Hum/Šćepan Polje",
    "text": "Zbog brojnih odrona i opasnosti od klizišta na magistralnom putu Brod na Drini-GP Hum/Šćepan Polje putnička vozila saobraćaju otežano, dok teretna ne mogu proći."
   }
  ]
 },
 {
  "label": "Regionalne ceste",
  "items": [
   {
    "title": "Priboj–Sapna",
    "text": "Na regionalnoj cesti R-456 Priboj–Sapna zbog sanacionih radova svakog dana (osim nedjelje) u vremenu od 7 do 17 sati saobraća se usporeno, naizmjeničnim propuštanjem vozila."
   },
   {
    "title": "Most Ostrožac",
    "text": "na regionalnoj cesti R-437 na mostu Ostrožac, zbog radova od 08 do 16 sati svakog radnog dana, povremeno se obustavlja saobraćaj (jedan sat obustava, jedan sat propuštanje vozila)."
   },
   {
    "title": "Kakanj-Visoko",
    "text": "U mjestu Ćatići (od mosta preko rijeke Bosne prema raskrsnici sa R-466), zbog postavljanja završnog sloja asfalta, do kraja godine, u vremenu od 07 do 17 sati obustavlja se saobraćaj."
   },
   {
    "title": "R-445 Zenica-Lašva",
    "text": "Zbog izvođenja radova na demontaži vanjskog objekta klasirnice, danas (nedjelja, 27. 12. 2026.) u vremenu od 07:00 do 17:00 sati bit će obustavljen saobraćaj (u mjestu Raspotočje, kod spoja cesta R-445 i R-457a). Za vrijeme obustave saobraćaj će biti preusmjeren na alternativne putne pravce uz postavljenu privremenu saobraćajnu signalizaciju."
   },
   {
    "title": "Rudo-Granični prelaz Uvac",
    "text": "Zbog oštećenja mosta, zabranjen je saobraćaj za teretna vozila i autobuse, dok je za putnička vozila brzina kretanja na mostu ograničena na 20 km/h."
   }
  ]
 }
];
