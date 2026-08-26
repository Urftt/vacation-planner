import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { EvidenceButton, StatusTag } from "../components/Evidence";
import { RouteMap } from "../components/RouteMap";
import { SNAPSHOT_DATE, allHubs, countryById, hubById } from "../data/research";
import {
  countryIdsForVariant,
  distributeTwenty,
  formatEuro,
  routeLabel,
  totalNights,
  variantBudget,
  variantStatus,
  variantTransfers,
} from "../domain";
import { useWorkspace } from "../state/WorkspaceContext";
import type { Month, Variant } from "../types";

const months: Month[] = ["maart", "april", "mei"];

function DeltaPanel({ variant, source }: { variant: Variant; source: Variant }) {
  const changes = [
    variant.month !== source.month ? `Maand: ${source.month} → ${variant.month}` : null,
    routeLabel(variant) !== routeLabel(source) ? `Route: ${routeLabel(source)} → ${routeLabel(variant)}` : null,
    variant.stops.map((stop) => stop.nights).join() !== source.stops.map((stop) => stop.nights).join()
      ? `Nachten: ${source.stops.map((stop) => stop.nights).join("/")} → ${variant.stops.map((stop) => stop.nights).join("/")}`
      : null,
    variantTransfers(variant).length !== variantTransfers(source).length
      ? `Transfers: ${variantTransfers(source).length} → ${variantTransfers(variant).length}`
      : null,
  ].filter(Boolean);
  return (
    <section className="delta-panel">
      <p className="eyebrow">Delta met {source.name}</p>
      <h2>{changes.length ? `${changes.length} wijzigingen` : "Nog geen wijziging"}</h2>
      {changes.length ? <ul>{changes.map((change) => <li key={change}>{change}</li>)}</ul> : <p>Wijzig maand, hub of nachten; ongewijzigde informatie blijft ondergeschikt.</p>}
    </section>
  );
}

export function TripBuilderPage() {
  const { variantId } = useParams();
  const { state, dispatch, cloneVariant } = useWorkspace();
  const navigate = useNavigate();
  const variant = state.variants.find((item) => item.id === variantId);
  const [hubToAdd, setHubToAdd] = useState("");
  if (!variant || !variantId) return <Navigate to="/reizen" replace />;

  const source = variant.clonedFrom ? state.variants.find((item) => item.id === variant.clonedFrom) : undefined;
  const transfers = variantTransfers(variant);
  const status = variantStatus(variant);
  const nights = totalNights(variant);
  const budget = variantBudget(variant);
  const countries = countryIdsForVariant(variant).map((id) => countryById.get(id)).filter(Boolean);
  const availableHubs = allHubs.filter((hub) => !variant.stops.some((stop) => stop.hubId === hub.id));
  const patchVariant = (patch: Partial<Variant>) => dispatch({ type: "patch-variant", variantId, patch });
  const setStops = (stops: Variant["stops"]) => dispatch({ type: "set-variant-stops", variantId, stops });
  const updateStop = (index: number, patch: Partial<Variant["stops"][number]>) => setStops(variant.stops.map((stop, stopIndex) => stopIndex === index ? { ...stop, ...patch } : stop));
  const moveStop = (index: number, direction: -1 | 1) => {
    const next = index + direction;
    if (next < 0 || next >= variant.stops.length) return;
    const stops = variant.stops.map((stop) => ({ ...stop }));
    [stops[index], stops[next]] = [stops[next], stops[index]];
    setStops(stops);
  };
  const applySuggested = () => {
    const suggested = distributeTwenty(variant.stops.map((stop) => stop.hubId));
    setStops(variant.stops.map((stop, index) => ({ ...stop, nights: suggested[index] })));
  };
  const clone = () => {
    const id = cloneVariant(variant.id);
    if (id) navigate(`/reizen/${id}`);
  };

  return (
    <>
      <nav className="breadcrumb" aria-label="Kruimelpad"><Link to="/reizen">Reizen</Link><span>/</span><span>{variant.name}</span></nav>
      <section className="builder-header">
        <div>
          <p className="eyebrow">Reisvariant-builder · snapshot {SNAPSHOT_DATE}</p>
          <input name="variant-name" className="title-input" value={variant.name} onChange={(event) => patchVariant({ name: event.target.value })} aria-label="Naam reisvariant" />
          <p className="route-chain">{routeLabel(variant)}</p>
        </div>
        <div className="builder-status">
          <span className={`variant-status status-${status}`}>{status}</span>
          <strong className={nights === 20 ? "night-total is-complete" : "night-total"}>{nights} / 20 nachten</strong>
          <button type="button" className="secondary-button" onClick={clone}>Kloon variant</button>
        </div>
      </section>
      {source ? <DeltaPanel variant={variant} source={source} /> : null}
      <div className="builder-grid">
        <section className="builder-main">
          <div className="builder-section-heading"><span>01</span><div><h2>Route & nachten</h2><p>Twee of drie hubs. Landgrenzen zijn toegestaan; iedere hub houdt zijn eigen land.</p></div></div>
          <div className="builder-map"><RouteMap hubIds={variant.stops.map((stop) => stop.hubId)} /></div>
          <ol className="builder-stops">
            {variant.stops.map((stop, index) => {
              const hub = hubById.get(stop.hubId);
              const country = hub ? countryById.get(hub.countryId) : undefined;
              return hub ? (
                <li key={hub.id}>
                  <span className="order-number">{index + 1}</span>
                  <div className="stop-copy"><span>{country?.shortName} · {hub.region}</span><strong>{hub.name}</strong><small>Advies {hub.recommendedNights[0]}–{hub.recommendedNights[1]} nachten</small></div>
                  <label className="night-stepper"><span>Nachten</span><button type="button" onClick={() => updateStop(index, { nights: Math.max(0, stop.nights - 1) })} aria-label={`Een nacht minder in ${hub.name}`}>−</button><strong>{stop.nights}</strong><button type="button" onClick={() => updateStop(index, { nights: Math.min(20, stop.nights + 1) })} aria-label={`Een nacht meer in ${hub.name}`}>+</button></label>
                  <div className="order-actions"><button type="button" disabled={index === 0} onClick={() => moveStop(index, -1)} aria-label={`${hub.name} eerder`}>↑</button><button type="button" disabled={index === variant.stops.length - 1} onClick={() => moveStop(index, 1)} aria-label={`${hub.name} later`}>↓</button><button type="button" disabled={variant.stops.length <= 2} onClick={() => setStops(variant.stops.filter((_, stopIndex) => stopIndex !== index))} aria-label={`${hub.name} verwijderen`}>×</button></div>
                </li>
              ) : null;
            })}
          </ol>
          <div className="builder-route-actions">
            <button type="button" className="secondary-button" onClick={applySuggested}>Gebruik geadviseerde verdeling</button>
            <div className="add-hub-control">
              <label htmlFor="add-hub">Hub uit ander land toevoegen</label>
              <div><select id="add-hub" name="add-hub" value={hubToAdd} disabled={variant.stops.length >= 3} onChange={(event) => setHubToAdd(event.target.value)}><option value="">Kies een hub…</option>{availableHubs.map((hub) => <option key={hub.id} value={hub.id}>{countryById.get(hub.countryId)?.shortName} · {hub.name}</option>)}</select><button type="button" disabled={!hubToAdd || variant.stops.length >= 3} onClick={() => { setStops([...variant.stops, { hubId: hubToAdd, nights: 0 }]); setHubToAdd(""); }}>Toevoegen</button></div>
              {variant.stops.length >= 3 ? <small>Maximum van drie hubs bereikt. Verwijder eerst een hub.</small> : null}
            </div>
          </div>
          <div className="builder-section-heading"><span>02</span><div><h2>Transferrealiteit</h2><p>Deur-tot-deur, met overstappen en verloren reistijd. Schattingen blijven zichtbaar als schatting.</p></div></div>
          <div className="transfer-stack">
            {transfers.map((transfer, index) => (
              <article key={`${transfer.from}-${transfer.to}`} className={`transfer-card friction-${transfer.friction}`}>
                <div className="transfer-route"><span>{hubById.get(transfer.from)?.name}</span><span aria-hidden="true">→</span><span>{hubById.get(transfer.to)?.name}</span></div>
                <div className="transfer-data"><div><span>Modaliteit</span><strong>{transfer.mode}</strong></div><div><span>Deur-tot-deur</span><strong>{transfer.duration}</strong></div><div><span>Overstappen</span><strong>{transfer.stops}</strong></div><div><span>Verloren tijd</span><strong>{transfer.lostTime}</strong></div><div><span>Kosten</span><strong>{transfer.cost}</strong></div><div><span>Frictie</span><strong>{transfer.friction}</strong></div></div>
                {transfer.warning ? <p className="warning-text">{transfer.warning}</p> : null}
                <div className="snapshot-line"><StatusTag status={transfer.status} /><EvidenceButton ids={transfer.evidenceIds} label={`Transfer ${index + 1} bewijs`} /></div>
              </article>
            ))}
          </div>
          <div className="builder-section-heading"><span>03</span><div><h2>Poorten & uitzondering</h2><p>Een luchthaven zonder verblijf is geen hub. Uitzonderingen blijven handmatig en expliciet.</p></div></div>
          <div className="field-grid">
            <label><span>Internationale aankomstpoort</span><input name="arrival-port" value={variant.arrivalPort} onChange={(event) => patchVariant({ arrivalPort: event.target.value })} /></label>
            <label><span>Internationale vertrekpoort</span><input name="departure-port" value={variant.departurePort} onChange={(event) => patchVariant({ departurePort: event.target.value })} /></label>
          </div>
          <label className="note-field"><span>Handmatige uitzondering</span><textarea name="manual-exception" rows={3} value={variant.manualException} onChange={(event) => patchVariant({ manualException: event.target.value })} placeholder="Bijv. nachttrein of transitnacht; wordt niet automatisch berekend." /></label>
          <label className="note-field"><span>Beslisnotitie</span><textarea name="variant-note" rows={4} value={variant.note} onChange={(event) => patchVariant({ note: event.target.value })} placeholder="Wat maakt deze route aantrekkelijk, en welk offer accepteren jullie?" /></label>
        </section>
        <aside className="builder-aside">
          <section className="scenario-panel">
            <p className="eyebrow">Maandscenario</p>
            <div className="segmented-control">{months.map((month) => <button key={month} type="button" className={variant.month === month ? "is-active" : ""} onClick={() => patchVariant({ month })}>{month}</button>)}</div>
            {countries.map((country) => <div className="scenario-country" key={country!.id}><strong>{country!.shortName}</strong><p>{country!.climate[variant.month]}</p></div>)}
            <EvidenceButton ids={["climate-estimate"]} label="Klimaatbewijs" />
          </section>
          <section className="cost-panel">
            <p className="eyebrow">Kostenwerkraming</p>
            <div className="cost-total"><span>Afgeronde band</span><strong>{formatEuro(budget.low)}–{formatEuro(budget.high)}</strong></div>
            <dl>{budget.components.map((component) => <div key={component.label}><dt>{component.label}</dt><dd>{formatEuro(component.low)}–{formatEuro(component.high)}</dd></div>)}</dl>
            <p className="assumption">2 volwassenen + Floris met eigen stoel · comfortabel middenniveau · 20 accommodatienachten.</p>
            <p className="exclusion">Exclusief verzekering, vaccinaties en Schipholkosten.</p>
            <EvidenceButton ids={["budget-estimate"]} label="Aannames & status" />
          </section>
          <section className="save-panel">
            <span className={`variant-status status-${status}`}>{status}</span>
            <h2>{nights === 20 ? "Verdeling is rond" : `${20 - nights > 0 ? 20 - nights : nights - 20} nachten ${nights < 20 ? "te verdelen" : "te veel"}`}</h2>
            <p>{status === "vergelijkbaar" ? "Iedere transfer heeft minimaal een schatting of expliciete waarschuwing." : "De variant blijft concept totdat twee of drie hubs samen precies twintig nachten tellen."}</p>
            <label className="check-control"><input name={`compare-builder-${variant.id}`} type="checkbox" checked={state.variantCompare.includes(variant.id)} onChange={() => dispatch({ type: "toggle-variant-compare", variantId: variant.id })} />Toevoegen aan vergelijking</label>
            <Link className="primary-link" to="/reizen">Terug naar varianten →</Link>
            <small>Elke wijziging wordt automatisch lokaal bewaard.</small>
          </section>
        </aside>
      </div>
    </>
  );
}
