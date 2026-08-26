import { useState } from "react";
import { evidenceById } from "../data/research";
import type { EvidenceStatus } from "../types";

const statusLabel: Record<EvidenceStatus, string> = {
  bevestigd: "Bevestigd",
  geschat: "Geschat",
  ontbrekend: "Ontbreekt",
  tegenstrijdig: "Tegenstrijdig",
};

export function StatusTag({ status }: { status: EvidenceStatus }) {
  return <span className={`status-tag status-${status}`}>{statusLabel[status]}</span>;
}

export function EvidenceButton({ ids, label = "Bronnen" }: { ids: string[]; label?: string }) {
  const [open, setOpen] = useState(false);
  const items = ids.map((id) => evidenceById.get(id)).filter(Boolean);
  const weakest = items.some((item) => item?.status === "ontbrekend")
    ? "ontbrekend"
    : items.some((item) => item?.status === "tegenstrijdig")
      ? "tegenstrijdig"
      : items.some((item) => item?.status === "geschat")
        ? "geschat"
        : "bevestigd";

  return (
    <span className="evidence-control">
      <button
        type="button"
        className={`evidence-button evidence-${weakest}`}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">●</span> {label}
      </button>
      {open ? (
        <span className="evidence-popover" role="dialog" aria-label={`${label} en peildata`}>
          <span className="popover-heading">Onderbouwing</span>
          {items.map((item) =>
            item ? (
              <span className="evidence-item" key={item.id}>
                <span className="evidence-title">
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noreferrer">
                      {item.label}
                    </a>
                  ) : (
                    item.label
                  )}
                  <StatusTag status={item.status} />
                </span>
                <span>
                  Peildatum {item.checkedAt} · {item.type}
                </span>
                <span>{item.scope}</span>
                {item.note ? <span className="muted">{item.note}</span> : null}
              </span>
            ) : null,
          )}
          <button type="button" className="text-button" onClick={() => setOpen(false)}>
            Sluiten
          </button>
        </span>
      ) : null}
    </span>
  );
}
