import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { countries, evidenceById } from "../data/research";
import { AtlasMap, CountrySilhouette, countryCentroid } from "../components/AtlasMap";
import { EvidenceButton, StatusTag } from "../components/Evidence";
import { PageIntro } from "../components/AppShell";
import { useWorkspace } from "../state/WorkspaceContext";
import type { Country, Month } from "../types";

const months: Month[] = ["maart", "april", "mei"];
const weightLabels = {
  natuur: "Natuur",
  cultuur: "Cultuur",
  rust: "Rust",
  praktijk: "Praktijk met Floris",
};

function CountryCard({ country, index }: { country: Country; index: number }) {
  const { state, dispatch } = useWorkspace();
  const shortlisted = state.shortlist.includes(country.id);
  const comparing = state.countryCompare.includes(country.id);
  const safetyEvidence = evidenceById.get(country.evidenceIds[0]);

  return (
    <article className={`country-card ${shortlisted ? "is-shortlisted" : ""}`}>
      <div className={`country-poster destination-${country.id}`}>
        <CountrySilhouette countryId={country.id} label={country.name} hubs={country.hubs} />
        <span className="country-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="country-poster-label">{country.character}</span>
      </div>
      <div className="country-card-body">
        <div className="country-card-head">
        <div>
          <div className="country-meta">
            <span>{country.code}</span>
            <span>{country.focus ? "Focusonderzoek" : "Brede referentie"}</span>
          </div>
          <h2>{country.name}</h2>
        </div>
        <button
          type="button"
          className={`shortlist-button ${shortlisted ? "is-active" : ""}`}
          aria-pressed={shortlisted}
          onClick={() => dispatch({ type: "toggle-shortlist", countryId: country.id })}
        >
          {shortlisted ? "Op shortlist" : "+ Shortlist"}
        </button>
        </div>
        <p className="country-summary">{country.summary}</p>
        <div className="country-facts">
          <div>
            <span className="fact-label">Vluchtbelasting</span>
            <strong>{country.flight}</strong>
          </div>
          <div>
            <span className="fact-label">{state.activeMonth}</span>
            <strong>{country.climate[state.activeMonth]}</strong>
          </div>
          <div>
            <span className="fact-label">Zorg & veiligheid</span>
            <strong>{country.care}</strong>
            {safetyEvidence ? <StatusTag status={safetyEvidence.status} /> : null}
          </div>
          <div>
            <span className="fact-label">20 nachten</span>
            <strong>{country.cost}</strong>
          </div>
        </div>
        <details className="country-qualities">
          <summary>Bekijk karakter & afwegingen</summary>
          <dl>
            <div><dt>Met Floris</dt><dd>{country.floris}</dd></div>
            <div><dt>Hubritme</dt><dd>{country.hubFit}</dd></div>
            <div><dt>Karakter</dt><dd>{country.character}</dd></div>
            <div className="tradeoff"><dt>Waar het schuurt</dt><dd>{country.tradeoff}</dd></div>
          </dl>
        </details>
        <div className="evidence-row">
          <EvidenceButton ids={country.evidenceIds} label="Feiten & peildata" />
          <span>{country.research}</span>
        </div>
        <label className="note-field compact-note">
          <span>Waarom wel of niet?</span>
          <textarea
            name={`country-note-${country.id}`}
            value={state.countryNotes[country.id] ?? ""}
            onChange={(event) =>
              dispatch({ type: "set-country-note", countryId: country.id, note: event.target.value })
            }
            placeholder="Korte beslisnotitie…"
            rows={2}
          />
        </label>
        <div className="country-actions">
          <label className="check-control">
            <input
              name={`compare-country-${country.id}`}
              type="checkbox"
              checked={comparing}
              disabled={!comparing && state.countryCompare.length >= 4}
              onChange={() => dispatch({ type: "toggle-country-compare", countryId: country.id })}
            />
            Gericht vergelijken
          </label>
          <Link className="primary-link" to={`/landen/${country.id}`}>
            Open hubkaart <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function CountryAtlas() {
  const { state, dispatch } = useWorkspace();
  const [activeCountryId, setActiveCountryId] = useState(state.shortlist[0] ?? "vietnam");
  const activeCountry = countries.find((country) => country.id === activeCountryId) ?? countries[0];
  const markers = countries.map((country) => ({
    id: country.id,
    label: country.shortName,
    coordinates: countryCentroid(country.hubs),
    countryId: country.id,
    selected: state.shortlist.includes(country.id),
  }));
  const shortlisted = state.shortlist.includes(activeCountry.id);

  return (
    <section className="country-atlas-section" aria-labelledby="country-atlas-title">
      <div className="country-atlas-map">
        <div className="atlas-section-heading">
          <div>
            <p className="eyebrow">Begin bij de geografie</p>
            <h2 id="country-atlas-title">Acht landen, één speelveld</h2>
          </div>
          <p>Klik een marker om sfeer, afstand en hubspreiding te bekijken.</p>
        </div>
        <AtlasMap
          markers={markers}
          activeMarkerId={activeCountry.id}
          highlightedCountryIds={countries.map((country) => country.id)}
          onActivate={setActiveCountryId}
          scope="asia"
          ariaLabel="Interactieve kaart van acht landen in Azië"
        />
      </div>
      <aside className={`country-atlas-focus destination-${activeCountry.id}`} aria-live="polite">
        <div className="atlas-focus-code">{activeCountry.code}</div>
        <div>
          <p className="eyebrow">Nu op de kaart</p>
          <h2>{activeCountry.name}</h2>
          <p className="atlas-focus-summary">{activeCountry.summary}</p>
        </div>
        <div className="atlas-focus-hubs">
          {activeCountry.hubs.map((hub, index) => (
            <span key={hub.id}><b>{index + 1}</b>{hub.name}</span>
          ))}
        </div>
        <div className="atlas-focus-tradeoff">
          <span>Belangrijkste offer</span>
          <p>{activeCountry.tradeoff}</p>
        </div>
        <div className="atlas-focus-actions">
          <button type="button" className={`shortlist-button ${shortlisted ? "is-active" : ""}`} onClick={() => dispatch({ type: "toggle-shortlist", countryId: activeCountry.id })}>
            {shortlisted ? "✓ Op shortlist" : "+ Zet op shortlist"}
          </button>
          <Link className="primary-link" to={`/landen/${activeCountry.id}`}>Open hubkaart →</Link>
        </div>
      </aside>
    </section>
  );
}

function CountryComparison({ selected }: { selected: Country[] }) {
  if (selected.length < 2) return null;
  const rows: [string, (country: Country) => string][] = [
    ["Vlucht", (country) => country.flight],
    ["Klimaat", (country) => country.climate["april"]],
    ["Met Floris", (country) => country.floris],
    ["Zorg & veiligheid", (country) => country.care],
    ["Twee of drie hubs", (country) => country.hubFit],
    ["Natuur & cultuur", (country) => country.character],
    ["Kostenoriëntatie", (country) => country.cost],
    ["Belangrijkste offer", (country) => country.tradeoff],
    ["Onderzoeksdekking", (country) => country.research],
  ];
  return (
    <section className="comparison-section" aria-labelledby="country-comparison-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Gerichte vergelijking · {selected.length} landen</p>
          <h2 id="country-comparison-title">Concrete verschillen, zonder eindscore</h2>
        </div>
        <p>Gelijke termen blijven staan zodat gaten en onzekerheid zichtbaar zijn.</p>
      </div>
      <div className="comparison-table" style={{ "--columns": selected.length } as React.CSSProperties}>
        <div className="comparison-corner">Onderwerp</div>
        {selected.map((country) => <div className="comparison-head" key={country.id}>{country.name}</div>)}
        {rows.map(([label, read]) => (
          <div className="comparison-row-group" key={label}>
            <div className="comparison-label">{label}</div>
            {selected.map((country) => <div data-column={country.name} key={country.id}>{read(country)}</div>)}
          </div>
        ))}
      </div>
    </section>
  );
}

export function CountriesPage() {
  const { state, dispatch } = useWorkspace();
  const ordered = useMemo(() => {
    if (!state.analysisEnabled) return countries;
    return [...countries].sort((a, b) => {
      const total = (country: Country) =>
        Object.entries(state.weights).reduce(
          (sum, [key, weight]) => sum + country.lens[key as keyof Country["lens"]] * weight,
          0,
        );
      return total(b) - total(a);
    });
  }, [state.analysisEnabled, state.weights]);
  const selected = state.countryCompare.map((id) => countries.find((country) => country.id === id)).filter((country): country is Country => Boolean(country));

  return (
    <>
      <PageIntro
        eyebrow="Beslisruimte 01 · Landen"
        title="Welke landen verdienen verdieping?"
        description="Alle acht blijven in beeld. Shortlist wat gesprek verdient; de werkplaats kiest geen winnaar."
        action={<div className="decision-count"><strong>{state.shortlist.length}</strong><span>op shortlist</span></div>}
      />
      <section className="profile-strip" aria-label="Actief reisprofiel">
        <div><span>Wanneer</span><strong>Voorjaar 2027</strong></div>
        <div><span>Reizigers</span><strong>2 volwassenen + Floris</strong></div>
        <div><span>Ritme</span><strong>2–3 hubs · 20 nachten</strong></div>
        <div><span>Ambitie</span><strong>Natuur × cultuur, praktisch</strong></div>
      </section>
      <CountryAtlas />
      <section className="country-toolbar" aria-label="Landenfilters">
        <div>
          <span className="control-label">Maandscenario</span>
          <div className="segmented-control">
            {months.map((month) => (
              <button key={month} type="button" className={state.activeMonth === month ? "is-active" : ""} onClick={() => dispatch({ type: "set-month", month })}>
                {month}
              </button>
            ))}
          </div>
        </div>
        <div className="analysis-control">
          <div>
            <span className="control-label">Persoonlijke analyselens</span>
            <p>Sorteert alleen na activering; er verschijnt geen score.</p>
          </div>
          <button type="button" className={`toggle-button ${state.analysisEnabled ? "is-active" : ""}`} aria-pressed={state.analysisEnabled} onClick={() => dispatch({ type: "toggle-analysis" })}>
            {state.analysisEnabled ? "Lens actief" : "Lens activeren"}
          </button>
        </div>
      </section>
      {state.analysisEnabled ? (
        <section className="analysis-panel">
          <div className="analysis-copy">
            <p className="eyebrow">Persoonlijke lens</p>
            <h2>Jullie nadruk, geen objectieve rangorde</h2>
            <p>De kaartvolgorde reageert op deze kwalitatieve nadruk. Waarden blijven zichtbaar en controleerbaar.</p>
            <button type="button" className="text-button" onClick={() => dispatch({ type: "reset-weights" })}>Reset analyselens</button>
          </div>
          <div className="weight-grid">
            {Object.entries(state.weights).map(([key, value]) => (
              <label key={key}>
                <span>{weightLabels[key as keyof typeof weightLabels]} <strong>{value}</strong></span>
                <input name={`weight-${key}`} type="range" min="0" max="5" step="1" value={value} onChange={(event) => dispatch({ type: "set-weight", key: key as keyof typeof state.weights, value: Number(event.target.value) })} />
              </label>
            ))}
          </div>
        </section>
      ) : null}
      <div className="mix-heading">
        <h2>De brede mix</h2>
        <p>{state.countryCompare.length}/4 geselecteerd voor gerichte vergelijking</p>
      </div>
      <section className="country-grid">
        {ordered.map((country, index) => <CountryCard country={country} index={index} key={country.id} />)}
      </section>
      <CountryComparison selected={selected} />
    </>
  );
}
