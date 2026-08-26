import { getTransfer, hubById } from "./data/research";
import type { Friction, Variant, WorkspaceState } from "./types";

export const DEFAULT_WEIGHTS: WorkspaceState["weights"] = {
  natuur: 3,
  cultuur: 3,
  rust: 3,
  praktijk: 3,
};

export function totalNights(variant: Variant): number {
  return variant.stops.reduce((sum, stop) => sum + stop.nights, 0);
}

export function variantTransfers(variant: Variant) {
  return variant.stops.slice(0, -1).map((stop, index) => {
    const next = variant.stops[index + 1];
    return getTransfer(stop.hubId, next.hubId);
  });
}

export function variantStatus(variant: Variant): "concept" | "vergelijkbaar" {
  const transfersCovered = variantTransfers(variant).every(
    (transfer) => transfer.status !== "ontbrekend" || Boolean(transfer.warning),
  );
  return variant.stops.length >= 2 && totalNights(variant) === 20 && transfersCovered
    ? "vergelijkbaar"
    : "concept";
}

export function routeLabel(variant: Variant): string {
  return variant.stops
    .map((stop) => hubById.get(stop.hubId)?.name ?? "Onbekende hub")
    .join(" → ");
}

export function frictionRank(friction: Friction): number {
  return { licht: 1, voelbaar: 2, zwaar: 3 }[friction];
}

export function heaviestFriction(variant: Variant): Friction | "geen" {
  const items = variantTransfers(variant);
  if (items.length === 0) return "geen";
  return items.reduce((heaviest, transfer) =>
    frictionRank(transfer.friction) > frictionRank(heaviest) ? transfer.friction : heaviest,
  "licht" as Friction);
}

export function suggestedNights(hubId: string): number {
  const range = hubById.get(hubId)?.recommendedNights;
  if (!range) return 0;
  return Math.round((range[0] + range[1]) / 2);
}

export function distributeTwenty(hubIds: string[]): number[] {
  if (hubIds.length === 0) return [];
  const suggestions = hubIds.map(suggestedNights);
  const sum = suggestions.reduce((total, value) => total + value, 0);
  if (sum === 0) {
    const base = Math.floor(20 / hubIds.length);
    return hubIds.map((_, index) => base + (index < 20 % hubIds.length ? 1 : 0));
  }
  const raw = suggestions.map((value) => (value / sum) * 20);
  const nights = raw.map(Math.floor);
  let remaining = 20 - nights.reduce((total, value) => total + value, 0);
  raw
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((a, b) => b.fraction - a.fraction)
    .forEach(({ index }) => {
      if (remaining > 0) {
        nights[index] += 1;
        remaining -= 1;
      }
    });
  return nights;
}

export function countryIdsForVariant(variant: Variant): string[] {
  return Array.from(
    new Set(
      variant.stops
        .map((stop) => hubById.get(stop.hubId)?.countryId)
        .filter((id): id is string => Boolean(id)),
    ),
  );
}

export function variantBudget(variant: Variant) {
  const countryCount = countryIdsForVariant(variant).length;
  const transferCount = Math.max(variant.stops.length - 1, 0);
  const crossBorder = Math.max(countryCount - 1, 0);
  const components = [
    { label: "Internationale vlucht", low: 2100 + crossBorder * 300, high: 3800 + crossBorder * 700 },
    { label: "Accommodatie", low: 1800, high: 3400 },
    { label: "Eten & drinken", low: 900, high: 1700 },
    { label: "Lokaal dagelijks vervoer", low: 300, high: 750 },
    { label: "Inter-hubtransfers", low: transferCount * 120 + crossBorder * 180, high: transferCount * 380 + crossBorder * 420 },
    { label: "Activiteiten & uitstappen", low: 450, high: 1100 },
  ];
  return {
    components,
    low: components.reduce((sum, component) => sum + component.low, 0),
    high: components.reduce((sum, component) => sum + component.high, 0),
  };
}

export function formatEuro(value: number): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(value / 50) * 50);
}
