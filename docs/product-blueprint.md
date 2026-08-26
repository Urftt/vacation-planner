---
title: Productblauwdruk reisbeslissingsapp
status: approved
version: 1.0
created: 2026-08-24
last_updated: 2026-08-25
---

# Productblauwdruk reisbeslissingsapp

## 1. Doel van dit document

Dit document is de gedeelde productdefinitie voor een nieuwe versie van de reisapp van Luc en zijn partner. Het beschrijft welk beslisprobleem de app oplost, welke begrippen en schermen daarvoor nodig zijn en welke gedragsregels in de hele app gelden.

De eerste mijlpaal is deze productdefinitie, niet een werkende website. Er wordt nog geen keuze gemaakt voor frontendstack, datastructuur, state-managementbibliotheek, technische routing, hosting of testframework.

De bestaande app op [reis-met-floris.luckleineschaa436343.chatgpt.site](https://reis-met-floris.luckleineschaa436343.chatgpt.site/) blijft ongewijzigd. Hij is op 24 augustus 2026 onderzocht als content- en functionaliteitsinventaris, niet als UX-, architectuur- of codesjabloon.

## 2. Productdefinitie

### 2.1 Productbelofte

De app is een gezamenlijke besliswerkbank voor de reisarchitectuur tussen landenoriëntatie en dagplanning. Hij helpt Luc en zijn partner om:

1. landen te selecteren die verdere verdieping verdienen;
2. binnen een land twee of drie geschikte uitvalsbases te vinden;
3. van zo'n hubcombinatie een haalbare reisvariant te maken;
4. concrete reisvarianten op feiten, consequenties en offers te vergelijken.

De app kiest nooit automatisch een winnaar. Hij maakt afwegingen controleerbaar en laat de uiteindelijke keuze bij Luc en zijn partner.

### 2.2 Primaire gebruikers

- **Luc:** beheert de reiswerkruimte, maakt selecties, schrijft beslisnotities en bewerkt varianten.
- **Partner van Luc:** bekijkt via een actuele, intrekbare read-only weergave dezelfde selecties, onderbouwing en varianten.
- **Floris:** is geen gebruiker van de interface, maar zijn leeftijd en praktische behoeften zijn onderdeel van het reisprofiel en de beoordeling.

Reacties, opmerkingen en gezamenlijke bewerking door de partner vallen buiten v1. De gezamenlijke bespreking vindt buiten de app plaats; Luc legt relevante uitkomsten vast.

### 2.3 Vaste reiscontext voor v1

| Eigenschap | Uitgangspunt |
| --- | --- |
| Reis | Voorjaar 2027 |
| Focusmaand | April |
| Vergelijkingsscenario's | Maart en mei |
| Reisduur | 20 accommodatienachten ter plaatse |
| Reizigers | Twee volwassenen en Floris |
| Reisvorm | Twee of drie uitvalsbases |
| Ambitie | Authentieke balans tussen natuur en cultuur |
| Comfort | Comfortabel, praktisch en kindvriendelijk; geen luxe resort als standaard |

V1 ondersteunt één actieve reis. De begrippen blijven bruikbaar voor meerdere reizen in de toekomst, maar er komt nu geen projectkiezer of reisprojectbeheer.

### 2.4 Succesdefinitie

De productdefinitie is geslaagd wanneer Luc en zijn partner zonder externe reconstructie kunnen begrijpen:

- waarom een land wel of niet op de shortlist staat;
- wat iedere gekozen hub inhoudelijk toevoegt;
- waar een combinatie geografisch of logistiek schuurt;
- hoe twintig nachten over twee of drie hubs zijn verdeeld;
- welke concrete verschillen twee reisvarianten hebben;
- welke feiten actueel en goed onderbouwd zijn en waar onzekerheid of ontbrekende research zit.

## 3. Productprincipes

1. **Ondersteun beslissingen, neem ze niet over.** Geen standaardwinnaar, automatische eindscore of voorschrijvende route.
2. **Scheid land, hub en reis.** Elk niveau heeft een eigen vraag, informatiebehoefte en bewerkplek.
3. **Toon concrete consequenties vóór methodiek.** Reistijd, overstappen, kosten, klimaat en offers komen vóór scores of uitleg over het model.
4. **Behandel reizen met Floris als realiteitslaag.** Het is belangrijk, maar natuur, cultuur en authenticiteit blijven zelfstandige waarden.
5. **Voorkom schijnprecisie.** Gebruik bandbreedtes, begrijpelijke labels, aannames en onzekerheid; geen decimalen zoals 4,7 als die exactheid niet aantoonbaar is.
6. **Maak bewijs onderdeel van de interface.** Bron, peildatum, status en toepassingsgebied horen bij de relevante feitgroep.
7. **Werk iteratief.** Een gebruiker kan vanuit hubs of reizen terugkeren naar landenonderzoek zonder voortgang te verliezen.
8. **Laptop-first is niet desktop-gestapeld-op-mobiel.** Mobiel krijgt een eigen informatielaag en behoudt de kerntaken.
9. **Foto's en kaarten hebben een functie.** Ze ondersteunen sfeer of geografie, maar vormen geen los fotoverslag of decoratieve wereldkaart.
10. **Bewaar de reden achter een keuze.** Een korte beslisnotitie voorkomt dat dezelfde afweging later opnieuw moet worden gereconstrueerd.

## 4. Audit van de bestaande app

### 4.1 Repositorybaseline

Bij aanvang van de audit was de repository schoon op `main`, gelijk aan `origin/main`, met één initiële commit. Alleen `README.md` en een generieke `.gitignore` waren aanwezig. Er is geen bestaande broncode, frontendstack, dataschema, ontwerp, testset of deploymentconfiguratie waaraan de nieuwe app gebonden is.

### 4.2 Welke vragen de bestaande app probeert te beantwoorden

De bestaande app behandelt ten minste de volgende gebruikersvragen:

- Wat is ons reisprofiel en welke landen hebben nu de focus?
- Hoe verandert een landenranglijst als onze voorkeuren anders wegen?
- Hoe scoren alle landen per criterium?
- Wat kost drie weken per land?
- Welk karakter heeft ieder land?
- Waar liggen de landen op de kaart?
- Waarom zouden we een land wel of niet kiezen?
- Welke hubs zijn binnen een land interessant?
- Wat kan vanuit iedere hub worden bezocht?
- Welke hubs kunnen logisch worden gecombineerd?
- Hoe lang duren de transfers en hoeveel nachten vraagt de combinatie?
- Wat betekent het land praktisch voor reizen met Floris?
- Welke bronnen en aannames ondersteunen de inhoud?

Deze vragen zijn waardevol, maar zijn in twee paginatypen samengebracht: één zeer lang landenoverzicht en vrijwel identieke, eveneens lange landpagina's.

### 4.3 Waardevolle onderdelen

De volgende inhoud en interacties verdienen behoud in een nieuwe vorm:

- de expliciete definities van vergelijkingscriteria;
- feitelijke kostenbanden met peildatum en aannames;
- de hubbibliotheek met uitleg van onbekende plaatsen;
- het hub-and-spokeprincipe en de bereikbare uitstappen per hub;
- een kaart die gekozen hubs nummert en als route verbindt;
- expliciete volgorde, transferduur en verblijfsbandbreedte;
- waarschuwingen voor zwakke of niet uitgewerkte verbindingen;
- eerlijke voor- en nadelen en een concrete reden om een hub weg te laten;
- praktische informatie over aankomst, vervoer, zorg en dagelijkse frictie met Floris;
- bronverwijzingen en onderzoekspeildata.

### 4.4 Duplicatie en onduidelijkheid

- Het startscherm combineert shortlist, weging, ranglijst, scorematrix, kostenmatrix, landkaarten en wereldkaart. Daardoor ontbreekt één centrale beslissing.
- Landfeiten, scores en kosten verschijnen meerdere keren op het overzicht en opnieuw op iedere landpagina.
- De samenvatting, deelbeoordelingen en uitstappen van een hub worden op de hubkaart en in de uitklaplaag herhaald.
- Labels zoals `Beste balans`, een rangnummer, een totaalscore en een afsluitend eindoordeel sturen allemaal naar dezelfde conclusie.
- De huidige focus en de ranglijst spreken elkaar tegen: Taiwan en Japan eindigen bovenaan terwijl vijf andere landen als actuele shortlist worden gepresenteerd.
- Een gekozen hubcombinatie krijgt wel een volgorde, kaart en transferanalyse, maar kan niet als benoemde variant worden opgeslagen of met een alternatief worden vergeleken.
- De Singaporepagina bevat Maleisische hubs. Daarmee worden land, hub en combinatiereis door elkaar gehaald.
- Landkosten suggereren een complete reisraming voordat de gekozen hubs en transfers bekend zijn.
- Bronnen staan hoofdzakelijk als verzamellijst onderaan de pagina, waardoor de relatie met individuele claims zwak blijft.
- Hubselecties bleven tijdens de audit na een reload bewaard, aangepaste landenwegingen niet. De opslagregels zijn daardoor onzichtbaar en inconsistent.

### 4.5 Responsive observaties

Bij een viewport van 390 × 844 pixels bedroeg de gemeten documenthoogte ongeveer:

- 9.234 pixels voor het landenoverzicht;
- 11.918 pixels voor de Vietnampagina met drie geselecteerde hubs.

De scorematrix werd horizontaal scrollbaar, maar vrijwel alle overige desktopsecties werden onder elkaar geplaatst. Op 1.440 × 900 pixels gebruikte de hubwerkbank de beschikbare breedte beter, maar bleef ook de Vietnampagina circa 7.000 pixels hoog.

### 4.6 Verwijderen, verplaatsen en samenvoegen

| Huidig onderdeel | Nieuwe behandeling |
| --- | --- |
| Standaardranglijst en winnaarlabels | Verwijderen uit de standaardlaag |
| Gewichten en deelscores | Samenbrengen in een expliciete analysemodus |
| Scorematrix en landkaarten | Samenvoegen tot één landenwerkruimte |
| Kostenmatrix | Als oriëntatielaag in Landen; routekosten in Reizen |
| Wereldkaart met landenmarkers | Niet meenemen zonder concrete beslisfunctie |
| Algemene landintro, voor/tegen en Floris | Compacte landsamenvatting; verdieping op verzoek |
| Hubbeschrijving en herhaalde uitbreiding | Eén samenvatting plus een niet-duplicerende detailinspecteur |
| Fotoverslag | Enkele contextuele beelden bij de relevante hub |
| Bronnenlijst onderaan | Broninformatie koppelen aan feitgroepen |
| Hubselectie | Behouden als landgebonden hubconcept |
| Route-uitwerking | Verplaatsen naar de Reizen-builder |

## 5. Informatiearchitectuur

### 5.1 Drie beslisruimtes, twee globale navigatie-items

De app heeft drie conceptuele beslisruimtes:

1. **Landen** — welke landen verdienen verdieping?
2. **Land & hubs** — welke twee of drie hubs vormen een kansrijk reisconcept?
3. **Reizen** — welke concrete variant past het best bij de gezamenlijke voorkeuren?

Alleen **Landen** en **Reizen** staan in de globale navigatie. Land & hubs heeft zonder gekozen land geen betekenis en wordt daarom als contextuele verdieping geopend. Landpagina's gebruiken een breadcrumb terug naar Landen.

De startroute opent direct in Landen. Een aparte brochureachtige homepage is niet nodig.

### 5.2 Primaire flow

```text
Reisprofiel
    ↓
Landen verkennen en shortlisten
    ↓
Eén land en zijn hubs onderzoeken
    ↓
Geordend hubconcept bewaren
    ↓
Opslaan als reisvariant
    ↓
Naam, landen, transfers en 20 nachten uitwerken
    ↓
Twee tot vier varianten vergelijken
    ↓
Voorlopige voorkeur handmatig markeren
```

De flow is niet strikt lineair. Vanuit een variant kan Luc een land of hub opnieuw openen, een variant klonen of een nieuw hubconcept maken. Bestaande varianten veranderen daardoor niet automatisch.

### 5.3 Reismap als verbindende laag

De Reismap is permanent bereikbaar vanuit de header en bevat:

- geshortliste landen;
- bewaarde hubconcepten per land;
- opgeslagen reisvarianten en hun status;
- de huidige voorlopige voorkeur.

De Reismap biedt alleen status en snelle navigatie. Uitgebreid kiezen, bewerken en vergelijken blijft eigendom van de drie beslisruimtes. Zo wordt de Reismap geen vierde werkruimte.

## 6. Product- en toestandsmodel

### 6.1 Kernbegrippen

#### Reisprofiel

De ene actieve reiscontext met focusmaand, alternatieve maandscenario's, nachten, reizigerssamenstelling en belangrijke aannames zoals de stoelkeuze voor Floris.

#### Land

Een zelfstandig land met stabiele landeninformatie, onderzoeksstatus en één van twee productstatussen:

- **Focus:** Vietnam, Maleisië, Thailand, Singapore en Indonesië met Bali als expliciete onderzoeksfocus.
- **Brede referentie:** Taiwan, Japan en Sri Lanka.

Alle acht landen blijven in de standaardmix zichtbaar. De status verklaart de huidige aandacht, maar beïnvloedt geen score of rangorde.

#### Hub

Een concrete uitvalsbasis die aan precies één land toebehoort. Een hub bevat minimaal:

- naam, regio en geografische positie;
- begrijpelijke introductie voor iemand die de plek niet kent;
- karakter en belangrijkste bijdrage aan een reis;
- geadviseerde verblijfsbandbreedte;
- bereikbare uitstappen;
- aankomst en dagelijks praktisch gebruik;
- praktische frictie en situatie met Floris;
- reden om de hub eventueel niet te kiezen;
- bekende verbindingen met andere hubs;
- brongebonden feiten en researchstatus.

#### Hubconcept

Per land kan één geordende selectie van maximaal drie hubs worden bewaard, inclusief korte beslisnotitie. Het hubconcept is onderzoeksstate, geen reisvariant. Wijzigingen aan het hubconcept veranderen eerder opgeslagen varianten niet.

#### Transfer

Een verbinding tussen twee hubs met:

- vervoersmodaliteit;
- deur-tot-deurduur als bandbreedte;
- aantal relevante overstappen;
- luchthaven-, ferry- of grensfrictie;
- indicatie van verloren reistijd;
- kostenband;
- onzekerheid en bewijsstatus;
- bronnen en peildatum.

`Transferfrictie` is geen verborgen totaalscore. De interface toont de onderliggende componenten en mag daar alleen een begrijpelijk label zoals `licht`, `voelbaar` of `zwaar` van afleiden.

#### Reisvariant

Een door Luc benoemde, geordende combinatie van twee of drie hubs. Hubs mogen uit meerdere landen komen. Een variant bevat:

- naam en korte beslisnotitie;
- twee of drie geordende hubs;
- exact aantal accommodatienachten per hub;
- internationale aankomst- en vertrekpoort;
- transfers tussen de hubs;
- klimaat voor het actieve maandscenario;
- verwachte kostenband met componenten;
- belangrijkste karakter, voordelen, offers en waarschuwingen;
- gebruikte researchsnapshot;
- productstatus en eventueel voorlopige voorkeur.

Een airport connection zonder verblijf is geen hub. Nachttreinen, transitovernachtingen of andere uitzonderingen die niet in het standaardmodel passen, worden in v1 als handmatige uitzondering getoond en niet automatisch schijnprecies verwerkt.

#### Researchsnapshot

Een versie van de gebruikte research. Iedere relevante feitgroep heeft:

- één of meer bronnen;
- peildatum of publicatiedatum;
- toepassingsgebied, zoals land, regio, maand of route;
- bewijsstatus: `bevestigd`, `geschat`, `ontbrekend` of `tegenstrijdig`;
- type: `bronfeit`, `redactionele interpretatie` of `afgeleide berekening`.

#### Voorlopige voorkeur

Luc kan maximaal één reisvariant als voorlopige voorkeur markeren en de reden vastleggen. Dit is een expliciete gebruikerskeuze, geen systeemaanbeveling of boekingsstatus. De markering is volledig omkeerbaar.

### 6.2 Statusovergangen

| Object | Statusovergang | Regel |
| --- | --- | --- |
| Land | beschikbaar → shortlist | Alleen door expliciete gebruikersactie |
| Land | shortlist → beschikbaar | Verwijderen wist geen bestaande variant |
| Hubconcept | leeg → in opbouw | Eerste hub wordt gekozen |
| Hubconcept | in opbouw → bruikbaar | Twee of drie hubs gekozen en geordend |
| Hubconcept | bruikbaar → variantoverdracht | Gebruiker kiest `Opslaan als reisvariant` |
| Reisvariant | concept → vergelijkbaar | 20 nachten verdeeld en iedere transfer heeft minimaal een schatting of waarschuwing |
| Reisvariant | vergelijkbaar → voorlopige voorkeur | Alleen door expliciete actie van Luc |
| Researchsnapshot | huidig → nieuwer beschikbaar | Opgeslagen variant blijft ongewijzigd tot expliciete refresh |

Een waarschuwing mag het bewaren van een concept niet blokkeren. De status maakt wel duidelijk waarom het concept nog niet eerlijk vergelijkbaar is.

## 7. Schermcontracten

### 7.1 Werkruimte Landen

**Centrale beslissing:** welke landen komen op de shortlist en verdienen hubonderzoek?

#### Standaard zichtbaar

- samenvatting van het actieve reisprofiel;
- maandselector met april als focus en maart/mei als scenario;
- alle acht landen met focus- of referentiestatus;
- vluchtbelasting: duur, rechtstreeks of overstap en relevante aankomstfrictie;
- klimaat voor de actieve maand;
- praktische frictie met Floris;
- zorg en veiligheid;
- geschiktheid voor twee of drie hubs;
- samenvatting van natuur, cultuur en authenticiteit;
- kostenband voor twintig nachten als oriëntatie;
- shortliststatus en researchdekking.

#### Vergelijkingsvorm

De standaardweergave gebruikt concrete waarden en begrijpelijke labels zoals `sterk`, `gemengd` en `aandachtspunt`. De app toont geen vaste totaalscore, rangnummer of winnaarbadge.

Luc kan twee tot vier landen selecteren voor een gerichte vergelijking. Niet-geselecteerde landen verdwijnen dan tijdelijk uit de detailvergelijking, maar niet uit de algemene mix.

#### Analysemodus

Een optionele analysemodus laat Luc criteria wegen. Deze modus:

- wordt alleen na expliciete activatie toegepast;
- sorteert of accentueert, maar toont geen samengestelde eindscore;
- maakt alle actieve gewichten zichtbaar;
- vermeldt dat de volgorde een persoonlijke lens is;
- heeft een duidelijke resetactie;
- blijft als betekenisvolle voorkeur bewaard.

Eventuele onderliggende kwalitatieve beoordelingen moeten per criterium uitlegbaar zijn. Ze mogen niet als nauwkeurige decimalen worden gepresenteerd.

#### Secundaire informatie

- volledige criteriadefinities;
- bron- en methodedetails;
- aannames achter kosten;
- alternatieve maart- en meiscenario's;
- uitgebreidere landintroductie.

Deze informatie opent in een inspecteur of detailpaneel en verlengt de standaardpagina niet onnodig.

#### Primaire acties

1. land toevoegen aan of verwijderen uit de shortlist;
2. twee tot vier landen gericht vergelijken;
3. land openen voor hubonderzoek;
4. korte beslisnotitie toevoegen.

#### Niet opnemen

- standaardranglijst;
- `beste land`- of `beste balans`-labels;
- dominante totaalscore;
- losse wereldkaart zonder vervolgactie;
- herhaalde landkaarten onder de vergelijking.

### 7.2 Contextwerkruimte Land & hubs

**Centrale beslissing:** welke twee of drie hubs vormen een kansrijk reisconcept binnen dit land?

#### Laptopindeling

Op een brede laptop zijn tegelijkertijd zichtbaar:

1. een filterbare hubbibliotheek;
2. een geografische kaart;
3. een detailinspecteur voor de actieve hub;
4. een blijvend zichtbare samenvatting van het hubconcept.

Op smallere laptops mogen kaart en inspecteur van positie wisselen, maar de selectie en transferconsequenties blijven bereikbaar zonder terug naar de pagina te scrollen.

#### Standaard zichtbaar

- compacte landsamenvatting en belangrijkste trade-offs;
- hubmarkers op de kaart;
- naam, regio en korte uitleg van iedere hub;
- karakter en onderscheidende bijdrage;
- geadviseerde nachten;
- enkele belangrijkste uitstappen;
- praktische frictie;
- selectie- en researchstatus.

#### Hubdetail

De inspecteur bevat zonder duplicatie:

- volledige uitleg van de plek;
- bereikbare dagtochten en indicatieve duur;
- aankomst en lokaal vervoer;
- situatie met Floris;
- reden om de hub weg te laten;
- verbindingen met andere hubs;
- relevante foto's;
- bronnen, peildata en bewijsstatus.

#### Selectiegedrag

- Minimaal twee en maximaal drie hubs vormen een bruikbaar hubconcept.
- De gebruiker bepaalt expliciet de volgorde.
- Gekozen hubs krijgen genummerde markers en een kaartlijn.
- Iedere transfer toont modaliteit, duur, frictie en onzekerheid in tekst.
- De som van geadviseerde verblijfsbanden wordt naast het doel van twintig nachten getoond.
- Bij een vierde keuze verschijnt uitleg plus de mogelijkheid een bestaande hub te vervangen. De app negeert de actie nooit stilzwijgend.
- Het hubconcept en de notitie blijven bewaard wanneer de gebruiker naar een ander scherm gaat.

#### Primaire actie en eigenaarschap

De primaire actie is `Opslaan als reisvariant`.

Land & hubs is eigenaar van selectie en volgorde binnen één land. Reizen is eigenaar van variantnaam, exacte nachten, cross-country toevoegingen, vluchtpoorten, kosten en vergelijking. De overdrachtsactie maakt een nieuw variantconcept; latere wijzigingen aan het hubconcept muteren dit concept niet automatisch.

#### Ontologieregel

Een hub hoort altijd bij zijn eigen land. De Singaporepagina bevat alleen Singapore. Penang en Langkawi blijven Maleisische hubs en worden in Reizen aan een cross-country variant toegevoegd.

### 7.3 Werkruimte Reizen

**Centrale beslissing:** welke concrete reisvariant past het best bij de gezamenlijke voorkeuren en geaccepteerde offers?

De werkruimte kent drie samenhangende weergaven.

#### Bibliotheek

Iedere variant toont:

- naam en routeketen;
- betrokken landen;
- nachten per hub en totaal;
- aantal en zwaarte van transfers;
- kostenband;
- belangrijkste karakter en waarschuwing;
- researchstatus en snapshotdatum;
- beslisnotitie;
- status `concept`, `vergelijkbaar` of `voorlopige voorkeur`.

Primaire acties zijn openen, dupliceren, verwijderen uit vergelijking en toevoegen aan vergelijking. Verwijderen van een variant is een aparte, bevestigde actie en raakt onderliggende landen of hubs niet.

#### Builder

De builder laat Luc:

- de variant benoemen;
- twee of drie hubs ordenen;
- vanuit een ander land een hub toevoegen;
- twintig nachten verdelen;
- geadviseerde nachten als startpunt gebruiken;
- aankomst- en vertrekpoort kiezen;
- iedere transfer controleren;
- handmatige uitzonderingen vastleggen;
- een beslisnotitie schrijven.

Afwijkingen van geadviseerde nachten of een ontbrekende transfer blokkeren het bewaren niet, maar houden de variant in status `concept`.

#### Vergelijking

Luc selecteert twee tot vier varianten. Op laptop staan deze als kolommen met gegroepeerde rijen:

1. routeopbouw en geografie;
2. nachtenverdeling en rust;
3. transfers en totale reisbelasting;
4. natuur, cultuur en karakter;
5. dagelijkse praktijk en gemak met Floris;
6. zorg, veiligheid en klimaat;
7. kosten en aannames;
8. belangrijkste voordelen, offers en waarschuwingen;
9. researchdekking en onzekerheid.

De vergelijking:

- bevat geen totaalscore of automatische rangorde;
- accentueert concrete verschillen;
- kan gelijke onderdelen inklappen;
- toont ontbrekende of tegenstrijdige data expliciet;
- laat Luc één voorlopige voorkeur markeren en onderbouwen.

#### Klonen en deltavergelijking

Een variant kan worden gekloond om één aanname te wijzigen, bijvoorbeeld:

- april naar maart;
- twee naar drie hubs;
- andere nachtenverdeling;
- andere natuur- of kusthub;
- Singapore toevoegen aan een Maleisiëroute.

Na het klonen toont de app primair de delta in klimaat, kosten, rust, transfers en waarschuwingen. Ongewijzigde informatie wordt visueel ondergeschikt gemaakt.

## 8. Overkoepelende productregels

### 8.1 Navigatie

- Globale navigatie: `Landen` en `Reizen`.
- Landpagina's gebruiken `Landen / [land]` als breadcrumb.
- Reisprofiel, actieve maand en Reismap blijven in de header bereikbaar.
- De huidige locatie en primaire vervolgstap zijn altijd zichtbaar.
- De app gebruikt geen aparte brochurehomepage.

### 8.2 Opslagcontract

Betekenisvolle state hoort bij de ene canonieke reiswerkruimte en blijft bewaard:

- shortlist;
- actieve maandscenario en analysegewichten;
- beslisnotities;
- hubconcept en volgorde per land;
- reisvarianten en vergelijkingsselectie;
- voorlopige voorkeur;
- gebruikte researchsnapshot.

Tijdelijke interfacestate hoeft niet duurzaam te zijn:

- filters;
- geopende inspecteurs en accordeons;
- kaartzoom;
- scrollpositie;
- tijdelijke hover- of focusstate.

De UI maakt opslaan zichtbaar en voorkomt dat verschillende schermen verschillende impliciete opslagregels hebben.

### 8.3 Delen en privacy

- Luc kan een actuele read-only weergave delen met zijn partner.
- De deeltoegang is intrekbaar.
- De read-only weergave bevat geen editcontrols en kan geen state muteren.
- De productblauwdruk schrijft nog geen authenticatie- of autorisatietechniek voor.
- Reacties, afzonderlijke partnerfavorieten en real-time samenwerking vallen buiten v1.

### 8.4 Kaarten

- Kaarten worden gebruikt waar geografie een beslissing beïnvloedt: hubs, volgorde en routevarianten.
- Geselecteerde hubs krijgen genummerde markers en een lijn in reisvolgorde.
- Iedere kaartrelatie heeft een tekstueel equivalent met hubnamen, volgorde en transferinformatie.
- Een kaart mag geen reistijd suggereren op basis van afstand alleen.
- De landenwerkruimte krijgt geen losse wereldkaart zonder beslisfunctie.
- Op mobiel wisselt de gebruiker tussen kaart en lijst; beide hoeven niet gelijktijdig zichtbaar te zijn.

### 8.5 Kostencontract

#### Landniveau

Landkosten zijn oriëntatiebanden voor twintig nachten onder expliciete aannames. Ze zijn bedoeld om landen globaal te vergelijken, niet om een concrete route te prijzen.

#### Variantniveau

Een variant toont minimaal afzonderlijk:

- internationale vlucht;
- accommodatie;
- eten en drinken;
- lokaal dagelijks vervoer;
- inter-hubtransfers;
- normale activiteiten en uitstappen;
- uitsluitingen, zoals verzekering, vaccinaties en Schipholkosten.

De kostenweergave vermeldt:

- bedragen als bandbreedte;
- valuta en eventuele omrekenbasis;
- peildatum;
- bron of afleidingsmethode per component;
- aanname `schootkind` of `eigen stoel` voor Floris;
- welke onzekerheid de bandbreedte veroorzaakt;
- afgeronde totalen zonder misleidende exactheid.

### 8.6 Bron- en bewijscontract

Feitgroepen met hoge veranderlijkheid of beslisimpact — klimaat, reisadvies, gezondheid, vluchten, transfers en kosten — tonen dicht bij de claim:

- bron;
- peildatum;
- toepassingsgebied;
- bewijsstatus;
- feitstype.

De bronverdieping mag meerdere bronnen en methodiek tonen, maar de eerste laag blijft compact.

Feiten worden tijdens toekomstige research live opgezocht en niet uit modelgeheugen ingevuld. De app werkt in v1 met gecureerde snapshots, niet met een belofte dat prijzen, adviezen of dienstregelingen automatisch live zijn.

### 8.7 Researchversies

- Een opgeslagen variant bewaart de researchsnapshot waarmee hij is beoordeeld.
- Een nieuwere snapshot toont `Nieuwere research beschikbaar`.
- De variant verandert pas na expliciete refresh.
- Een refresh toont eerst de delta in kosten, klimaat, advies, transfer of andere gewijzigde feiten.
- Ontbrekende, conflicterende of ongelijk diepe research blijft zichtbaar en wordt niet door een neutrale score verhuld.

### 8.8 Progressive disclosure

De eerste laag beantwoordt steeds de centrale schermvraag. Secundaire informatie opent in een inspecteur, paneel of detailweergave.

| Eerste laag | Verdieping |
| --- | --- |
| Concrete waarde of consequentie | Methode en volledige bronnen |
| Korte hubuitleg | Alle uitstappen en praktische details |
| Transferduur en frictie | Overstappen, route-aannames en onzekerheid |
| Kostenband | Componenten, bronnen en uitsluitingen |
| Belangrijkste offer | Volledige argumentatie en beslisnotitie |

### 8.9 Laptop en mobiel

#### Laptop

- Informatierijke matrix en gerichte vergelijking.
- Hubwerkbank met lijst, kaart, inspecteur en selectiecontext.
- Twee tot vier reisvarianten naast elkaar.
- Volledige bron- en methodedetails beschikbaar zonder de hoofdflow te onderbreken.

#### Mobiel

Volwaardig ondersteund:

- landen verkennen en shortlisten;
- een land en zijn hubs bekijken;
- hubs kiezen, verwijderen en ordenen;
- kaart en lijst afwisselen;
- nachten licht aanpassen;
- beslisnotities bewerken voor Luc;
- een compacte verschillenweergave van varianten;
- read-only delen voor de partner.

Mobiel toont geen samengeperste desktopmatrix. Landen worden kaarten of een beperkte vergelijking, variantkolommen worden opeenvolgende secties en broninformatie opent als aparte laag.

## 9. Validatie en acceptatiecriteria

### Scenario 1 — brede landenoriëntatie

Luc ziet Vietnam, Maleisië, Thailand, Singapore, Indonesië/Bali, Taiwan, Japan en Sri Lanka, inclusief focusstatus, zonder standaardwinnaar. Hij kan landen shortlisten en de reden vastleggen.

### Scenario 2 — persoonlijke analyselens

Luc activeert eigen gewichten. Alleen dan verandert de sortering of nadruk. De actieve lens is zichtbaar, heeft geen totaalscore, kan worden gereset en blijft na herladen bewaard.

### Scenario 3 — Vietnam als hubconcept

Luc kiest Hanoi, Ninh Binh en Hoi An. Volgorde, genummerde kaartlijn, geadviseerde nachten en de zwak uitgewerkte directe verbinding tussen Ninh Binh en Hoi An zijn zichtbaar. Een vierde hubkeuze vraagt om vervanging.

### Scenario 4 — concept naar vergelijkbare variant

Luc slaat het hubconcept op als benoemde variant en verdeelt twintig nachten. De variant blijft `concept` zolang een transfer niet is geschat of de nachten niet optellen tot twintig en wordt daarna `vergelijkbaar`.

### Scenario 5 — grensoverschrijdende reis

Luc bouwt Singapore → Penang → Langkawi. De drie hubs behouden hun eigen land, verschijnen zonder duplicatie op de juiste landpagina en vormen samen één variant.

### Scenario 6 — scenario klonen

Luc kloont een variant en verandert april in maart, een hub of de nachtenverdeling. De vergelijking legt primair de gewijzigde effecten op klimaat, kosten, rust en transfers uit.

### Scenario 7 — variantvergelijking

Luc vergelijkt twee tot vier varianten op route, rust, transfers, ervaring, Floris, klimaat, kosten, offers en bewijssterkte. Er verschijnt geen totaalscore of automatische rangorde.

### Scenario 8 — bewijscontrole

Iedere klimaat-, veiligheids-, vlucht-, transfer- en kostenclaim toont bron, peildatum en bewijsstatus. Geschatte, ontbrekende en tegenstrijdige waarden zijn herkenbaar.

### Scenario 9 — nieuwe research

Een nieuwere snapshot verandert een opgeslagen variant niet stilzwijgend. Luc ziet dat een update beschikbaar is en kan vóór toepassen de delta controleren.

### Scenario 10 — mobiel en delen

Luc kan mobiel shortlisten, hubs kiezen, volgorde en nachten aanpassen en compacte verschillen bekijken. De partner ziet via de read-only weergave dezelfde actuele inhoud zonder muterende bediening.

## 10. Scope van v1

### In scope

- één actieve reis voor voorjaar 2027;
- acht landen in de brede vergelijking;
- shortlist en beslisnotities;
- land- en hubonderzoek;
- hubconcepten met twee of drie hubs;
- cross-country reisvarianten;
- twintig nachten verdelen;
- transparante transfers en kostenbanden;
- twee tot vier varianten vergelijken;
- researchsnapshots en bewijsstatus;
- mobiele kernflow;
- intrekbare read-only deelweergave.

### Buiten scope

- dag-tot-dagplanning;
- boekingen of betalingen;
- live prijs-, weer- of dienstregelingsbelofte;
- automatische routegenerator;
- automatische winnaar of aanbevelingsalgoritme;
- meer dan één actieve reis;
- real-time samenwerking, reacties of partnerbewerking;
- volledige transit- en nachttreinmodellering;
- keuze of initialisatie van een frontendframework;
- technisch dataschema, state-management, routing of testframework.

## 11. Technische beslispoort

Pas na inhoudelijke goedkeuring van deze blauwdruk volgt een afzonderlijk technisch advies over:

1. frontendstack;
2. datastructuur en researchopslag;
3. state management en persistentiemechanisme;
4. routing en deelweergave;
5. kaart- en visualisatiekeuzes;
6. teststrategie;
7. implementatiefasen.

Een technische keuze moet aantoonbaar het productmodel en de schermcontracten ondersteunen. Techniek mag de productstructuur niet opnieuw dicteren.
