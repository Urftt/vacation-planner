# Technische architectuur

Status: gekozen voor MVP  
Peildatum: 25 augustus 2026

## Besluit

De app wordt een client-side React 19-app in TypeScript, gebouwd met Vite en gerouteerd met React Router. De volledige, gecureerde researchsnapshot wordt als getypeerde brondata meegebundeld. Bewerkbare reisstate wordt versieerbaar in `localStorage` opgeslagen via één React-context en reducer.

Dit is bewust een lokale MVP-architectuur: geen API-sleutels, geen backend, geen live prijsbelofte en geen verborgen netwerkafhankelijkheid. Daardoor zijn onderzoek, statusregels en het kernpad volledig lokaal reproduceerbaar.

## Hoofdonderdelen

| Onderdeel | Keuze | Reden |
| --- | --- | --- |
| UI | React 19 + TypeScript | Componenten en toestandscontracten blijven expliciet en testbaar. |
| Build | Vite | Kleine, snelle en conventionele lokale toolchain. |
| Routing | React Router | Eigen URLs voor Landen, Land & hubs, Reizen, Reismap en alleen-lezen. |
| Canonieke state | Reducer + Context | Eén opslagcontract zonder extra statebibliotheek. |
| Persistentie | `localStorage`, schema `v1` | Herladen bewaart betekenisvolle state; migratie/fallback is centraal. |
| Research | TypeScript snapshot | Bron, peildatum, scope, feitstype en bewijsstatus reizen samen met iedere claim. |
| Kaart | Lokale Natural Earth-atlas + D3-projectie | Echte landcontouren, zoomen, pannen en interactieve markers zonder tiles, trackers, API-key of runtime-netwerk; kaart heeft altijd een tekstueel equivalent. |
| Testen | Vitest + Testing Library | Domeinregels en volledige gebruikersflow in een DOM-omgeving. |
| Kwaliteit | ESLint + TypeScript strict + productiebuild | Snelle statische poorten voor het MVP. |

## Routes

- `/landen` — acht landen, scenario, shortlist, notities, vergelijkselectie en analyselens.
- `/landen/:countryId` — contextuele hubwerkbank per land.
- `/reizen` — variantbibliotheek en vergelijking.
- `/reizen/:variantId` — reisvariant-builder.
- `/reismap` — statuslaag en snelle navigatie.
- `/delen` — alleen-lezen projectie van de actuele lokale werkruimte.

`/` verwijst naar `/landen`. Browser refreshes werken in de Vite devserver; statische hosting moet een SPA-fallback naar `index.html` instellen.

## State- en snapshotmodel

De `WorkspaceState` bevat shortlist, actieve maand, analyselens, beslisnotities, hubconcepten, varianten, vergelijkselectie en maximaal één voorlopige voorkeur. Varianten kopiëren hun hubs, transfers en researchsnapshot-id bij creatie. Een gewijzigd hubconcept muteert dus geen bestaande variant.

De researchsnapshot is immutable brondata. Iedere vlucht-, klimaat-, veiligheids-, gezondheids-, transfer- en kostenpresentatie verwijst naar een `Evidence`-record met:

- bronnaam en URL;
- controle- of publicatiedatum;
- toepassingsgebied;
- status `bevestigd`, `geschat`, `ontbrekend` of `tegenstrijdig`;
- type `bronfeit`, `redactionele interpretatie` of `afgeleide berekening`.

Redactionele samenvattingen worden als interpretatie gelabeld. Kosten zijn afgeronde oriëntatiebanden en blijven in deze eerste snapshot bewust `geschat`. Waar gericht transportonderzoek ontbreekt, toont de UI dit als researchgap in plaats van een verzonnen duur.

## Domeinregels

- Een land bezit hubs; cross-country samenstelling bestaat alleen in een reisvariant.
- Een bruikbaar hubconcept heeft twee of drie geordende hubs.
- Een variant is `vergelijkbaar` als precies 20 nachten zijn verdeeld en elke aangrenzende transfer minimaal een schatting of expliciete ontbrekend-waarschuwing heeft.
- Een vierde hubkeuze opent een vervangingsbeslissing.
- Er is geen eindscore of systeemwinnaar.
- De voorlopige voorkeur is een handmatige, omkeerbare markering met reden.

## Delen en privacy

Zonder backend kan het MVP geen intrekbare link over apparaten leveren. `/delen` is daarom een echte read-only projectie binnen dezelfde browser en een exporteerbare snapshot-URL kan later aan serveropslag worden gekoppeld. De UI claimt niet dat deze lokale route extern deelbaar of beveiligd is. Server-authenticatie, intrekking en multi-device sync zijn een expliciete vervolgstap.

## Responsiveness en toegankelijkheid

Laptop gebruikt informatierijke rasters en naast-elkaarvergelijking. Onder 760px verandert de informatiearchitectuur: landmatrix wordt kaarten, hubkaart en lijst worden tabs en variantvergelijking wordt per onderwerp gestapeld. Alle kaartinformatie heeft tekst, controls zijn toetsenbordbedienbaar, focus is zichtbaar en status wordt niet alleen door kleur overgebracht.

De atlas bundelt de vereenvoudigde `countries-110m` Natural Earth-geometrie via `world-atlas`. `topojson-client` zet die eenmalig om naar GeoJSON en `d3-geo` projecteert de relevante uitsnede. Alle paden en markers worden als toegankelijke SVG gerenderd. Zoomen en pannen zijn lokale UI-state en raken de opgeslagen reisstate niet. Een hubkaart zonder gekozen concept toont losse locaties zonder verbindingslijn; pas een geordende selectie of reisvariant tekent een route.

## Aannames en grenzen

- Eén lokale beheerder (Luc), één actieve reis en één browserprofiel.
- April is standaard; maart en mei zijn scenario's, geen live weersvoorspelling.
- De visuele laag gebruikt functionele landvormen, hubspreiding en routegeografie. Externe stockfoto's zijn weggelaten om herkomst en netwerkafhankelijkheid zuiver te houden.
- Geen echte account-, server-, partner- of intrekkingslaag in deze lokale MVP.
- Nieuwe research wordt als een nieuwe code-snapshot uitgebracht; automatisch verversen valt buiten scope.
