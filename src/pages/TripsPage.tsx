import { Link, useNavigate } from "react-router-dom";
import { EvidenceButton } from "../components/Evidence";
import { PageIntro } from "../components/AppShell";
import { RouteMap } from "../components/RouteMap";
import { SNAPSHOT_DATE, countryById, hubById } from "../data/research";
import {
  countryIdsForVariant,
  formatEuro,
  heaviestFriction,
  routeLabel,
  totalNights,
  variantBudget,
  variantStatus,
  variantTransfers,
} from "../domain";
import { useWorkspace } from "../state/WorkspaceContext";
import type { Variant } from "../types";

function VariantCard({ variant }: { variant: Variant }) {
  const { state, dispatch, cloneVariant } = useWorkspace();
  const navigate = useNavigate();
  const status = variantStatus(variant);
  const compare = state.variantCompare.includes(variant.id);
  const preferred = state.preferredVariantId === variant.id;
  const countries = countryIdsForVariant(variant).map((id) => countryById.get(id)?.shortName).filter(Boolean);
  const transfers = variantTransfers(variant);
  const budget = variantBudget(variant);
  const warnings = transfers.filter((transfer) => transfer.warning || transfer.status !== "bevestigd");
  const clone = () => {
    const id = cloneVariant(variant.id);
    if (id) navigate(`/reizen/${id}`);
  };
  return (
    <article className={`variant-card ${preferred ? "is-preferred" : ""}`}>
      <div className="variant-card-map">
        <RouteMap hubIds={variant.stops.map((stop) => stop.hubId)} compact />
        <span className="variant-map-caption">{countries.join(" + ")} · {variant.month}</span>
      </div>
      <div className="variant-card-top">
        <div>
          <span className={`variant-status status-${status}`}>{preferred ? "Voorlopige voorkeur" : status}</span>
          <h2>{variant.name}</h2>
          <p className="route-chain">{routeLabel(variant)}</p>
        </div>
        <div className="variant-month">{variant.month}</div>
      </div>
      <div className="variant-stats">
        <div><span>Landen</span><strong>{countries.join(" + ")}</strong></div>
        <div><span>Nachten</span><strong>{variant.stops.map((stop) => `${stop.nights}`).join(" · ")} = {totalNights(variant)}</strong></div>
        <div><span>Transfers</span><strong>{transfers.length} · max. {heaviestFriction(variant)}</strong></div>
        <div><span>Werkraming</span><strong>{formatEuro(budget.low)}–{formatEuro(budget.high)}</strong></div>
      </div>
      <p className="variant-note">{variant.note || "Nog geen beslisnotitie."}</p>
      {warnings.length > 0 ? <p className="warning-text">{warnings[0]?.warning ?? "Ten minste één onderdeel is geschat."}</p> : null}
      <div className="snapshot-line">
        <span>Snapshot {SNAPSHOT_DATE}</span>
        <EvidenceButton ids={["budget-estimate", ...transfers.flatMap((transfer) => transfer.evidenceIds)]} label="Researchstatus" />
      </div>
      <div className="variant-card-actions">
        <Link className="primary-link" to={`/reizen/${variant.id}`}>Open builder →</Link>
        <button type="button" className="secondary-button" onClick={clone}>Kloon</button>
        <label className="check-control">
          <input name={`compare-variant-${variant.id}`} type="checkbox" checked={compare} disabled={!compare && state.variantCompare.length >= 4} onChange={() => dispatch({ type: "toggle-variant-compare", variantId: variant.id })} />
          Vergelijk
        </label>
      </div>
      <div className="preference-control">
        <button type="button" className={preferred ? "is-active" : ""} onClick={() => dispatch({ type: "set-preference", variantId: preferred ? undefined : variant.id })}>
          {preferred ? "✓ Voorlopige voorkeur" : "Markeer voorlopige voorkeur"}
        </button>
        {preferred ? (
          <label>
            <span>Waarom?</span>
            <textarea name="preference-reason" rows={2} value={state.preferenceReason} onChange={(event) => dispatch({ type: "set-preference", variantId: variant.id, reason: event.target.value })} placeholder="Leg de gezamenlijke reden vast…" />
          </label>
        ) : null}
      </div>
      <button type="button" className="danger-text" onClick={() => {
        if (window.confirm(`Variant “${variant.name}” verwijderen? Landen en hubs blijven bewaard.`)) dispatch({ type: "delete-variant", variantId: variant.id });
      }}>Variant verwijderen</button>
    </article>
  );
}

function valueRows(variant: Variant) {
  const countries = countryIdsForVariant(variant).map((id) => countryById.get(id)).filter(Boolean);
  const hubs = variant.stops.map((stop) => hubById.get(stop.hubId)).filter(Boolean);
  const transfers = variantTransfers(variant);
  const budget = variantBudget(variant);
  return {
    "Route & geografie": routeLabel(variant),
    "Nachten & rust": `${variant.stops.map((stop) => `${hubById.get(stop.hubId)?.name} ${stop.nights}n`).join(" · ")} · ${totalNights(variant) === 20 ? "20 rond" : `${totalNights(variant)}/20`}`,
    "Transfers & belasting": transfers.length ? transfers.map((transfer) => `${transfer.mode}, ${transfer.duration}, ${transfer.friction}`).join(" · ") : "Geen inter-hubtransfer",
    "Natuur, cultuur & karakter": hubs.map((hub) => hub?.character).join(" · "),
    "Praktijk met Floris": countries.map((country) => country?.floris).join(" · "),
    "Zorg, veiligheid & klimaat": countries.map((country) => `${country?.shortName}: ${country?.care}; ${country?.climate[variant.month]}`).join(" · "),
    "Kosten & aannames": `${formatEuro(budget.low)}–${formatEuro(budget.high)} · werkraming · eigen stoel Floris`,
    "Voordelen, offers & waarschuwingen": `${variant.note || "Voordeel nog niet benoemd."} · ${transfers.find((transfer) => transfer.warning)?.warning ?? countries[0]?.tradeoff ?? "Geen waarschuwing benoemd."}`,
    "Researchdekking": `Snapshot ${SNAPSHOT_DATE} · ${transfers.some((transfer) => transfer.status === "ontbrekend") ? "transfergap zichtbaar" : "transfers minimaal geschat"}`,
  };
}

function VariantComparison({ variants }: { variants: Variant[] }) {
  if (variants.length < 2) return null;
  const labels = Object.keys(valueRows(variants[0])) as (keyof ReturnType<typeof valueRows>)[];
  return (
    <section className="comparison-section trip-comparison" aria-labelledby="trip-compare-title">
      <div className="section-heading">
        <div><p className="eyebrow">Beslisruimte 03B · {variants.length} varianten</p><h2 id="trip-compare-title">Wat verandert er echt?</h2></div>
        <p>Geen score. Gaten, offers en verschillen blijven onderdeel van het gesprek.</p>
      </div>
      <div className="comparison-table" style={{ "--columns": variants.length } as React.CSSProperties}>
        <div className="comparison-corner">Onderwerp</div>
        {variants.map((variant) => <div className="comparison-head" key={variant.id}>{variant.name}{variant.clonedFrom ? <small>Kloonvariant</small> : null}</div>)}
        {labels.map((label) => (
          <div className="comparison-row-group" key={label}>
            <div className="comparison-label">{label}</div>
            {variants.map((variant) => <div data-column={variant.name} key={variant.id}>{valueRows(variant)[label]}</div>)}
          </div>
        ))}
      </div>
    </section>
  );
}

export function TripsPage() {
  const { state } = useWorkspace();
  const compared = state.variantCompare.map((id) => state.variants.find((variant) => variant.id === id)).filter((variant): variant is Variant => Boolean(variant));
  return (
    <>
      <PageIntro eyebrow="Beslisruimte 03 · Reizen" title="Welke route past bij de geaccepteerde offers?" description="Bouw, kloon en vergelijk concrete varianten. Een voorkeur verschijnt alleen als jullie die zelf markeren." action={<div className="decision-count"><strong>{state.variants.length}</strong><span>reisvarianten</span></div>} />
      {state.variants.length === 0 ? (
        <section className="empty-state">
          <span className="empty-index">01</span>
          <div><p className="eyebrow">Nog geen varianten</p><h2>Begin bij een hubconcept</h2><p>Kies binnen een land twee of drie hubs. De overdracht maakt een zelfstandige variant die je daarna cross-country kunt uitbreiden.</p><Link className="primary-link" to="/landen">Verken landen en hubs →</Link></div>
        </section>
      ) : (
        <>
          <div className="mix-heading"><h2>Variantbibliotheek</h2><p>{state.variantCompare.length}/4 geselecteerd voor vergelijking</p></div>
          <section className="variant-grid">{state.variants.map((variant) => <VariantCard variant={variant} key={variant.id} />)}</section>
        </>
      )}
      <VariantComparison variants={compared} />
    </>
  );
}
