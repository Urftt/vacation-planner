export type Month = "maart" | "april" | "mei";
export type EvidenceStatus = "bevestigd" | "geschat" | "ontbrekend" | "tegenstrijdig";
export type EvidenceType = "bronfeit" | "redactionele interpretatie" | "afgeleide berekening";
export type Friction = "licht" | "voelbaar" | "zwaar";

export interface Evidence {
  id: string;
  label: string;
  url?: string;
  checkedAt: string;
  scope: string;
  status: EvidenceStatus;
  type: EvidenceType;
  note?: string;
}

export interface Hub {
  id: string;
  countryId: string;
  name: string;
  region: string;
  coordinates: [number, number];
  intro: string;
  character: string;
  contribution: string;
  recommendedNights: [number, number];
  dayTrips: string[];
  arrival: string;
  practical: string;
  floris: string;
  omitReason: string;
  evidenceIds: string[];
}

export interface Country {
  id: string;
  name: string;
  shortName: string;
  code: string;
  focus: boolean;
  summary: string;
  tradeoff: string;
  flight: string;
  climate: Record<Month, string>;
  floris: string;
  care: string;
  hubFit: string;
  character: string;
  cost: string;
  research: string;
  evidenceIds: string[];
  hubs: Hub[];
  lens: Record<"natuur" | "cultuur" | "rust" | "praktijk", number>;
}

export interface Transfer {
  from: string;
  to: string;
  mode: string;
  duration: string;
  stops: string;
  friction: Friction;
  lostTime: string;
  cost: string;
  status: EvidenceStatus;
  warning?: string;
  evidenceIds: string[];
}

export interface HubConcept {
  hubIds: string[];
  note: string;
}

export interface VariantStop {
  hubId: string;
  nights: number;
}

export interface Variant {
  id: string;
  name: string;
  note: string;
  month: Month;
  stops: VariantStop[];
  arrivalPort: string;
  departurePort: string;
  manualException: string;
  snapshotId: string;
  clonedFrom?: string;
}

export interface WorkspaceState {
  version: 1;
  activeMonth: Month;
  shortlist: string[];
  countryNotes: Record<string, string>;
  countryCompare: string[];
  analysisEnabled: boolean;
  weights: Record<"natuur" | "cultuur" | "rust" | "praktijk", number>;
  hubConcepts: Record<string, HubConcept>;
  variants: Variant[];
  variantCompare: string[];
  preferredVariantId?: string;
  preferenceReason: string;
}
