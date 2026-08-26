# Handoff: Southeast Asia Trip Planner

## Overview
A personal family trip-planning dashboard for a 3-week Southeast Asia trip (spring, target April, traveling with a 1.5-year-old). It has two layers: a **trips list** (one trip today, built to hold more later), and within a trip, an **Overview** page to compare candidate countries, and a **per-country page** to build a hub-and-spoke itinerary (1-3 home bases per country, with day-trip activities from each). The app never picks for the user — it only surfaces information (flights, climate, cost, health, crowds, baby-friendliness) so the user can decide.

## About the Design Files
The files in this bundle are **design references built in HTML** (a single self-contained prototype, `Trip Planner.dc.html`, plus two small supporting JS files for the maps and photo placeholders). They demonstrate the intended layout, content, and interaction behavior — they are not production code to import as-is. The task is to **recreate this design in the target codebase's stack** (React, Vue, whatever the repo already uses, or the most sensible choice if the repo is empty), reusing the repo's existing component/styling conventions rather than copying these inline styles verbatim.

## Fidelity
**High-fidelity for layout, content, and interaction logic; illustrative for exact visual polish.** Colors, spacing, and type are intentional and consistent throughout (see Design Tokens below) and should be treated as the real target, but this was built as a fast-moving prototype — feel free to clean up incidental inconsistencies during implementation.

## Data model
All content is currently hardcoded in a single `COUNTRIES` array inside the script tag (5 original countries: Thailand, Vietnam, Malaysia, Bali/Indonesia, Singapore; plus 5 more added at the end: Sri Lanka, Brunei, Philippines, Taiwan, Japan). Each country object has:
- Identity: `id`, `name`, `maxHubs` (1 for city-states like Singapore/Brunei, 3 otherwise), `singleHub` (bool)
- Identity copy: `tags` (3-4 short chips), `oneLiner` (bold one-sentence summary), `vibe` (2-4 sentence "what it's like" paragraph)
- Decision factors, each with a `short...` (compact, for cards/table) and full version: `flightTime`/`shortFlight`, `climate`/`shortClimate`, `foodWater`/`shortFood`, `healthcare`/`shortHealthcare`, `crowds`/`shortCrowds`, `babyNotes`/`shortBaby`, plus `costEstimate` (short only)
- `hubHint` — helper text under the country map
- `singleHubNote` — shown instead of hub-building UI for single-hub countries
- `hubs[]` — each hub has `id`, `name`, `lon`/`lat` (real coordinates, used to plot on the map), `desc`, `oneLiner`, `tags`, `lengthOfStay`, `pace`, `gettingAround`, `activities[]` (plain strings)
- `travelTimes` — a map keyed by `"hubidA-hubidB"` (alphabetically sorted) to `{ mode: 'flight'|'ferry'|'drive'|'train', short: '1h20' }`, used to draw travel-time badges between selected hubs on the country map

This entire data model should become real backend/CMS-driven data (or at minimum a structured JSON/TS file) in the real implementation — it's inline JS here purely because this was a prototype.

## Screens / Views

### 1. Trips list (landing)
- **Purpose**: entry point; pick which trip to open. Built with multiple future trips in mind (e.g., "Central America — Summer '29") even though only one exists today.
- **Layout**: centered column, max-width 900px. H1 "Your trips", subtext. Below: a responsive grid (`auto-fill, minmax(260px,1fr)`, gap 20px) of trip cards, plus a dashed "+ New trip" placeholder tile (non-functional placeholder for now).
- **Trip card**: white background, 1px border, 14px radius, 22px padding. Shows trip name (17px/700), a subtitle line (dates + country count), and a travelers line ("Luc, Femke & Floris (1.5yo)"). Clicking opens the dashboard.

### 2. Dashboard shell (sticky header)
- Sticky top bar, white-ish background (`oklch(0.995 0.004 95)`), 1px bottom border, horizontal flex, 32px side padding.
- Left: a button styled as the trip title ("← Southeast Asia — Spring '27") that navigates back to the trips list.
- Right: horizontally-scrolling tab row — "Overview" plus one tab per **shortlisted** country (see Shortlisting below). Active tab: dark pill background (`INK` = `oklch(0.22 0.01 95)`), white text. Inactive: transparent, hover background `oklch(0.94 0.006 95)`.

### 3. Overview page
- **Trip facts + view toggle row**: a wrapping row of small fact chips (Travelers / Length / Target month) on the left (`flex:1; min-width:0` so only this side wraps), and a segmented Map/Compare-table toggle pinned right (`flex-shrink:0`) — this split prevents the whole row from wrapping together at narrow widths.
- **Compare table mode**: a scrollable table, one row per decision factor (Flight time, April climate, Food & water, Healthcare access, Crowds & season, Baby-friendliness notes), one column per shortlisted country, using the compact `short...` copy. Caption below points to Details for the full write-up.
- **Map mode** (default): two-column grid (1.5fr / 1fr).
  - Left: a real geographic world map (D3 + topojson, Mercator projection fit to the highlighted countries' centroids) showing all shortlisted countries as tinted/outlined regions with a pin + name-label per country; the selected country's pin is larger with a glow. Removed-from-shortlist countries render in flat grey with a muted label, still clickable. Clicking a country pin updates the side panel (does not navigate).
  - Right: a sticky "country card" (fixed 560px height matching the map, internal scroll) showing: a circular photo-thumbnail button (opens a photo lightbox) + country name; tag chips; bold one-liner; Flight/April/Est.-cost fact lines; a numbered "Candidate hubs" list; and a 3-button row — **Details** (opens the full country modal), **Remove/Add back** (shortlist toggle), **Build a trip →** (navigates to that country's tab; hidden if the country is removed from the shortlist).
- **Country detail modal** (opened via "Details"): name, the full `vibe` paragraph, then all 6 decision factors as full-text blocks, then a full-width "Build a trip in {country} →" CTA.
- **Photo modal**: name + a horizontally scroll-snapping single-photo-at-a-time carousel (placeholder image slots, 6 per entity), "Scroll to see more" hint below.

### 4. Country page (per shortlisted country tab)
- "← Overview" back link, H1 country name, tag chips, bold one-liner.
- If `singleHub`: a highlighted note box explaining why hub-and-spoke doesn't apply (e.g., Singapore, Brunei), and the hub map only supports 1 selection.
- Two-column grid (1.1fr / 0.9fr):
  - Left: a **country-scoped map** (also D3/topojson, zoomed to just that country's hub coordinates) with a pin per candidate hub. Selected hubs are connected by a dashed line in visit order, with a small badge (icon + duration, e.g. plane/ferry/car/train) at the midpoint of each connecting segment, driven by `travelTimes`. Clicking a pin sets it as the "preview" hub (does not add it).
  - Right, stacked:
    - "Your hubs (X/maxHubs)" — draggable cards (native HTML5 drag-and-drop; drag handle "⋮⋮") that reorder the selection (which also reorders the connecting line/badges on the map). Each card shows name + short desc, and a small "✕" remove icon that only becomes visible on row hover (`opacity:0` by default, `1` on `.hub-card:hover`) — implement the hover-reveal in CSS, not via an always-inline style, or the hover will never trigger (inline `style` beats a stylesheet `:hover` rule).
    - "Hub details" — shows the currently-previewed hub: circular photo button + name + bold one-liner, tag chips, full "Things to do here" activity list, then a 2-button row: **Details** (opens the hub modal) and, only if not yet selected, **Add as hub** (hidden once selected — removal only happens via the hover "✕" in the list above, by design).
- **Hub detail modal** (opened via "Details" on a hub): name, tags, one-liner, Suggested-stay + Pace facts, full description, full activities list, and a "Getting around" section.

## Interactions & Behavior
- **Navigation state**: `view` ('trips' | 'dashboard'), `activeTab` ('overview' | countryId). No URL routing in the prototype — recommend adding real routes (e.g. `/trips/:tripId`, `/trips/:tripId/overview`, `/trips/:tripId/:countryId`) in the real app.
- **Hub selection**: per-country array of selected hub ids, capped at `maxHubs`; order is significant (drag-and-drop reorderable) and drives both the "Your hubs" list order and the map's connecting-line/travel-badge order.
- **Preview vs. selection**: clicking a map pin sets a "preview" hub (shown in the Hub Details panel) independent of whether it's selected — lets users inspect a hub before committing.
- **Shortlisting**: each country can be toggled out of the shortlist (`removedCountries` map on trip state). Removed countries: render grey on the Overview map (still clickable to reopen and re-add), disappear from the top nav tabs, and disappear from the compare table. Nothing is ever deleted — always reversible via the Overview country card's "Add back" button.
- **Modals**: three modal types (country detail, hub detail, photo lightbox), each a fixed-position overlay with a semi-transparent scrim; clicking the scrim closes, clicking the card content does not (stopPropagation).
- **Photo slots**: drag-and-drop image placeholders (currently a custom `<image-slot>` web component) — in the real app, replace with normal image upload/CDN-backed components. Avatar-style circular thumbnails deliberately suppress the "drop an image" empty-state caption/icon (too small to fit it) — just render a plain neutral circle until an image exists.

## State Management
Minimal local component state is sufficient to replicate the prototype:
- `view`, `activeTab`
- `selectedHubs: { [countryId]: hubId[] }`
- `previewHub: { [countryId]: hubId }`
- `removedCountries: { [countryId]: true }`
- `compareMode: boolean`
- `detailId` / `hubDetailId` / `photoHubId` / `photoCountryId` (which modal, if any, is open)
- `mapSelectedId` (which country pin is highlighted on the Overview map)

In a real app, most of this (selected hubs, shortlist status, trip metadata) should be persisted server-side per trip, not just in memory.

## Design Tokens
- **Font**: Libre Franklin (400/500/600/700/800), Google Fonts. Base body text ~13-15px; H1 ~28-30px/800; H2 (modals) ~22-24px/800.
- **Colors** (OKLCH):
  - Background: `oklch(0.98 0.006 95)` (page), `#fff` (cards)
  - Ink/text: `oklch(0.22 0.01 95)` primary, `oklch(0.4-0.55 0.01 95)` secondary/muted greys
  - Accent (teal-green): `oklch(0.55 0.09 165)` — primary buttons, links, active tab background is actually ink not accent; tag chip background `oklch(0.94 0.03 165)` / text `oklch(0.4 0.09 165)`
  - Borders: `oklch(0.88-0.93 0.006 95)` neutrals
  - Destructive/remove: `#b3261e` (hover state of the ✕ icon only — otherwise muted grey `oklch(0.6 0.01 95)`)
  - Map: ocean `#e4eef0`, shortlisted country fill `#cfe3dc` (light tint), removed country fill `#e3ded0` (grey-beige), country/hub accent stroke `#3d7d6e`, travel-badge color `#8a4a2b`
- **Radius**: 7-10px on buttons/inputs, 12-16px on cards/modals, 100px (pill) on tag chips, 50% on avatar thumbnails and map pins.
- **Spacing**: consistent 8/10/12/14/16/20/24/28/32px steps; page max-width 1180px (900px for the trips list), centered.
- **Shadows**: essentially none used — the design relies on thin 1px borders and flat fills rather than elevation shadows.

## Assets
- All "photos" are placeholder drag-and-drop slots (a custom `<image-slot>` component) — no real images. The user intends to drop in real trip photos later.
- The world/country maps are rendered live from `world-atlas` (topojson, via a jsdelivr CDN URL) using D3 — not static map images. The real implementation should either keep this approach (D3 + topojson, MIT-licensed, no API key required) or swap to a mapping library already used in the target codebase (Mapbox, Google Maps, etc.), re-plotting the same lon/lat hub coordinates already in the data model.

## Files
- `Trip Planner.dc.html` — the full prototype (all screens, styles, and the `COUNTRIES` data model live inline in one file's template + script tag)
- `asia-map.js` — the two custom map elements: `<asia-map>` (world view for the Overview page, with country-level shortlist/selection styling) and `<country-map>` (per-country hub map with pins, connecting lines, and travel-time badges)
- `image-slot.js` — the placeholder photo/drag-drop component used throughout (avatar thumbnails and the photo lightbox)

Note: this prototype's specific templating syntax (`{{ }}` bindings, `<sc-for>`/`<sc-if>`, `<x-import>`) is particular to the design tool it was built in — don't try to run it as-is in a normal web project. Read it as a spec of structure/content/behavior, and reimplement in the target framework.
