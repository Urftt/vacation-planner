import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { EvidenceButton, StatusTag } from "../components/Evidence";
import { PageIntro } from "../components/AppShell";
import { RouteMap } from "../components/RouteMap";
import { countryById, getTransfer } from "../data/research";
import { useWorkspace } from "../state/WorkspaceContext";

export function CountryHubsPage() {
  const { countryId } = useParams();
  const country = countryId ? countryById.get(countryId) : undefined;
  const { state, dispatch, createVariantFromCountry } = useWorkspace();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("");
  const [activeHubId, setActiveHubId] = useState(country?.hubs[0]?.id ?? "");
  const [replacementCandidate, setReplacementCandidate] = useState<string>();
  const [mobileView, setMobileView] = useState<"lijst" | "kaart">("kaart");

  if (!country || !countryId) return <Navigate to="/landen" replace />;
  const concept = state.hubConcepts[countryId] ?? { hubIds: [], note: "" };
  const activeHub = country.hubs.find((hub) => hub.id === activeHubId) ?? country.hubs[0];
  const filtered = country.hubs.filter((hub) =>
    `${hub.name} ${hub.region} ${hub.character}`.toLowerCase().includes(filter.toLowerCase()),
  );
  const transferItems = concept.hubIds.slice(0, -1).map((hubId, index) =>
    getTransfer(hubId, concept.hubIds[index + 1]),
  );
  const recommended = concept.hubIds.reduce(
      (total, hubId) => {
        const range = country.hubs.find((hub) => hub.id === hubId)?.recommendedNights ?? [0, 0];
        return [total[0] + range[0], total[1] + range[1]] as [number, number];
      },
      [0, 0] as [number, number],
    );

  const setConcept = (patch: Partial<typeof concept>) => {
    dispatch({ type: "set-hub-concept", countryId, concept: { ...concept, ...patch } });
  };
  const toggleHub = (hubId: string) => {
    if (concept.hubIds.includes(hubId)) {
      setConcept({ hubIds: concept.hubIds.filter((id) => id !== hubId) });
      return;
    }
    if (concept.hubIds.length >= 3) {
      setReplacementCandidate(hubId);
      return;
    }
    setConcept({ hubIds: [...concept.hubIds, hubId] });
  };
  const moveHub = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= concept.hubIds.length) return;
    const ids = [...concept.hubIds];
    [ids[index], ids[nextIndex]] = [ids[nextIndex], ids[index]];
    setConcept({ hubIds: ids });
  };
  const saveVariant = () => {
    const variantId = createVariantFromCountry(countryId);
    if (variantId) navigate(`/reizen/${variantId}`);
  };

  return (
    <>
      <nav className="breadcrumb" aria-label="Kruimelpad">
        <Link to="/landen">Landen</Link><span>/</span><span>{country.name}</span>
      </nav>
      <PageIntro
        eyebrow={`Beslisruimte 02 · ${country.focus ? "Focusonderzoek" : "Brede referentie"}`}
        title={`${country.name}: welke hubs dragen de reis?`}
        description={`${country.summary} ${country.tradeoff}`}
        action={<div className="decision-count"><strong>{concept.hubIds.length}</strong><span>van maximaal 3 hubs</span></div>}
      />
      <div className="land-summary-bar">
        <div><span>Karakter</span><strong>{country.character}</strong></div>
        <div><span>Met Floris</span><strong>{country.floris}</strong></div>
        <div><span>Onderzoek</span><strong>{country.research}</strong></div>
        <EvidenceButton ids={country.evidenceIds} label="Landfeiten" />
      </div>
      <div className="mobile-view-toggle segmented-control" aria-label="Mobiele hubweergave">
        <button type="button" className={mobileView === "lijst" ? "is-active" : ""} onClick={() => setMobileView("lijst")}>Lijst</button>
        <button type="button" className={mobileView === "kaart" ? "is-active" : ""} onClick={() => setMobileView("kaart")}>Kaart</button>
      </div>
      <section className="hub-workspace">
        <aside className={`hub-library mobile-${mobileView}`} aria-label="Hubbibliotheek">
          <div className="workspace-panel-head">
            <div><span className="panel-number">A</span><h2>Hubbibliotheek</h2></div>
            <span>{filtered.length} plekken</span>
          </div>
          <label className="search-field">
            <span className="sr-only">Filter hubs</span>
            <input name="hub-filter" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter op plek of karakter…" />
          </label>
          <div className="hub-list">
            {filtered.map((hub) => {
              const selectedIndex = concept.hubIds.indexOf(hub.id);
              return (
                <article key={hub.id} className={`hub-list-item ${activeHub.id === hub.id ? "is-active" : ""}`}>
                  <button type="button" className="hub-open" onClick={() => setActiveHubId(hub.id)}>
                    <span className="hub-region">{hub.region}</span>
                    <strong>{hub.name}</strong>
                    <span>{hub.character}</span>
                    <small>{hub.recommendedNights[0]}–{hub.recommendedNights[1]} nachten geadviseerd</small>
                  </button>
                  <button type="button" className={`hub-select ${selectedIndex >= 0 ? "is-selected" : ""}`} aria-pressed={selectedIndex >= 0} onClick={() => toggleHub(hub.id)}>
                    {selectedIndex >= 0 ? `${selectedIndex + 1} · gekozen` : "+ kiezen"}
                  </button>
                </article>
              );
            })}
          </div>
        </aside>
        <div className={`hub-map-panel mobile-${mobileView}`}>
          <div className="workspace-panel-head">
            <div><span className="panel-number">B</span><h2>Geografie</h2></div>
            <span>Volgorde, geen reistijd</span>
          </div>
          <RouteMap
            hubIds={concept.hubIds.length > 0 ? concept.hubIds : country.hubs.map((hub) => hub.id)}
            activeHubId={activeHub.id}
            onActivate={setActiveHubId}
            drawRoute={concept.hubIds.length > 0}
          />
        </div>
        <aside className="hub-inspector" aria-label="Hubdetail">
          <div className="workspace-panel-head">
            <div><span className="panel-number">C</span><h2>Inspecteur</h2></div>
            <EvidenceButton ids={activeHub.evidenceIds} label="Bewijs" />
          </div>
          <div className="hub-inspector-hero">
            <span>{activeHub.region}</span>
            <h2>{activeHub.name}</h2>
            <p>{activeHub.intro}</p>
          </div>
          <dl className="inspector-details">
            <div><dt>Wat voegt dit toe?</dt><dd>{activeHub.contribution}</dd></div>
            <div className="day-trip-detail"><dt>Uitstappen</dt><dd>{activeHub.dayTrips.map((trip) => <span key={trip}>{trip}</span>)}</dd></div>
            <div><dt>Aankomst & lokaal</dt><dd>{activeHub.arrival}</dd></div>
            <div><dt>Dagelijkse praktijk</dt><dd>{activeHub.practical}</dd></div>
            <div><dt>Met Floris</dt><dd>{activeHub.floris}</dd></div>
            <div className="omit-detail"><dt>Reden om weg te laten</dt><dd>{activeHub.omitReason}</dd></div>
          </dl>
          <button type="button" className="wide-secondary" onClick={() => toggleHub(activeHub.id)}>
            {concept.hubIds.includes(activeHub.id) ? "Uit concept verwijderen" : "Aan hubconcept toevoegen"}
          </button>
        </aside>
        <aside className="concept-panel" aria-label="Bewaard hubconcept">
          <div className="workspace-panel-head">
            <div><span className="panel-number">D</span><h2>Hubconcept</h2></div>
            <StatusTag status={concept.hubIds.length >= 2 ? "bevestigd" : "ontbrekend"} />
          </div>
          <p className="concept-instruction">Kies 2 of 3 hubs. Jouw volgorde wordt apart bewaard voor {country.name}.</p>
          {replacementCandidate ? (
            <div className="replacement-panel" role="alert">
              <strong>Drie hubs is het maximum.</strong>
              <p>Welke plek wil je vervangen door {country.hubs.find((hub) => hub.id === replacementCandidate)?.name}?</p>
              {concept.hubIds.map((id, index) => (
                <button key={id} type="button" onClick={() => {
                  const ids = [...concept.hubIds];
                  ids[index] = replacementCandidate;
                  setConcept({ hubIds: ids });
                  setReplacementCandidate(undefined);
                }}>
                  Vervang {country.hubs.find((hub) => hub.id === id)?.name}
                </button>
              ))}
              <button type="button" className="text-button" onClick={() => setReplacementCandidate(undefined)}>Annuleren</button>
            </div>
          ) : null}
          {concept.hubIds.length === 0 ? <div className="empty-state-small">Nog geen hubs gekozen.</div> : (
            <ol className="selected-hubs">
              {concept.hubIds.map((id, index) => {
                const hub = country.hubs.find((item) => item.id === id);
                return hub ? (
                  <li key={id}>
                    <span className="order-number">{index + 1}</span>
                    <div><strong>{hub.name}</strong><small>{hub.recommendedNights[0]}–{hub.recommendedNights[1]} nachten</small></div>
                    <div className="order-actions">
                      <button type="button" disabled={index === 0} onClick={() => moveHub(index, -1)} aria-label={`${hub.name} eerder`}>↑</button>
                      <button type="button" disabled={index === concept.hubIds.length - 1} onClick={() => moveHub(index, 1)} aria-label={`${hub.name} later`}>↓</button>
                      <button type="button" onClick={() => toggleHub(id)} aria-label={`${hub.name} verwijderen`}>×</button>
                    </div>
                  </li>
                ) : null;
              })}
            </ol>
          )}
          <div className="night-band">
            <span>Geadviseerde band</span>
            <strong>{recommended[0]}–{recommended[1]} <small>/ 20 nachten</small></strong>
          </div>
          {transferItems.length > 0 ? (
            <div className="concept-transfers">
              {transferItems.map((transfer, index) => (
                <div key={`${transfer.from}-${transfer.to}`}>
                  <span>Transfer {index + 1}</span>
                  <strong>{transfer.mode} · {transfer.duration}</strong>
                  <small>{transfer.friction} · {transfer.stops}</small>
                  {transfer.warning ? <p className="warning-text">{transfer.warning}</p> : null}
                  <EvidenceButton ids={transfer.evidenceIds} label="Transferbewijs" />
                </div>
              ))}
            </div>
          ) : null}
          <label className="note-field">
            <span>Beslisnotitie</span>
            <textarea name={`hub-concept-note-${country.id}`} value={concept.note} onChange={(event) => setConcept({ note: event.target.value })} rows={3} placeholder="Waarom voelt deze combinatie kansrijk?" />
          </label>
          <button type="button" className="primary-button" disabled={concept.hubIds.length < 2} onClick={saveVariant}>Opslaan als reisvariant <span aria-hidden="true">→</span></button>
          <p className="save-note">Automatisch lokaal bewaard · latere conceptwijzigingen veranderen varianten niet.</p>
        </aside>
      </section>
    </>
  );
}
