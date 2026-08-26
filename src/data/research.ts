import type { Country, Evidence, Hub, Transfer } from "../types";

export const SNAPSHOT_ID = "research-2026-08-24-v1";
export const SNAPSHOT_DATE = "24 augustus 2026";

export const evidence: Evidence[] = [
  {
    id: "safety-vn",
    label: "NederlandWereldwijd · reisadvies Vietnam",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/vietnam",
    checkedAt: "24-08-2026",
    scope: "Vietnam; veiligheid, zorg en inreiscontext",
    status: "bevestigd",
    type: "bronfeit",
    note: "Geel reisadvies; gezondheidszorg is beperkt en verkeersrisico vraagt aandacht.",
  },
  {
    id: "safety-my",
    label: "NederlandWereldwijd · reisadvies Maleisië",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/maleisie",
    checkedAt: "24-08-2026",
    scope: "Maleisië; veiligheid, zorg en regionale uitzonderingen",
    status: "bevestigd",
    type: "bronfeit",
    note: "Meeste onderzochte hubs vallen in geel gebied; specifieke eilanden rond Sabah zijn oranje.",
  },
  {
    id: "safety-th",
    label: "NederlandWereldwijd · reisadvies Thailand",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/thailand",
    checkedAt: "24-08-2026",
    scope: "Thailand; veiligheid en regionale uitzonderingen",
    status: "bevestigd",
    type: "bronfeit",
    note: "Meeste onderzochte hubs vallen in geel gebied; grensgebieden kennen oranje/rode zones.",
  },
  {
    id: "safety-sg",
    label: "NederlandWereldwijd · reisadvies Singapore",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/singapore",
    checkedAt: "24-08-2026",
    scope: "Singapore; veiligheid, zorg en inreiscontext",
    status: "bevestigd",
    type: "bronfeit",
    note: "Groen reisadvies; goede verzekering blijft nodig.",
  },
  {
    id: "safety-id",
    label: "NederlandWereldwijd · reisadvies Indonesië",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/indonesie",
    checkedAt: "24-08-2026",
    scope: "Indonesië en Bali; veiligheid, verkeer, zorg en natuurgeweld",
    status: "bevestigd",
    type: "bronfeit",
    note: "Bali valt in geel gebied; verkeer, vulkanische activiteit en zorg buiten steden vragen aandacht.",
  },
  {
    id: "safety-tw",
    label: "NederlandWereldwijd · reisadvies Taiwan",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/taiwan",
    checkedAt: "24-08-2026",
    scope: "Taiwan; veiligheid en inreiscontext",
    status: "bevestigd",
    type: "bronfeit",
    note: "Groen reisadvies op de controlepeildatum.",
  },
  {
    id: "safety-jp",
    label: "NederlandWereldwijd · reisadvies Japan",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/japan",
    checkedAt: "24-08-2026",
    scope: "Japan; veiligheid, zorg en regionale uitzonderingen",
    status: "bevestigd",
    type: "bronfeit",
    note: "Groen voor de onderzochte hubs; afgesloten delen van Fukushima zijn rood.",
  },
  {
    id: "safety-lk",
    label: "NederlandWereldwijd · reisadvies Sri Lanka",
    url: "https://www.nederlandwereldwijd.nl/reisadvies/sri-lanka",
    checkedAt: "24-08-2026",
    scope: "Sri Lanka; veiligheid, zorg en actuele denguecontext",
    status: "bevestigd",
    type: "bronfeit",
    note: "Geel reisadvies; zorg buiten grotere steden is beperkt en dengue is een actuele aandachtspunt.",
  },
  {
    id: "flight-vn-th",
    label: "Schiphol · nieuwe rechtstreekse routes 2026",
    url: "https://www.schiphol.nl/en/aviation-partnerships/news/new-airlines-and-destinations-at-schiphol-this-summer/",
    checkedAt: "24-08-2026",
    scope: "AMS–Hanoi en AMS–Bangkok in zomerseizoen 2026",
    status: "bevestigd",
    type: "bronfeit",
    note: "Voor voorjaar 2027 is de dienstregeling nog niet als bevestigd behandeld.",
  },
  {
    id: "flight-sg",
    label: "KLM · Amsterdam–Singapore",
    url: "https://www.klm.nl/nl-nl/vluchten-amsterdam-naar-singapore-stad",
    checkedAt: "24-08-2026",
    scope: "Directe heenreis AMS–SIN; gepubliceerde indicatieve vliegtijd",
    status: "bevestigd",
    type: "bronfeit",
    note: "KLM publiceert 12 uur en 15 minuten voor de directe heenreis; planning kan wijzigen.",
  },
  {
    id: "flight-jp",
    label: "KLM · Amsterdam–Tokyo",
    url: "https://www.klm.nl/nl-nl/vluchten-amsterdam-naar-tokyo",
    checkedAt: "24-08-2026",
    scope: "Directe heenreis AMS–NRT; gepubliceerde indicatieve vliegtijd",
    status: "bevestigd",
    type: "bronfeit",
    note: "KLM publiceert 13 uur en 15 minuten voor de directe route naar Narita; planning kan wijzigen.",
  },
  {
    id: "flight-missing",
    label: "Vluchtinventaris voorjaar 2027",
    checkedAt: "24-08-2026",
    scope: "AMS-routes die nog niet gericht zijn gecontroleerd",
    status: "ontbrekend",
    type: "redactionele interpretatie",
    note: "Geen route, duur of prijs invullen totdat een actuele luchtvaartbron is gecontroleerd.",
  },
  {
    id: "tourism-vn",
    label: "Vietnam Tourism · destinations",
    url: "https://vietnam.travel/place-to-go",
    checkedAt: "24-08-2026",
    scope: "Hanoi, Ninh Binh en Hoi An; bestemmingstype en bereikbare regio's",
    status: "bevestigd",
    type: "bronfeit",
  },
  {
    id: "tourism-my",
    label: "Tourism Malaysia · travel guide",
    url: "https://www.malaysia.travel/",
    checkedAt: "24-08-2026",
    scope: "Kuala Lumpur, Penang en Langkawi; bestemmingstype",
    status: "bevestigd",
    type: "bronfeit",
  },
  {
    id: "tourism-th",
    label: "Tourism Authority of Thailand · destinations",
    url: "https://www.tourismthailand.org/Destinations",
    checkedAt: "24-08-2026",
    scope: "Bangkok, Chiang Mai en Krabi; bestemmingstype",
    status: "bevestigd",
    type: "bronfeit",
  },
  {
    id: "tourism-sg",
    label: "Singapore Tourism Board · precincts",
    url: "https://www.stb.gov.sg/about-stb/media-publications/media-centre/take-a-singapoliday--explore-singapore-s-vibrant-precincts-by-embarking-on-a-mini-holiday/",
    checkedAt: "24-08-2026",
    scope: "Civic District, Katong en Sentosa als afzonderlijke verblijfssferen",
    status: "bevestigd",
    type: "bronfeit",
  },
  {
    id: "transport-sg",
    label: "Land Transport Authority · rail network",
    url: "https://www.lta.gov.sg/content/ltagov/en/getting_around/public_transport/rail_network.html",
    checkedAt: "24-08-2026",
    scope: "Singapore; bereikbaarheid per MRT en LRT",
    status: "bevestigd",
    type: "bronfeit",
    note: "Exacte deur-tot-deurtijden blijven route- en tijdstipafhankelijk.",
  },
  {
    id: "tourism-id",
    label: "Indonesia Travel · Bali en Ubud",
    url: "https://www.indonesia.travel/id/en/destination/bali-nusa-tenggara/bali/ubud",
    checkedAt: "24-08-2026",
    scope: "Bali; Ubud en regionale bestemmingstypen",
    status: "bevestigd",
    type: "bronfeit",
  },
  {
    id: "tourism-reference",
    label: "Nationale toerismeportalen · referentielanden",
    url: "https://www.japan.travel/en/destinations/",
    checkedAt: "24-08-2026",
    scope: "Taiwan, Japan en Sri Lanka; eerste hubinventaris",
    status: "geschat",
    type: "redactionele interpretatie",
    note: "Hubkeuze is op gelijk vergelijkingsniveau gebracht; transferdiepte volgt later.",
  },
  {
    id: "climate-estimate",
    label: "World Bank Climate Change Knowledge Portal · historische klimaatprofielen",
    url: "https://climateknowledgeportal.worldbank.org/",
    checkedAt: "24-08-2026",
    scope: "Maart, april en mei; land-/regio-oriëntatie, geen weersverwachting",
    status: "geschat",
    type: "redactionele interpretatie",
    note: "Kwalitatieve samenvatting; microklimaat per hub en voorjaar 2027 zijn nog niet gericht gevalideerd.",
  },
  {
    id: "budget-estimate",
    label: "MVP-werkraming · nog zonder marktvalidatie",
    checkedAt: "24-08-2026",
    scope: "2 volwassenen + Floris, eigen stoel, 20 nachten, comfortabel middenniveau",
    status: "geschat",
    type: "redactionele interpretatie",
    note: "Alle banden zijn uitsluitend een zichtbare werkhypothese. Vlucht, hotel en lokaal transport moeten later per route worden geprijsd.",
  },
  {
    id: "map-estimate",
    label: "OpenStreetMap · globale plaatspositie",
    url: "https://www.openstreetmap.org/",
    checkedAt: "24-08-2026",
    scope: "Indicatieve SVG-positionering van hubs",
    status: "geschat",
    type: "afgeleide berekening",
    note: "De kaart ondersteunt alleen volgorde en geografie; lijnen zijn geen reistijd.",
  },
  {
    id: "transfer-vn",
    label: "Vietnam Railways + Vietnam Tourism · routewerkraming",
    url: "https://dsvn.vn/",
    checkedAt: "24-08-2026",
    scope: "Hanoi–Ninh Binh en noord–centraal Vietnam",
    status: "geschat",
    type: "redactionele interpretatie",
    note: "Deur-tot-deurbanden bevatten stations- en voortransport; dienstregeling 2027 ontbreekt.",
  },
  {
    id: "transfer-my",
    label: "Penang Global Tourism · suggested itineraries 2026",
    url: "https://mypenang.gov.my/uploads/downloads/PTF-ENG2026-1-.pdf",
    checkedAt: "24-08-2026",
    scope: "Penang–Langkawi en Penang–Kuala Lumpur",
    status: "geschat",
    type: "redactionele interpretatie",
    note: "Bron noemt transportopties en kale reistijden; deur-tot-deurband is afgeleid.",
  },
  {
    id: "transfer-generic",
    label: "Gericht transferonderzoek nog uit te voeren",
    checkedAt: "24-08-2026",
    scope: "Overige hubparen en voorjaar 2027",
    status: "ontbrekend",
    type: "redactionele interpretatie",
    note: "De interface toont een waarschuwing in plaats van een ongedocumenteerde routeclaim.",
  },
];

const hub = (
  countryId: string,
  id: string,
  name: string,
  region: string,
  coordinates: [number, number],
  recommendedNights: [number, number],
  intro: string,
  character: string,
  contribution: string,
  dayTrips: string[],
  arrival: string,
  practical: string,
  floris: string,
  omitReason: string,
  evidenceIds: string[],
): Hub => ({
  countryId,
  id,
  name,
  region,
  coordinates,
  recommendedNights,
  intro,
  character,
  contribution,
  dayTrips,
  arrival,
  practical,
  floris,
  omitReason,
  evidenceIds: [...evidenceIds, "map-estimate"],
});

const vnHubs = [
  hub("vietnam", "hanoi", "Hanoi", "Noord", [105.83, 21.03], [5, 7], "Hoofdstedelijke basis voor oud-stadse cultuur en het noorden.", "Gelaagd, levendig, culinair", "Sterke cultuurstart en internationale aankomstpoort.", ["Oude wijk", "Musea en tempels", "Dagroute naar kalksteenlandschap"], "Noi Bai en treinstation geven meerdere vervolgroutes.", "Druk verkeer vraagt bewuste loop- en taxikeuzes.", "Veel voorzieningen, maar prikkels en oversteken vragen extra regie.", "Niet kiezen als rust direct na de lange vlucht het zwaarst weegt.", ["tourism-vn", "safety-vn"]),
  hub("vietnam", "ninh-binh", "Ninh Binh", "Rode Rivierdelta", [105.97, 20.25], [4, 6], "Kleine regionale basis bij rivieren, karst en landelijk landschap.", "Natuur, langzaam, kleinschaliger", "Maakt natuur toegankelijk zonder dagelijks vanuit Hanoi te pendelen.", ["Trang An/Tam Coc-zone", "Hoa Lu", "Korte boot- en fietsuitstappen"], "Per trein of weg vanuit Hanoi; exacte 2027-route nog controleren.", "Afstanden tussen verblijf en uitstappen maken chauffeurkeuze relevant.", "Rustiger ritme; bootjes, hitte en autostoelbeschikbaarheid vooraf checken.", "Niet kiezen als de zwakke doorverbinding naar centraal Vietnam te veel reisdagen kost.", ["tourism-vn", "safety-vn"]),
  hub("vietnam", "hoi-an", "Hoi An", "Centraal", [108.34, 15.88], [6, 8], "Compacte erfgoedstad bij kust en het stedelijke netwerk van Da Nang.", "Erfgoed, eten, kust", "Combineert cultuur met een zachtere eindfase aan zee.", ["Historisch centrum", "Kustzone", "Da Nang-regio"], "Gebruikelijk via Da Nang; laatste transfer is nog niet voor 2027 geverifieerd.", "Centrum is compact; hitte en drukte variëren per dagdeel.", "Loopbare basis met voorzieningen; water, hitte en transfers blijven aandachtspunten.", "Niet kiezen als twee verre noord–zuidverplaatsingen de route onrustig maken.", ["tourism-vn", "safety-vn"]),
];

const myHubs = [
  hub("maleisie", "kuala-lumpur", "Kuala Lumpur", "Schiereiland west", [101.69, 3.14], [4, 6], "Grote stedelijke aankomstbasis met veel vervoer en voorzieningen.", "Modern, multicultureel, intens", "Zorgt voor vluchtlogica, eetcultuur en een zachte praktische landing.", ["Historische wijken", "Musea", "Stedelijke parken"], "KLIA ligt buiten de stad; luchthavenoverdracht telt als aparte belasting.", "Veel vervoer en zorg, maar afstanden en verkeer zijn aanzienlijk.", "Voorzieningen zijn sterk; plan koele rustmomenten en autostoel vooraf.", "Niet kiezen als een metropool te veel nachten wegneemt van natuur en kust.", ["tourism-my", "safety-my"]),
  hub("maleisie", "penang", "Penang", "Noordwest", [100.33, 5.41], [6, 8], "Eilandbasis rond George Town met cultuur, eten en heuvels.", "Erfgoed, straatleven, eten", "Voegt een sterke culturele laag toe zonder dagelijks van hotel te wisselen.", ["George Town", "Penang Hill", "Kust- en natuurzone"], "Bereikbaar per vlucht, trein plus weg of auto; modaliteit bepaalt frictie.", "Compacte kern, maar uitstappen liggen verspreid over het eiland.", "Veel eet- en verblijfkeuze; stoepen, hitte en verkeer wisselen per wijk.", "Niet kiezen als strandrust belangrijker is dan stedelijke cultuur.", ["tourism-my", "safety-my"]),
  hub("maleisie", "langkawi", "Langkawi", "Kedah", [99.79, 6.35], [6, 8], "Eilandbasis voor strand, mangrove en een trager slot van de reis.", "Kust, groen, herstel", "Brengt rust en natuur na twee stedelijkere bases.", ["Kust", "Mangrove/geopark", "Korte eilandroutes"], "Luchtverbinding is het eenvoudigste model; ferryalternatieven vragen actuele controle.", "Lokaal vervoer is vaker auto/taxi dan lopen.", "Rustig ritme is gunstig; autostoel en bootveiligheid vooraf organiseren.", "Niet kiezen als een extra vlucht of ferry niet opweegt tegen de rustwinst.", ["tourism-my", "safety-my"]),
];

const thHubs = [
  hub("thailand", "bangkok", "Bangkok", "Centraal", [100.5, 13.75], [4, 6], "Grote aankomstbasis voor stadsleven, tempels en riviercontext.", "Energiek, historisch, culinair", "Sterke cultuurstart met de meeste vervolgverbindingen.", ["Rivierzone", "Historische tempelgebieden", "Markten en musea"], "Twee luchthavens en grote afstanden maken de poortkeuze belangrijk.", "Openbaar vervoer is bruikbaar; hitte en spits vergroten de dagbelasting.", "Voorzieningen zijn sterk, maar prikkels en verkeer vragen korte dagen.", "Niet kiezen als een grote stad na de vlucht geen gezamenlijke prioriteit is.", ["tourism-th", "safety-th"]),
  hub("thailand", "chiang-mai", "Chiang Mai", "Noord", [98.98, 18.79], [6, 8], "Noordelijke stad met Lanna-cultuur en toegang tot groenere hooglanden.", "Cultuur, bergen, rustiger stad", "Voegt een ander regionaal karakter en natuurbereik toe.", ["Oude stad", "Doi Suthep-zone", "Berg- en botanische uitstappen"], "Bereikbaar per binnenlandse vlucht of lange trein; 2027-keuze nog valideren.", "Lokale ritten zijn nodig voor veel natuuruitstappen.", "Rustiger basis dan Bangkok; rookseizoen en luchtkwaliteit moeten live worden gecheckt.", "Niet kiezen zonder actuele luchtkwaliteitscontrole voor maart/april.", ["tourism-th", "safety-th"]),
  hub("thailand", "krabi", "Krabi", "Andaman-kust", [98.91, 8.09], [6, 8], "Kustbasis voor kalksteenlandschap, strand en bootuitstappen.", "Kust, rotslandschap, buiten", "Geeft de route een duidelijke natuur- en herstelfase.", ["Kustzones", "Kalksteenlandschap", "Bootroutes bij geschikt weer"], "Luchthaven plus wegtransfer; exacte verblijfsbasis verandert de duur.", "Boot- en weglogistiek zijn weers- en locatieafhankelijk.", "Rustdagen zijn makkelijk; zwemveiligheid, zon en bootkeuze vragen aandacht.", "Niet kiezen als bootafhankelijkheid en een extra binnenlandse vlucht te veel frictie geven.", ["tourism-th", "safety-th"]),
];

const sgHubs = [
  hub("singapore", "civic-district", "Civic District", "Centrum", [103.85, 1.29], [3, 5], "Centrale stadsbasis bij musea, rivier en historische kern.", "Stedelijk, cultureel, verbonden", "Efficiënte eerste basis met veel routes per MRT.", ["Musea", "Rivierzone", "Marina Bay"], "Changi naar centrum per rail of taxi; exacte deur-tot-deurroute apart plannen.", "Zeer goed verbonden, maar tropische hitte maakt middagrust relevant.", "Compacte dagdelen en veel binnenopties; kinderstoel in taxi vooraf regelen.", "Niet kiezen als Singapore alleen als korte transit bedoeld is.", ["tourism-sg", "transport-sg", "safety-sg"]),
  hub("singapore", "katong", "Katong", "Oost", [103.9, 1.31], [3, 5], "Woon- en erfgoedbuurt tussen luchthaven, kust en centrum.", "Buurtgevoel, eten, lager tempo", "Geeft Singapore een dagelijksere, minder CBD-gerichte laag.", ["Joo Chiat/Katong", "East Coast", "Korte MRT/busroutes naar centrum"], "Dichter bij Changi; laatste kilometer hangt van verblijf af.", "Bus en MRT combineren; niet alle adressen liggen direct aan een station.", "Rustiger straatritme, parken en eten dichtbij; stoepkwaliteit wisselt.", "Niet kiezen als maximale loopafstand tot de centrale highlights de prioriteit is.", ["tourism-sg", "transport-sg", "safety-sg"]),
  hub("singapore", "sentosa", "Sentosa", "Zuid", [103.82, 1.25], [2, 4], "Eilandbasis met strand, attracties en resortinfrastructuur.", "Speels, groen, resortgericht", "Kan als korte kindvriendelijke decompressie werken.", ["Strandzones", "Fort Siloso", "Eilandattracties"], "Via HarbourFront en eilandvervoer; routes zijn goed ontsloten maar niet één deur-tot-deurclaim.", "Veel voorzieningen, met hogere prijs- en resortfrictie.", "Makkelijk rust en spelen; authenticiteit is zwakker dan in Katong.", "Niet kiezen als buurtcultuur en lokale eetcultuur belangrijker zijn dan gemak.", ["tourism-sg", "transport-sg", "safety-sg"]),
];

const idHubs = [
  hub("indonesie", "ubud", "Ubud", "Centraal Bali", [115.26, -8.51], [7, 9], "Culturele binnenlandbasis tussen dorpen en groene landschappen.", "Cultuur, groen, drukke kern", "Combineert tempel- en ambachtscontext met uitstappen landinwaarts.", ["Rijstlandschappen", "Dorpen en tempels", "Korte natuurroutes"], "Alleen over de weg; reistijd is sterk verkeersafhankelijk.", "Kies verblijfslocatie bewust: centrum en buitengebied geven ander loopgedrag.", "Veel aanbod, maar verkeer, hitte en apenlocaties vragen duidelijke grenzen.", "Niet kiezen als verkeersdruk en veel autoritten de natuurwinst tenietdoen.", ["tourism-id", "safety-id"]),
  hub("indonesie", "sanur", "Sanur", "Zuidoost Bali", [115.26, -8.7], [5, 7], "Kustbasis met vlakker dagelijks ritme en toegang tot luchthaven/regio.", "Kust, praktisch, ontspannen", "Zorgt voor herstel en een eenvoudiger laatste reisddeel.", ["Kustpad", "Denpasar-regio", "Bootopties alleen na aparte veiligheidscheck"], "Over de weg vanaf luchthaven of binnenland; spits kan band sterk verbreden.", "Loopbare kuststrook, met taxi voor verder gelegen doelen.", "Vlakker en praktisch; zon, verkeer en waterkwaliteit blijven live checks.", "Niet kiezen als een uitgesproken wilde kust- of eilandervaring belangrijk is.", ["tourism-id", "safety-id"]),
  hub("indonesie", "sidemen", "Sidemen", "Oost Bali", [115.45, -8.47], [4, 6], "Landelijke vallei-basis met kleinschaliger ritme en bergcontext.", "Landelijk, stil, landschap", "Voegt contrast en rust toe buiten de drukste corridor.", ["Valleiwandelingen", "Dorpen", "Uitzicht op oostelijk bergland"], "Alleen over de weg; route en duur zijn nog niet gericht onderzocht.", "Minder voorzieningen dichtbij; chauffeur en maaltijdplan vooraf afstemmen.", "Rustig, maar zorgafstand en minder directe voorzieningen vergroten voorbereiding.", "Niet kiezen als directe zorgtoegang en maximale praktische eenvoud doorslaggevend zijn.", ["tourism-id", "safety-id"]),
];

const referenceHubs = {
  taiwan: [
    hub("taiwan", "taipei", "Taipei", "Noord", [121.56, 25.04], [6, 8], "Grote stadsbasis met sterk regionaal vervoer.", "Stad, eten, musea", "Efficiënte aankomst en cultuurlaag.", ["Stadswijken", "Musea", "Noordelijke dagroutes"], "Internationale poort plus rail; detailonderzoek volgt.", "Openbaar vervoer lijkt kansrijk; toegankelijkheid per wijk nog onderzoeken.", "Zorg- en vervoersdetails met kind nog uitwerken.", "Niet kiezen voordat aprilweer en lange vlucht gericht zijn vergeleken.", ["tourism-reference", "safety-tw"]),
    hub("taiwan", "sun-moon-lake", "Sun Moon Lake", "Midden", [120.91, 23.87], [4, 6], "Natuurbasis rond een meer in centraal Taiwan.", "Meer, groen, rust", "Geeft landschappelijk contrast met steden.", ["Meerroute", "Korte wandelingen", "Regionale cultuur"], "Laatste deel over weg/bus; transferonderzoek ontbreekt.", "Minder directe voorzieningen dan de steden.", "Rustig, maar vervoer en zorgafstand nog onderzoeken.", "Niet kiezen zolang de transfer niet is gevalideerd.", ["tourism-reference", "safety-tw"]),
    hub("taiwan", "tainan", "Tainan", "Zuidwest", [120.21, 22.99], [5, 7], "Historische stadsbasis in het zuidwesten.", "Historie, eten, lager tempo", "Voegt een ander stadsritme toe dan Taipei.", ["Historische kern", "Tempelgebieden", "Regionale eetcultuur"], "Railbasis; laatste kilometer en 2027-schema nog onderzoeken.", "Hittestress en lokale verplaatsing vragen research.", "Voorzieningen aanwezig; praktische kindlaag nog dun.", "Niet kiezen zonder betere transfer- en klimaatresearch.", ["tourism-reference", "safety-tw"]),
  ],
  japan: [
    hub("japan", "tokyo", "Tokyo", "Kanto", [139.69, 35.68], [6, 8], "Grote internationale stadsbasis met uitgebreid railnetwerk.", "Metropool, cultuur, intens", "Sterke aankomstpoort en zeer brede dagkeuze.", ["Stadswijken", "Musea", "Parken"], "Narita/Haneda-keuze beïnvloedt aankomstbelasting.", "Zeer goed vervoer, maar stations en afstanden kunnen intens zijn.", "Veel voorzieningen; drukte en lange dagen beperken.", "Niet kiezen als grootstedelijke prikkels niet opwegen tegen vluchtlogica.", ["tourism-reference", "safety-jp"]),
    hub("japan", "kanazawa", "Kanazawa", "Hokuriku", [136.66, 36.56], [4, 6], "Middelgrote cultuurstad aan de westzijde van Honshu.", "Ambacht, tuinen, rustiger stad", "Biedt cultuurcontrast zonder dezelfde schaal als Tokyo.", ["Historische wijken", "Tuinen", "Kustregio"], "Per rail; schema en overstappen voor 2027 nog onderzoeken.", "Compactere basis, maar regionaal vervoer blijft routeafhankelijk.", "Rustiger tempo; praktische details nog valideren.", "Niet kiezen als de omweg richting Kyoto te veel transfertijd kost.", ["tourism-reference", "safety-jp"]),
    hub("japan", "kyoto", "Kyoto", "Kansai", [135.77, 35.01], [6, 8], "Cultuurstad met verspreide historische gebieden.", "Erfgoed, tempels, druk bezocht", "Maximale cultuurlaag in een route met Tokyo.", ["Historische wijken", "Tempelgebieden", "Korte regionale railroutes"], "Per hogesnelheidstrein of via Kansai-poort; detailraming volgt.", "Highlights liggen verspreid; vroeg plannen beperkt drukte.", "Sterke voorzieningen, maar kinderwagenroutes en piekdrukte vragen aandacht.", "Niet kiezen als verwachte drukte de authenticiteitsambitie ondermijnt.", ["tourism-reference", "safety-jp"]),
  ],
  "sri-lanka": [
    hub("sri-lanka", "colombo", "Colombo", "West", [79.86, 6.93], [3, 5], "Stedelijke aankomstbasis nabij de internationale luchthavenregio.", "Stad, kust, logistiek", "Praktische start of slot voor vluchten.", ["Stad", "Kust", "Korte regionale routes"], "Luchthaven ligt buiten de stad; exacte overdracht nog onderzoeken.", "Verkeer kan de dagbelasting vergroten.", "Zorgtoegang relatief sterker; autostoel en verkeersveiligheid uitwerken.", "Niet kiezen als de stad alleen logistiek en niet inhoudelijk bijdraagt.", ["tourism-reference", "safety-lk"]),
    hub("sri-lanka", "kandy", "Kandy", "Centraal hoogland", [80.64, 7.29], [5, 7], "Binnenlandse cultuur- en hooglandbasis.", "Cultuur, groen, heuvels", "Voegt binnenland en ander klimaat toe.", ["Stad en meer", "Tuinen", "Hooglandroutes"], "Weg/rail vanuit westen; actuele betrouwbaarheid ontbreekt.", "Bochtige wegen en afstanden kunnen zwaar zijn.", "Koeler ritme mogelijk; wagenziekte en zorgafstand onderzoeken.", "Niet kiezen zonder realistische deur-tot-deurraming.", ["tourism-reference", "safety-lk"]),
    hub("sri-lanka", "galle", "Galle", "Zuidwest", [80.22, 6.03], [6, 8], "Historische kustbasis voor een rustiger slot.", "Kust, erfgoed, compact", "Combineert cultuur en herstel in één basis.", ["Fortgebied", "Kust", "Korte zuidwestroutes"], "Weg/rail vanuit Colombo; voorjaar 2027 niet onderzocht.", "Kustuitstappen liggen verspreid.", "Compacte kern; hitte, water en zorgafstand blijven checks.", "Niet kiezen zolang actuele dengue- en transportcontext niet herzien is.", ["tourism-reference", "safety-lk"]),
  ],
};

export const countries: Country[] = [
  { id: "vietnam", name: "Vietnam", shortName: "Vietnam", code: "VN", focus: true, summary: "Noordelijke cultuur en karst combineren met centraal erfgoed en kust.", tradeoff: "De noord–centraal sprong kan een zware reisdag worden.", flight: "Direct AMS–Hanoi bestond zomer 2026; voorjaar 2027 ontbreekt", climate: { maart: "Noord koeler; centraal overgang", april: "Warm; duidelijke regionale verschillen", mei: "Warmer en natter in delen" }, floris: "Veel voorzieningen in steden; verkeer en lange transfers vragen regie.", care: "Geel advies · zorg buiten grote steden beperkt", hubFit: "Sterk voor 3 hubs, met één zwakke verbinding", character: "Straatcultuur · karst · erfgoed · kust", cost: "€ 4,4–6,8k · werkraming", research: "Veiligheid sterk; kosten en 2027-transfers geschat", evidenceIds: ["safety-vn", "flight-vn-th", "climate-estimate", "budget-estimate"], hubs: vnHubs, lens: { natuur: 4, cultuur: 4, rust: 2, praktijk: 2 } },
  { id: "maleisie", name: "Maleisië", shortName: "Maleisië", code: "MY", focus: true, summary: "Een praktische mix van metropool, Penang-cultuur en eilandrust.", tradeoff: "Drie hubs betekenen een forse lengte over het schiereiland.", flight: "AMS-route voorjaar 2027 nog niet gericht gecontroleerd", climate: { maart: "Warm; regionale buienpatronen", april: "Warm en vochtig; overgang", mei: "Warm en vochtig; westkust variabel" }, floris: "Goede voorzieningen; hitte, verkeer en autostoel vooraf organiseren.", care: "Meeste hubs geel · zorg kan duur zijn", hubFit: "Sterk en logisch voor 3 hubs", character: "Multicultureel · eten · regenwoud · eilanden", cost: "€ 4,6–7,1k · werkraming", research: "Veiligheid sterk; transferbasis redelijk; kosten geschat", evidenceIds: ["safety-my", "flight-missing", "climate-estimate", "budget-estimate"], hubs: myHubs, lens: { natuur: 3, cultuur: 4, rust: 3, praktijk: 4 } },
  { id: "thailand", name: "Thailand", shortName: "Thailand", code: "TH", focus: true, summary: "Sterke stedelijke, noordelijke en kustlagen in één route.", tradeoff: "Noord plus zuid vraagt minimaal één binnenlandse vlucht.", flight: "Direct AMS–Bangkok bestond zomer 2026; voorjaar 2027 ontbreekt", climate: { maart: "Heet; luchtkwaliteit noord is kerncheck", april: "Zeer warm; luchtkwaliteit noord onzeker", mei: "Start natter seizoen in veel regio's" }, floris: "Veel aanbod, maar hitte, verkeer en binnenlandse vlucht belasten.", care: "Onderzochte hubs geel · regionale uitzonderingen", hubFit: "Inhoudelijk sterk, logistiek voelbaar", character: "Tempels · noordelijke cultuur · kust", cost: "€ 4,3–6,9k · werkraming", research: "Veiligheid sterk; luchtkwaliteit/2027-route ontbreekt", evidenceIds: ["safety-th", "flight-vn-th", "climate-estimate", "budget-estimate"], hubs: thHubs, lens: { natuur: 4, cultuur: 4, rust: 2, praktijk: 3 } },
  { id: "singapore", name: "Singapore", shortName: "Singapore", code: "SG", focus: true, summary: "Zeer praktische stadsbestemming met duidelijk verschillende verblijfsbuurten.", tradeoff: "Drie Singapore-hubs is inhoudelijk minder nodig dan cross-country combineren.", flight: "Direct · circa 12u15 heen volgens KLM", climate: { maart: "Warm en vochtig; buien mogelijk", april: "Warm en vochtig; buien mogelijk", mei: "Warm en vochtig; buien mogelijk" }, floris: "Sterk openbaar vervoer en voorzieningen; hitte blijft bepalend.", care: "Groen advies · verzekering blijft nodig", hubFit: "2 buurten kan; sterker als cross-country bouwsteen", character: "Buurten · architectuur · eten · stedelijk groen", cost: "€ 6,3–9,2k · werkraming", research: "Vlucht, veiligheid en vervoer sterk; kosten geschat", evidenceIds: ["safety-sg", "flight-sg", "climate-estimate", "budget-estimate"], hubs: sgHubs, lens: { natuur: 2, cultuur: 4, rust: 2, praktijk: 5 } },
  { id: "indonesie", name: "Indonesië · Bali", shortName: "Bali", code: "ID", focus: true, summary: "Binnenlandcultuur, landelijke rust en een praktische kustbasis.", tradeoff: "Wegverkeer maakt korte afstanden onbetrouwbaar als reismaat.", flight: "AMS–Denpasar route/duur voorjaar 2027 nog niet bevestigd", climate: { maart: "Einde natter seizoen; buienkans", april: "Overgang naar droger; lokaal variabel", mei: "Doorgaans drogere oriëntatie; geen prognose" }, floris: "Rustige bases mogelijk; verkeer en zorgafstand verschillen sterk.", care: "Bali geel · verkeer en natuurgeweld aandacht", hubFit: "Sterk voor 2–3 hubs als wegdagen realistisch zijn", character: "Tempelcultuur · rijstlandschap · kust", cost: "€ 4,8–7,5k · werkraming", research: "Veiligheid sterk; wegtransfers en kosten geschat", evidenceIds: ["safety-id", "flight-missing", "climate-estimate", "budget-estimate"], hubs: idHubs, lens: { natuur: 5, cultuur: 4, rust: 4, praktijk: 2 } },
  { id: "taiwan", name: "Taiwan", shortName: "Taiwan", code: "TW", focus: false, summary: "Steden en groen zijn via een compacte eilandstructuur te combineren.", tradeoff: "Hub- en klimaatonderzoek is nog niet op focusniveau.", flight: "AMS-route voorjaar 2027 nog niet gericht gecontroleerd", climate: { maart: "Noord koeler/natter; regio's verschillen", april: "Zacht tot warm; buienpatroon onzeker", mei: "Warmer en natter; regionale check nodig" }, floris: "Openbaar vervoer lijkt sterk; kindlaag is nog dun onderzocht.", care: "Groen advies op peildatum", hubFit: "Kansrijk; transfers nog te verdiepen", character: "Steden · bergen · eten · spoor", cost: "€ 4,9–7,4k · werkraming", research: "Veiligheid sterk; overige lagen breed maar ondiep", evidenceIds: ["safety-tw", "flight-missing", "climate-estimate", "budget-estimate"], hubs: referenceHubs.taiwan, lens: { natuur: 4, cultuur: 4, rust: 3, praktijk: 4 } },
  { id: "japan", name: "Japan", shortName: "Japan", code: "JP", focus: false, summary: "Zeer sterke cultuur- en spoorroute met grote stedelijke intensiteit.", tradeoff: "Kosten, drukte en veel verplaatsingen kunnen de rust beperken.", flight: "Direct AMS–Narita · circa 13u15 volgens KLM", climate: { maart: "Koel tot zacht; regioafhankelijk", april: "Zacht; piekdrukte kan sterk variëren", mei: "Zacht tot warm; regionale verschillen" }, floris: "Sterke voorzieningen; stationsdrukte en loopafstanden zijn de realiteitslaag.", care: "Onderzochte hubs groen · zorg kan duur zijn", hubFit: "Sterk per spoor; detailraming ontbreekt", character: "Metropool · erfgoed · tuinen · spoor", cost: "€ 6,8–10,4k · werkraming", research: "Vlucht/veiligheid sterk; hubpraktijk nog breed", evidenceIds: ["safety-jp", "flight-jp", "climate-estimate", "budget-estimate"], hubs: referenceHubs.japan, lens: { natuur: 3, cultuur: 5, rust: 2, praktijk: 4 } },
  { id: "sri-lanka", name: "Sri Lanka", shortName: "Sri Lanka", code: "LK", focus: false, summary: "Compact ogende maar logistiek trage mix van kust, cultuur en hoogland.", tradeoff: "Weg- en railtijden plus actuele gezondheidssituatie zijn onvoldoende diep.", flight: "AMS-route voorjaar 2027 nog niet gericht gecontroleerd", climate: { maart: "Warm; kust- en hooglandverschil", april: "Overgang en buien; regioafhankelijk", mei: "Moessonverschillen vragen routecheck" }, floris: "Rustige bases mogelijk; transferduur en zorgafstand zijn zwaarwegend.", care: "Geel advies · dengue en zorg buiten steden aandacht", hubFit: "Inhoudelijk sterk, logistiek nog onzeker", character: "Kust · erfgoed · hoogland · natuur", cost: "€ 4,2–6,5k · werkraming", research: "Veiligheid actueel; transfers/klimaat onvoldoende diep", evidenceIds: ["safety-lk", "flight-missing", "climate-estimate", "budget-estimate"], hubs: referenceHubs["sri-lanka"], lens: { natuur: 5, cultuur: 4, rust: 3, praktijk: 2 } },
];

const t = (from: string, to: string, mode: string, duration: string, stops: string, friction: Transfer["friction"], lostTime: string, cost: string, status: Transfer["status"], evidenceIds: string[], warning?: string): Transfer => ({ from, to, mode, duration, stops, friction, lostTime, cost, status, evidenceIds, warning });

export const transfers: Transfer[] = [
  t("hanoi", "ninh-binh", "Trein of auto", "2½–4 uur deur-tot-deur", "0–1 relevante overstap", "voelbaar", "Groot dagdeel", "€ 35–120 · schatting", "geschat", ["transfer-vn"], "Dienstregeling en autostoel voor 2027 controleren."),
  t("ninh-binh", "hoi-an", "Trein richting Da Nang + weg", "Niet eerlijk geraamd", "Minimaal 1, mogelijk nachtroute", "zwaar", "Waarschijnlijk vrijwel een reisdag", "Ontbreekt", "ontbrekend", ["transfer-generic"], "Zwak uitgewerkte directe verbinding: eerst gericht onderzoeken."),
  t("hanoi", "hoi-an", "Vlucht naar Da Nang + weg", "4½–6½ uur deur-tot-deur", "1 luchthavenketen", "zwaar", "Meeste van een dagdeel", "€ 140–320 · schatting", "geschat", ["transfer-generic"], "Binnenlandse dienstregeling voorjaar 2027 ontbreekt."),
  t("kuala-lumpur", "penang", "Trein/auto of vlucht", "5–7 uur per spoor/weg", "1–2 relevante overstappen", "voelbaar", "Groot dagdeel", "€ 45–160 · schatting", "geschat", ["transfer-my"]),
  t("penang", "langkawi", "Korte vlucht; ferryoptie apart checken", "3–4½ uur deur-tot-deur per vlucht", "1 luchthavenketen", "voelbaar", "Groot dagdeel", "€ 80–220 · schatting", "geschat", ["transfer-my"], "Bron noemt ook ferry; actuele exploitatie en zeecondities eerst valideren."),
  t("kuala-lumpur", "langkawi", "Binnenlandse vlucht", "4–5½ uur deur-tot-deur", "1 luchthavenketen", "voelbaar", "Groot dagdeel", "€ 100–260 · schatting", "geschat", ["transfer-generic"]),
  t("bangkok", "chiang-mai", "Vlucht of lange trein", "4½–6 uur per vluchtketen", "1 luchthavenketen", "voelbaar", "Groot dagdeel", "€ 100–280 · schatting", "geschat", ["transfer-generic"], "Nachttrein is handmatige uitzondering in v1."),
  t("chiang-mai", "krabi", "Binnenlandse vlucht", "5–7 uur deur-tot-deur", "1 luchthavenketen; directheid onzeker", "zwaar", "Meeste van een dag", "€ 140–360 · schatting", "geschat", ["transfer-generic"], "Directe route voorjaar 2027 ontbreekt."),
  t("bangkok", "krabi", "Binnenlandse vlucht", "4½–6 uur deur-tot-deur", "1 luchthavenketen", "voelbaar", "Groot dagdeel", "€ 110–300 · schatting", "geschat", ["transfer-generic"]),
  t("civic-district", "katong", "MRT/bus of taxi", "35–60 min deur-tot-deur", "0–1 overstap", "licht", "Klein dagdeel", "€ 5–35 · schatting", "geschat", ["transport-sg"]),
  t("katong", "sentosa", "MRT/bus + eilandtoegang", "50–85 min deur-tot-deur", "1–2 overstappen", "voelbaar", "Klein dagdeel", "€ 8–45 · schatting", "geschat", ["transport-sg"]),
  t("civic-district", "sentosa", "MRT + eilandtoegang of taxi", "35–65 min deur-tot-deur", "0–1 overstap", "licht", "Klein dagdeel", "€ 8–40 · schatting", "geschat", ["transport-sg"]),
  t("ubud", "sidemen", "Auto met chauffeur", "2–4 uur deur-tot-deur", "Geen overstap", "voelbaar", "Groot dagdeel door onzeker verkeer", "€ 35–90 · schatting", "geschat", ["transfer-generic"], "Verkeersband en autostoel gericht controleren."),
  t("sidemen", "sanur", "Auto met chauffeur", "2–4 uur deur-tot-deur", "Geen overstap", "voelbaar", "Groot dagdeel door onzeker verkeer", "€ 35–90 · schatting", "geschat", ["transfer-generic"]),
  t("ubud", "sanur", "Auto met chauffeur", "1½–3½ uur deur-tot-deur", "Geen overstap", "voelbaar", "Groot dagdeel door onzeker verkeer", "€ 30–80 · schatting", "geschat", ["transfer-generic"]),
  t("civic-district", "penang", "Internationale vlucht", "4½–6½ uur deur-tot-deur", "Grens + luchthavenketen", "zwaar", "Meeste van een dag", "€ 180–420 · schatting", "geschat", ["transfer-generic"], "Grensformaliteiten en vluchtschema voorjaar 2027 controleren."),
  t("penang", "civic-district", "Internationale vlucht", "4½–6½ uur deur-tot-deur", "Grens + luchthavenketen", "zwaar", "Meeste van een dag", "€ 180–420 · schatting", "geschat", ["transfer-generic"]),
  t("sentosa", "penang", "Internationale vlucht", "5–7 uur deur-tot-deur", "Grens + luchthavenketen", "zwaar", "Meeste van een dag", "€ 180–440 · schatting", "geschat", ["transfer-generic"]),
];

export const allHubs = countries.flatMap((country) => country.hubs);
export const countryById = new Map(countries.map((country) => [country.id, country]));
export const hubById = new Map(allHubs.map((item) => [item.id, item]));
export const evidenceById = new Map(evidence.map((item) => [item.id, item]));

export function getTransfer(from: string, to: string): Transfer {
  const exact = transfers.find((item) => item.from === from && item.to === to);
  if (exact) return exact;
  const reverse = transfers.find((item) => item.from === to && item.to === from);
  if (reverse) return { ...reverse, from, to };
  return {
    from,
    to,
    mode: "Nog te onderzoeken",
    duration: "Ontbreekt",
    stops: "Ontbreekt",
    friction: "zwaar",
    lostTime: "Niet bekend",
    cost: "Ontbreekt",
    status: "ontbrekend",
    warning: "Dit hubpaar heeft nog geen gerichte transferresearch.",
    evidenceIds: ["transfer-generic"],
  };
}
