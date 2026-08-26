import { Link } from "react-router-dom";
import { PageIntro } from "../components/AppShell";
import { AtlasMap, countryCentroid } from "../components/AtlasMap";
import { RouteMap } from "../components/RouteMap";
import { countries, countryById, hubById } from "../data/research";
import { routeLabel, totalNights, variantStatus } from "../domain";
import { useWorkspace } from "../state/WorkspaceContext";

export function TravelMapPage() {
  const { state } = useWorkspace();
  const concepts = Object.entries(state.hubConcepts).filter(([, concept]) => concept.hubIds.length > 0);
  const preferred = state.variants.find((variant) => variant.id === state.preferredVariantId);
  const mappedVariant = preferred ?? state.variants[0];
  const conceptHubIds = [...new Set(concepts.flatMap(([, concept]) => concept.hubIds))];
  const mappedHubIds = mappedVariant?.stops.map((stop) => stop.hubId) ?? conceptHubIds;
  const visibleCountries = state.shortlist.length > 0
    ? countries.filter((country) => state.shortlist.includes(country.id))
    : countries;
  return (
    <>
      <PageIntro eyebrow="Verbindende laag · Reismap" title="Waar staan jullie beslissingen?" description="Een statuskaart met snelle routes terug naar de werkplekken. Bewerken blijft bij Landen, hubs en Reizen." action={<Link className="secondary-button" to="/delen">Bekijk alleen-lezen</Link>} />
      <section className="reismap-atlas" aria-labelledby="reismap-atlas-title">
        <div className="reismap-atlas-map">
          {mappedHubIds.length > 0 ? (
            <RouteMap hubIds={mappedHubIds} drawRoute={Boolean(mappedVariant)} />
          ) : (
            <AtlasMap
              markers={visibleCountries.map((country) => ({
                id: country.id,
                label: country.shortName,
                coordinates: countryCentroid(country.hubs),
                countryId: country.id,
                selected: state.shortlist.includes(country.id),
              }))}
              highlightedCountryIds={visibleCountries.map((country) => country.id)}
              scope="asia"
              ariaLabel="Reismap met de onderzochte landen"
            />
          )}
        </div>
        <div className="reismap-atlas-copy">
          <p className="eyebrow">Levende kaart</p>
          <h2 id="reismap-atlas-title">{mappedVariant ? mappedVariant.name : conceptHubIds.length ? "Jullie hubs in beeld" : "Hier groeit jullie reis"}</h2>
          <p>{mappedVariant ? routeLabel(mappedVariant) : conceptHubIds.length ? "De bewaarde hubconcepten staan samen op de kaart. Zodra je een variant bouwt, verschijnt de gekozen volgorde." : "Shortlist landen en leg daarna hubs en routes over dezelfde atlas."}</p>
          <div className="journey-progress" aria-label="Voortgang reisbeslissing">
            <div className={state.shortlist.length ? "is-done" : ""}><b>1</b><span>Shortlist</span><strong>{state.shortlist.length}</strong></div>
            <div className={concepts.length ? "is-done" : ""}><b>2</b><span>Hubconcept</span><strong>{concepts.length}</strong></div>
            <div className={state.variants.length ? "is-done" : ""}><b>3</b><span>Route</span><strong>{state.variants.length}</strong></div>
            <div className={preferred ? "is-done" : ""}><b>4</b><span>Voorkeur</span><strong>{preferred ? "✓" : "—"}</strong></div>
          </div>
          <p className="map-truth-note">Kaartlijnen tonen volgorde. Reistijd, bewijsstatus en frictie blijven bij de variant zichtbaar.</p>
        </div>
      </section>
      <section className="map-dashboard">
        <article className="map-dashboard-card shortlist-card">
          <span className="panel-number">01</span><p className="eyebrow">Shortlist</p><h2>{state.shortlist.length} landen</h2>
          {state.shortlist.length ? <ul>{state.shortlist.map((id) => { const country = countryById.get(id); return country ? <li key={id}><div><strong>{country.name}</strong><span>{state.countryNotes[id] || "Geen beslisnotitie"}</span></div><Link to={`/landen/${id}`}>Hubs →</Link></li> : null; })}</ul> : <p className="muted">Nog geen land expliciet geshortlist.</p>}
          <Link className="text-button" to="/landen">Naar Landen</Link>
        </article>
        <article className="map-dashboard-card concepts-card">
          <span className="panel-number">02</span><p className="eyebrow">Hubconcepten</p><h2>{concepts.length} in opbouw</h2>
          {concepts.length ? <ul>{concepts.map(([countryId, concept]) => <li key={countryId}><div><strong>{countryById.get(countryId)?.name}</strong><span>{concept.hubIds.map((id) => hubById.get(id)?.name).join(" → ")}</span></div><Link to={`/landen/${countryId}`}>Open →</Link></li>)}</ul> : <p className="muted">Kies twee of drie hubs binnen een land.</p>}
        </article>
        <article className="map-dashboard-card variants-card">
          <span className="panel-number">03</span><p className="eyebrow">Reisvarianten</p><h2>{state.variants.length} routes</h2>
          {state.variants.length ? <ul>{state.variants.map((variant) => <li key={variant.id}><div><strong>{variant.name}</strong><span>{routeLabel(variant)} · {totalNights(variant)} nachten · {variantStatus(variant)}</span></div><Link to={`/reizen/${variant.id}`}>Bouw →</Link></li>)}</ul> : <p className="muted">Nog geen hubconcept overgedragen.</p>}
          <Link className="text-button" to="/reizen">Naar Reizen</Link>
        </article>
        <article className="map-dashboard-card preference-card">
          <span className="panel-number">04</span><p className="eyebrow">Voorlopige voorkeur</p><h2>{preferred?.name ?? "Nog open"}</h2>
          {preferred ? <><p>{routeLabel(preferred)}</p><blockquote>{state.preferenceReason || "Reden nog niet vastgelegd."}</blockquote><Link className="primary-link" to={`/reizen/${preferred.id}`}>Open voorkeur →</Link></> : <p className="muted">De app kiest niet. Markeer handmatig één variant wanneer jullie daar klaar voor zijn.</p>}
        </article>
      </section>
      <section className="share-callout"><div><p className="eyebrow">Partnerweergave</p><h2>Dezelfde actuele staat, zonder editcontrols</h2><p>In deze lokale MVP werkt dit in dezelfde browser. Een intrekbare link over apparaten vraagt serveropslag en authenticatie.</p></div><Link className="primary-link" to="/delen">Open alleen-lezen weergave →</Link></section>
    </>
  );
}
