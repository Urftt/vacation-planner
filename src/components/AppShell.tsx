import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useWorkspace } from "../state/WorkspaceContext";

export function AppShell() {
  const { state } = useWorkspace();
  const location = useLocation();
  const readOnly = location.pathname === "/delen";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Naar inhoud
      </a>
      <header className="site-header">
        <NavLink to="/landen" className="brand" aria-label="Reiswerkplaats start">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>
            <strong>Reiswerkplaats</strong>
            <small>Voorjaar 2027 · 20 nachten</small>
          </span>
        </NavLink>
        {!readOnly ? (
          <nav className="main-nav" aria-label="Hoofdnavigatie">
            <NavLink to="/landen">Landen</NavLink>
            <NavLink to="/reizen">Reizen</NavLink>
          </nav>
        ) : (
          <span className="read-only-stamp">Alleen lezen</span>
        )}
        <div className="header-tools">
          <span className="month-chip">{state.activeMonth}</span>
          {!readOnly ? (
            <NavLink to="/reismap" className="map-link">
              Reismap
              <span>{state.shortlist.length + state.variants.length}</span>
            </NavLink>
          ) : null}
        </div>
      </header>
      <main id="main-content" className="page-shell">
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>Gecureerde snapshot · 24 augustus 2026</span>
        <span>Geen live prijzen of automatische winnaar</span>
      </footer>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
      </div>
      {action ? <div className="intro-action">{action}</div> : null}
    </section>
  );
}
