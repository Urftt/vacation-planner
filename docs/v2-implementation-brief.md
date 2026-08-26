---
title: V2 implementation brief — Southeast Asia Trip Planner
status: ready-for-implementation
version: 1.0
created: 2026-08-26
branch: v2
---

# V2 implementation brief

## 1. Purpose and authority

This document is the implementation contract for v2 of the Southeast Asia Trip Planner. It exists so a fresh implementation task can rebuild the application without inheriting the scope or density of v1.

Use the following precedence order when sources disagree:

1. This document defines product scope, technical boundaries and acceptance criteria.
2. `design_handoff_trip_planner/README.md` defines the intended screens, layout and interaction model.
3. `design_handoff_trip_planner/Trip Planner.dc.html`, `asia-map.js` and `image-slot.js` are high-fidelity visual and behavioral references, not production code.
4. `docs/product-blueprint.md` and v1 code are historical context only. Their removed features are not part of v2.

The v1 application must not be used as a UX template. Its React/Vite tooling, local map geometry, test setup and evidence discipline may be reused where they make the smaller v2 easier to implement.

## 2. Product definition

V2 helps Luc and Femke compare candidate countries for one family trip and explore a practical set of home bases within a country. It supports a decision; it does not recommend a winner or construct a complete itinerary.

The product has three screens:

1. **Trips list** — choose the trip to open.
2. **Trip overview** — compare countries and maintain a reversible shortlist.
3. **Country planner** — inspect, select and order one to three hubs within one country.

### 2.1 Fixed trip context

- Trip: Southeast Asia — Spring 2027.
- Travelers: Luc, Femke and Floris, who will be approximately 1.5 years old.
- Duration: approximately three weeks.
- Target month: April; March and May remain contextual alternatives, not separate trips.
- Departure context for research: Amsterdam/Schiphol, not the United States.
- Currency: euros.

### 2.2 Explicitly removed v1 scope

The following are intentionally absent from v2:

- Reismap;
- named reisvarianten;
- exact 20-night allocation;
- cross-country route construction;
- cloning and delta comparison;
- manual preliminary preference;
- country weighting, ranking or scoring;
- cost construction per route;
- read-only partner sharing;
- automatic recommendations or route generation.

Do not preserve hidden state, navigation links, dormant components or placeholder controls for these features.

### 2.3 Other non-goals

- No booking, payment or live availability.
- No accounts, backend, CMS or multi-device synchronization in this iteration.
- No functional “new trip” creation; the tile is a clearly disabled future affordance.
- No in-browser image upload or CDN integration in the MVP.
- No day-by-day schedule.
- No live travel-data APIs or API keys.

## 3. Country set and initial shortlist

V2 contains ten discoverable countries/destinations:

- Thailand
- Vietnam
- Malaysia
- Bali, Indonesia
- Singapore
- Sri Lanka
- Brunei
- Philippines
- Taiwan
- Japan

Initial shortlist:

- Thailand
- Vietnam
- Malaysia
- Bali, Indonesia
- Singapore

Sri Lanka, Brunei, Philippines, Taiwan and Japan remain visible on the overview map as muted, available alternatives. Adding or removing any country is reversible. A removed country retains its selected hubs and other persisted state.

Singapore and Brunei are single-hub destinations in this model and therefore have `maxHubs: 1`. Other countries allow up to three hubs.

## 4. Page contracts

Each page has one primary question and one primary action. Secondary information is progressively disclosed rather than repeated.

### 4.1 Trips list

**Question:** Which trip do I want to open?

**Primary action:** Open “Southeast Asia — Spring ’27”.

**Show immediately:**

- page title and one-line instruction;
- one trip card with date/length, current shortlist count and travelers;
- a disabled, dashed “New trip” tile labeled as future functionality.

**Do not show:** country facts, maps, research status or workspace summaries.

**Desktop:** centered column, maximum width about 900 px; responsive card grid.

**Mobile:** single column; trip card precedes the disabled tile.

### 4.2 Trip overview

**Question:** Which countries deserve a place on the shortlist?

**Primary action:** Add or remove the currently inspected country from the shortlist.

**Secondary action:** Open that country’s hub planner.

**Show immediately:**

- compact trip-fact chips: travelers, duration and target month;
- a Map / Compare table segmented toggle;
- default map view containing all ten countries;
- a single country summary panel for the active map selection.

**Map view:**

- desktop uses a `1.5fr / 1fr` layout with a 560 px map and equally tall summary panel;
- shortlisted countries use the accent treatment;
- available/not-shortlisted countries use a muted treatment but remain clickable;
- clicking a country changes only the summary panel;
- the panel shows one image slot, name, tags, one-line description, flight/climate/cost summaries, candidate hub names and three actions: Details, Add/Remove, Open hub planner;
- the panel may scroll internally on desktop if necessary, but its default content should fit without excessive density.

**Compare table view:**

- includes shortlisted countries only;
- rows: flight, April climate, food and water, healthcare access, crowds/season and traveling with Floris;
- uses compact, source-aware summaries;
- no ranking, score, winner label or automatic sort.

**Progressive disclosure:**

- “Details” opens a country dialog with the longer overview and the six full decision factors;
- country details must not be duplicated below the map or table.

**Mobile:**

- facts remain compact and horizontally scrollable if needed;
- Map / Compare control stays visible above the content;
- map is full width with approximately 4:3 aspect ratio;
- country summary follows the map and has no fixed height or nested scroll;
- compare table may scroll horizontally, with the factor column remaining identifiable.

### 4.3 Country planner

**Question:** Which one to three hubs should we use as home bases in this country, and in what order?

**Primary action:** Add the currently previewed hub.

**Secondary actions:** inspect details, remove a selected hub and reorder selected hubs.

**Show immediately:**

- back link to Overview;
- country name, tags and one-line description;
- single-hub explanation when applicable;
- country-scoped map;
- “Your hubs” ordered selection;
- details for one previewed hub.

**Map behavior:**

- all candidate hubs appear as pins;
- clicking a pin previews the hub but does not add it;
- selected hubs are connected in visit order by a dashed line;
- each adjacent pair displays a mode and short travel-time badge when the snapshot contains that fact;
- missing or estimated travel information is labeled honestly; no duration may be inferred from map distance;
- map click targets work with mouse, touch and keyboard.

**Hub selection behavior:**

- selected hub IDs are stored in order per country;
- adding is blocked at `maxHubs` with a clear inline explanation;
- removing a hub preserves all other selections;
- native drag-and-drop may be offered on desktop, but every reorder operation also needs visible, keyboard-accessible Move earlier / Move later controls;
- preview and selection are independent states;
- single-hub destinations never display a route line or reorder controls.

**Hub details:**

- compact panel shows image slot, name, one-line description, tags and activities;
- “Details” opens a dialog with suggested stay, pace, full description, activities and getting around;
- once a hub is selected, the Add action disappears; removal occurs in “Your hubs”.

**Mobile:**

- map appears before the selection and detail panels;
- no fixed-height side panels or nested page scroll;
- selected hubs remain easy to reorder with buttons;
- full hub details use a dialog or bottom-sheet treatment that fits within the viewport.

## 5. Navigation and URLs

Use real routes:

- `/` redirects to `/trips`.
- `/trips` displays the trips list.
- `/trips/southeast-asia-2027/overview` displays the overview.
- `/trips/southeast-asia-2027/countries/:countryId` displays a country planner.
- Unknown routes redirect to `/trips`.

The dashboard header contains:

- a trip-title back control that returns to `/trips`;
- Overview;
- one tab per shortlisted country.

Removing the currently open country returns the user to Overview. Removing a country does not erase its hub selection.

Every route change starts at the top of the new page. Browser refresh and back/forward navigation must work.

## 6. Data and evidence contract

### 6.1 Prototype content is not verified research

The copy and numbers embedded in `Trip Planner.dc.html` are design content, not approved facts. In particular, do not ship:

- US West Coast flight durations;
- dollar-denominated costs;
- unsourced temperature ranges, festival dates, health claims, accreditation claims or crowd forecasts;
- generic claims such as “very safe”, “tap water is potable” or “stroller-friendly” without dated evidence and an applicable scope.

Country/hub names and coordinates may seed the structured dataset, but coordinates must be checked or visibly marked as estimated before release.

### 6.2 Research snapshot requirements

Every decision-relevant fact must carry or resolve to:

- source name and URL;
- checked/publication date (`peildatum`);
- geographic and temporal scope;
- status: `confirmed`, `estimated`, `missing` or `conflicting`;
- fact type: source fact, editorial interpretation or derived value.

The interface must visibly mark estimates, gaps and conflicts. Missing research is acceptable; invented precision is not.

Existing v1 research may be migrated only after checking that its route, date, travelers and country scope still apply. Brunei and the Philippines require new curated research before reaching parity. Until then their unsupported factors must display “Research missing” rather than prototype prose.

### 6.3 Suggested source data shape

```ts
interface Trip {
  id: string;
  name: string;
  travelersLabel: string;
  durationLabel: string;
  targetMonth: "march" | "april" | "may";
  countryIds: string[];
}

interface Country {
  id: string;
  name: string;
  code: string;
  maxHubs: 1 | 3;
  tags: string[];
  oneLiner: string;
  factorSummaries: Record<DecisionFactor, FactValue>;
  factorDetails: Record<DecisionFactor, FactValue>;
  hubIds: string[];
  imageUrls: string[];
}

interface Hub {
  id: string;
  countryId: string;
  name: string;
  coordinates: [longitude: number, latitude: number];
  oneLiner: string;
  description: string;
  tags: string[];
  suggestedStay: FactValue;
  pace: string;
  gettingAround: FactValue;
  activities: FactValue[];
  imageUrls: string[];
}

interface FactValue {
  text: string;
  evidenceIds: string[];
  status: "confirmed" | "estimated" | "missing" | "conflicting";
}

interface HubConnection {
  fromHubId: string;
  toHubId: string;
  mode: "flight" | "ferry" | "drive" | "train" | "other";
  duration: FactValue;
}
```

## 7. State and persistence

Use a reducer plus React context unless implementation evidence shows a simpler local solution is sufficient.

Persist under a new key such as `trip-planner.workspace.v2`. Do not read, migrate, overwrite or delete the v1 workspace key.

Persist:

- shortlist membership;
- ordered selected hub IDs per country.

Keep as non-persisted UI state:

- selected overview map country;
- currently previewed hub;
- Map / Compare mode;
- open dialog;
- drag state.

Validate stored IDs against the current dataset during hydration. Invalid country or hub IDs are ignored without breaking the app. A malformed payload falls back to the documented initial shortlist and empty hub selections.

## 8. Images

The prototype’s `<image-slot>` web component demonstrates placement only. Do not import it into React.

For the MVP:

- render normal `<img>` elements when a curated local `imageUrl` exists;
- otherwise render the neutral placeholder treatment shown in the handoff;
- support the circular thumbnail and 4:3 gallery presentations;
- keep the photo dialog and horizontal snap carousel;
- do not implement drag/drop upload, file persistence or a CDN.

Curated images can later be added under `public/images/` and referenced by the structured dataset.

## 9. Technical approach

Retain:

- React 19 and TypeScript;
- Vite;
- React Router;
- Vitest and Testing Library;
- ESLint and TypeScript strict mode;
- bundled `world-atlas` geometry with `d3-geo` and `topojson-client` so maps do not depend on an external CDN or API key.

Replace the v1 page and domain surface rather than layering v2 over it.

Recommended target structure:

```text
src/
  App.tsx
  types.ts
  data/
    trips.ts
    countries.ts
    evidence.ts
  state/
    PlannerContext.tsx
    PlannerContext.test.tsx
  components/
    AppShell.tsx
    CompareTable.tsx
    CountrySummaryPanel.tsx
    HubSelection.tsx
    dialogs/
      CountryDetailDialog.tsx
      HubDetailDialog.tsx
      PhotoDialog.tsx
    maps/
      AsiaMap.tsx
      CountryMap.tsx
  pages/
    TripsPage.tsx
    TripOverviewPage.tsx
    CountryPlannerPage.tsx
  styles.css
```

Remove after the replacement routes are working:

- `src/pages/TravelMapPage.tsx`;
- `src/pages/TripBuilderPage.tsx`;
- `src/pages/SharePage.tsx`;
- variant/reismap-specific components, state actions and domain helpers;
- v1 CSS selectors with no v2 consumer.

Do not delete the design handoff directory. It is the visual reference for review.

## 10. Accessibility and interaction quality

- Use semantic buttons and links; map markers need accessible names.
- All mouse interactions need keyboard equivalents.
- Modals close via close button and Escape, trap focus while open and return focus to the invoking control.
- Backdrop click may close a modal; clicks inside the dialog must not.
- Status is never communicated by color alone.
- Focus indicators remain visible against map and card backgrounds.
- Reordering must not depend solely on drag-and-drop.
- Respect `prefers-reduced-motion`.

## 11. Ordered implementation plan

### Task 1 — Establish v2 data and state

**Files:** `src/types.ts`, `src/data/trips.ts`, `src/data/countries.ts`, `src/data/evidence.ts`, `src/state/PlannerContext.tsx`, corresponding tests.

- Replace variant-oriented types with the v2 entities and evidence contract.
- Create the ten-country dataset, using missing statuses wherever source parity is absent.
- Implement the initial five-country shortlist.
- Implement shortlist and ordered hub-selection reducer actions.
- Persist only v2 decisions under the new storage key.

### Task 2 — Replace routing and shell

**Files:** `src/App.tsx`, `src/components/AppShell.tsx`, `src/pages/TripsPage.tsx`, `src/styles.css`.

- Add the v2 routes and top-of-page navigation behavior.
- Build the trips list and dashboard header.
- Ensure tabs derive exclusively from the current shortlist.

### Task 3 — Build the overview vertical slice

**Files:** `src/pages/TripOverviewPage.tsx`, `src/components/maps/AsiaMap.tsx`, `src/components/CountrySummaryPanel.tsx`, `src/components/CompareTable.tsx` and tests.

- Implement the map-first overview and active country panel.
- Implement reversible shortlist changes.
- Implement the compact comparison table.
- Verify that unsupported research is visibly missing rather than filled from prototype copy.

### Task 4 — Build the country planner vertical slice

**Files:** `src/pages/CountryPlannerPage.tsx`, `src/components/maps/CountryMap.tsx`, `src/components/HubSelection.tsx` and tests.

- Implement preview, add, remove, cap and reorder behavior.
- Draw only selected-hub routes.
- Add source-aware travel badges.
- Implement single-hub behavior.

### Task 5 — Add progressive disclosure and images

**Files:** dialog components, image presentation components and tests.

- Implement accessible country and hub detail dialogs.
- Implement placeholder-aware photo dialog/carousel.
- Keep long copy out of the base pages.

### Task 6 — Remove v1 scope and verify

**Files:** obsolete v1 pages/components/domain/state/tests, `README.md`, `docs/technical-architecture.md`.

- Delete excluded routes and dead state.
- Update architecture and exact setup/run commands.
- Run lint, all tests and production build.
- Inspect at 1440 × 900 and 390 × 844.
- Compare each screen against the handoff and fix material fidelity or usability gaps.

## 12. Acceptance criteria

### AC1 — Trips entry

**Given** the app is opened with no prior v2 state,  
**When** the trips page loads,  
**Then** exactly one functional trip card and one clearly disabled future-trip tile are shown, and opening the card navigates to the overview.

### AC2 — Initial shortlist

**Given** a new v2 workspace,  
**When** the overview loads,  
**Then** the five focus destinations are shortlisted, all ten destinations remain visible on the map, and only shortlisted destinations appear as dashboard tabs and table columns.

### AC3 — Reversible shortlisting

**Given** a shortlisted country with selected hubs,  
**When** it is removed and later added back,  
**Then** it disappears and reappears in tabs/table while remaining clickable on the map, and its ordered hub selection is preserved.

### AC4 — Honest research gaps

**Given** a factor without an applicable dated source,  
**When** it appears in a country panel, comparison table or dialog,  
**Then** it is labeled missing or estimated and no prototype assertion is presented as confirmed fact.

### AC5 — Hub preview is not selection

**Given** a country planner,  
**When** a user activates a hub marker,  
**Then** the hub detail panel changes but the “Your hubs” list remains unchanged until Add as hub is activated.

### AC6 — Hub cap and ordering

**Given** a three-hub country with three selected hubs,  
**When** another hub is previewed,  
**Then** adding is disabled with an explanation; and when selected hubs are reordered using keyboard-accessible controls, both list order and route order update together.

### AC7 — Single-hub destinations

**Given** Singapore or Brunei,  
**When** its only hub is selected,  
**Then** no additional selection, route line or reorder control is offered.

### AC8 — Persistence isolation

**Given** persisted v1 state and no v2 state,  
**When** v2 loads,  
**Then** v2 starts from its documented defaults and does not modify or delete the v1 payload.

### AC9 — Responsive core flow

**Given** a 390 × 844 viewport,  
**When** a user opens a trip, changes the shortlist, opens a country, previews a hub and adds it,  
**Then** every action remains visible and usable without a desktop-only drag action, clipped dialog or nested fixed-height page panel.

### AC10 — Removed scope is absent

**Given** the completed v2 application,  
**When** its navigation, routes, state and visible controls are inspected,  
**Then** there is no Reismap, variant builder, exact-night allocator, clone action, variant comparison, preference marker or read-only sharing view.

### AC11 — Quality gate

**Given** the implementation is complete,  
**When** `npm run check` and `git diff --check` run,  
**Then** lint, tests, TypeScript and the production build pass without browser console errors.

## 13. Definition of done

V2 is complete when all acceptance criteria pass, excluded v1 scope has been removed, the three-screen flow works after reload, factual gaps are visible, and browser inspection confirms that the implementation matches the handoff at laptop and mobile widths without recreating v1’s information density.

## 14. Fresh-task startup instruction

Use this when starting the implementation in a fresh task:

> Work only on branch `v2`. Read `docs/v2-implementation-brief.md` fully and treat it as authoritative. Read `design_handoff_trip_planner/README.md` and inspect the HTML/JS prototype as the visual reference. Rebuild the application to the smaller v2 scope; do not preserve excluded v1 features or use v1 as a UX template. Reuse only suitable tooling, offline map infrastructure, tests and verified evidence. Never promote prototype travel copy to fact without a dated source; show missing research honestly. Implement the ordered tasks, run the full quality gate, and inspect the completed core flow at 1440 × 900 and 390 × 844.
