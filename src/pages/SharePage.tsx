import { Link } from "react-router-dom";
import { SNAPSHOT_DATE, countryById, hubById } from "../data/research";
import { routeLabel, totalNights, variantStatus } from "../domain";
import { useWorkspace } from "../state/WorkspaceContext";

export function SharePage() {
  const { state } = useWorkspace();
  const preferred = state.variants.find((variant) => variant.id === state.preferredVariantId);
  return (
    <div className="share-page">
      <section className="share-hero"><p className="eyebrow">Alleen-lezen reisbeeld · bijgewerkt in deze browser</p><h1>Voorjaar 2027 in één gespreksoverzicht</h1><p>Twintig nachten met twee volwassenen en Floris. Dit overzicht adviseert niet; het laat vastgelegde keuzes, redenen en onzekerheid zien.</p><div><span>Actief scenario</span><strong>{state.activeMonth}</strong><span>Researchsnapshot</span><strong>{SNAPSHOT_DATE}</strong></div></section>
      <section className="share-section"><p className="eyebrow">Shortlist</p><h2>{state.shortlist.length ? "Landen die verdieping verdienen" : "Nog geen shortlist vastgelegd"}</h2><div className="share-country-grid">{state.shortlist.map((id) => { const country = countryById.get(id); return country ? <article key={id}><span>{country.code}</span><h3>{country.name}</h3><p>{country.summary}</p><blockquote>{state.countryNotes[id] || "Geen reden vastgelegd."}</blockquote><small>{country.research}</small></article> : null; })}</div></section>
      <section className="share-section"><p className="eyebrow">Bewaarde hubconcepten</p><h2>Van land naar reisvorm</h2><div className="read-only-concepts">{Object.entries(state.hubConcepts).filter(([, concept]) => concept.hubIds.length).map(([countryId, concept]) => <article key={countryId}><h3>{countryById.get(countryId)?.name}</h3><ol>{concept.hubIds.map((hubId) => <li key={hubId}>{hubById.get(hubId)?.name}</li>)}</ol><p>{concept.note || "Geen beslisnotitie."}</p></article>)}</div></section>
      <section className="share-section"><p className="eyebrow">Reisvarianten</p><h2>Routes die naast elkaar mogen bestaan</h2><div className="share-variants">{state.variants.map((variant) => <article key={variant.id} className={variant.id === preferred?.id ? "is-preferred" : ""}><span className={`variant-status status-${variantStatus(variant)}`}>{variant.id === preferred?.id ? "Voorlopige voorkeur" : variantStatus(variant)}</span><h3>{variant.name}</h3><p className="route-chain">{routeLabel(variant)}</p><p>{variant.stops.map((stop) => `${hubById.get(stop.hubId)?.name} ${stop.nights}n`).join(" · ")} = {totalNights(variant)}</p><blockquote>{variant.note || "Geen beslisnotitie."}</blockquote>{variant.id === preferred?.id ? <p className="preference-reason">Reden: {state.preferenceReason || "nog niet vastgelegd"}</p> : null}</article>)}</div></section>
      <section className="local-share-warning"><strong>Lokale MVP-beperking</strong><p>Deze pagina is read-only, maar nog geen extern intrekbare deel-link. Hij leest de werkruimte van hetzelfde browserprofiel.</p><Link to="/reismap">Terug naar de Reismap</Link></section>
    </div>
  );
}
