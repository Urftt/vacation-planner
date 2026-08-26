# Reiswerkplaats

Een laptop-first, responsive besliswerkplaats voor een reis van 20 nachten in voorjaar 2027. De app ondersteunt de route van brede landenoriëntatie via hubconcepten naar concrete, vergelijkbare reisvarianten. Hij kiest nooit automatisch een winnaar.

De goedgekeurde productdefinitie staat in [docs/product-blueprint.md](docs/product-blueprint.md). De gekozen technische architectuur en bewuste MVP-grenzen staan in [docs/technical-architecture.md](docs/technical-architecture.md).

## Vereisten

- Node.js 20 of nieuwer
- npm 10 of nieuwer
- Geen `.env`, account of externe API-key nodig

## Installeren en lokaal draaien

```bash
npm install
npm run dev -- --host 127.0.0.1
```

Open daarna [http://127.0.0.1:5173](http://127.0.0.1:5173). De interactieve kaarten gebruiken een meegebundelde Natural Earth-atlas en werken zonder API-key of externe kaartserver.

De betekenisvolle werkruimtestate wordt automatisch in `localStorage` opgeslagen onder `reiswerkplaats.workspace.v1`. Wis de sitegegevens in de browser om met een lege werkruimte te beginnen.

## Kwaliteitscontrole

De volledige lokale controle is:

```bash
npm run check
```

Dit voert achtereenvolgens uit:

```bash
npm run lint
npm test
npm run build
```

De tests gebruiken Vitest en Testing Library. Ze dekken de achtlandenpariteit, hub-eigenaarschap, twintig-nachtenregel, persistence-reducer, snapshot-onafhankelijkheid, kaartgeografie/markers/zoom en de volledige gebruikersflow shortlist → hubconcept → variant → cross-country → kloon → vergelijking → voorlopige voorkeur.

Een productiebuild lokaal bekijken:

```bash
npm run build
npm run preview -- --host 127.0.0.1
```

## Geïmplementeerd

- Landenwerkruimte met alle acht landen, shortlist, notities, maart/april/mei, gerichte vergelijking en optionele analyselens zonder eindscore.
- Land & hubs voor ieder land; de vijf focusbestemmingen hebben complete drie-hubflows met bibliotheek, inspecteur, routekaart, volgorde, transferconsequenties, vervanging bij een vierde keuze en bewaard hubconcept.
- Reisvariant-builder met exact twintig nachten, twee of drie hubs, cross-country toevoeging, poorten, handmatige uitzonderingen, transparante transfers en kostencomponenten.
- Variantbibliotheek, klonen, deltalaag, twee-tot-vierkolomsvergelijking en één handmatige voorlopige voorkeur met reden.
- Reismap en een echte niet-muterende `/delen`-weergave binnen hetzelfde browserprofiel.
- Versieerbare lokale persistence en immutable researchsnapshot per variant.
- Interactieve offline atlas met echte landcontouren, land- en hubmarkers, routevolgorde, zoomen en pannen; zonder tileprovider, tracker of API-key en met een tekstueel route-equivalent.
- Afzonderlijke mobiele informatielaag voor kaarten, hubs, builder en variantvergelijking.

## Researchsnapshot en grenzen

De gecureerde snapshot staat in `src/data/research.ts` en heeft peildatum 24 augustus 2026. Iedere beslisrelevante feitgroep koppelt bron, URL, peildatum, scope, feitstype en status (`bevestigd`, `geschat`, `ontbrekend` of `tegenstrijdig`).

Bewuste researchgaps:

- Voorjaar-2027-dienstregelingen zijn nog niet bevestigd voor de seizoensroutes naar Hanoi en Bangkok en niet gericht onderzocht voor Maleisië, Bali, Taiwan en Sri Lanka.
- Klimaatlabels zijn kwalitatieve oriëntaties op historische profielen, geen hubspecifieke voorspelling voor voorjaar 2027.
- Alle kostenbanden zijn duidelijk gelabelde MVP-werkramingen; er is nog geen actuele route-voor-route marktprijsvalidatie.
- Transfers in de vijf focuslanden hebben minimaal een brongebonden schatting of zichtbare waarschuwing. De Ninh Binh–Hoi An-verbinding is bewust als zwak/ontbrekend gemarkeerd.
- Taiwan, Japan en Sri Lanka hebben volledige vergelijkingspariteit en drie hubs, maar nog niet dezelfde transferdiepte als de vijf focusbestemmingen.
- De alleen-lezen route is lokaal. Een intrekbare partnerlink over apparaten vereist later een backend, authenticatie en serveropslag.
- Externe reisfoto's zijn in de keyless snapshot niet opgenomen; de hubinspecteur gebruikt een functioneel geografisch/sfeerbeeld zonder ongedocumenteerde fotoherkomst.

Controleer vóór boeking altijd opnieuw reisadvies, gezondheid, klimaat, dienstregelingen en prijzen. De app belooft geen live gegevens.
