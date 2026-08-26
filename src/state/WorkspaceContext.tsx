import {
  createContext,
  type Dispatch,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { SNAPSHOT_ID, countryById, hubById } from "../data/research";
import { DEFAULT_WEIGHTS, distributeTwenty } from "../domain";
import type { HubConcept, Month, Variant, WorkspaceState } from "../types";

export const STORAGE_KEY = "reiswerkplaats.workspace.v1";

export const initialWorkspace: WorkspaceState = {
  version: 1,
  activeMonth: "april",
  shortlist: [],
  countryNotes: {},
  countryCompare: [],
  analysisEnabled: false,
  weights: DEFAULT_WEIGHTS,
  hubConcepts: {},
  variants: [],
  variantCompare: [],
  preferenceReason: "",
};

type Action =
  | { type: "toggle-shortlist"; countryId: string }
  | { type: "set-month"; month: Month }
  | { type: "set-country-note"; countryId: string; note: string }
  | { type: "toggle-country-compare"; countryId: string }
  | { type: "toggle-analysis" }
  | { type: "set-weight"; key: keyof WorkspaceState["weights"]; value: number }
  | { type: "reset-weights" }
  | { type: "set-hub-concept"; countryId: string; concept: HubConcept }
  | { type: "add-variant"; variant: Variant }
  | { type: "patch-variant"; variantId: string; patch: Partial<Variant> }
  | { type: "set-variant-stops"; variantId: string; stops: Variant["stops"] }
  | { type: "delete-variant"; variantId: string }
  | { type: "toggle-variant-compare"; variantId: string }
  | { type: "set-preference"; variantId?: string; reason?: string };

const toggleLimited = (items: string[], value: string, max: number) => {
  if (items.includes(value)) return items.filter((item) => item !== value);
  if (items.length >= max) return items;
  return [...items, value];
};

export function workspaceReducer(state: WorkspaceState, action: Action): WorkspaceState {
  switch (action.type) {
    case "toggle-shortlist":
      return {
        ...state,
        shortlist: state.shortlist.includes(action.countryId)
          ? state.shortlist.filter((id) => id !== action.countryId)
          : [...state.shortlist, action.countryId],
      };
    case "set-month":
      return { ...state, activeMonth: action.month };
    case "set-country-note":
      return {
        ...state,
        countryNotes: { ...state.countryNotes, [action.countryId]: action.note },
      };
    case "toggle-country-compare":
      return {
        ...state,
        countryCompare: toggleLimited(state.countryCompare, action.countryId, 4),
      };
    case "toggle-analysis":
      return { ...state, analysisEnabled: !state.analysisEnabled };
    case "set-weight":
      return { ...state, weights: { ...state.weights, [action.key]: action.value } };
    case "reset-weights":
      return { ...state, weights: DEFAULT_WEIGHTS, analysisEnabled: false };
    case "set-hub-concept":
      return {
        ...state,
        hubConcepts: { ...state.hubConcepts, [action.countryId]: action.concept },
      };
    case "add-variant":
      return { ...state, variants: [...state.variants, action.variant] };
    case "patch-variant":
      return {
        ...state,
        variants: state.variants.map((variant) =>
          variant.id === action.variantId ? { ...variant, ...action.patch } : variant,
        ),
      };
    case "set-variant-stops":
      return {
        ...state,
        variants: state.variants.map((variant) =>
          variant.id === action.variantId ? { ...variant, stops: action.stops } : variant,
        ),
      };
    case "delete-variant":
      return {
        ...state,
        variants: state.variants.filter((variant) => variant.id !== action.variantId),
        variantCompare: state.variantCompare.filter((id) => id !== action.variantId),
        preferredVariantId:
          state.preferredVariantId === action.variantId ? undefined : state.preferredVariantId,
      };
    case "toggle-variant-compare":
      return {
        ...state,
        variantCompare: toggleLimited(state.variantCompare, action.variantId, 4),
      };
    case "set-preference":
      return {
        ...state,
        preferredVariantId: action.variantId,
        preferenceReason: action.reason ?? state.preferenceReason,
      };
  }
}

function readInitialState(): WorkspaceState {
  if (typeof window === "undefined") return initialWorkspace;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return initialWorkspace;
    const parsed = JSON.parse(stored) as WorkspaceState;
    return parsed.version === 1 ? { ...initialWorkspace, ...parsed } : initialWorkspace;
  } catch {
    return initialWorkspace;
  }
}

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `variant-${Date.now()}-${Math.random().toString(16).slice(2)}`;

interface WorkspaceValue {
  state: WorkspaceState;
  dispatch: Dispatch<Action>;
  createVariantFromCountry: (countryId: string) => string | undefined;
  cloneVariant: (variantId: string) => string | undefined;
}

const WorkspaceContext = createContext<WorkspaceValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(workspaceReducer, undefined, readInitialState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const createVariantFromCountry = useCallback(
    (countryId: string) => {
      const country = countryById.get(countryId);
      const concept = state.hubConcepts[countryId];
      if (!country || !concept || concept.hubIds.length < 2) return undefined;
      const id = createId();
      const nights = distributeTwenty(concept.hubIds);
      const firstHub = hubById.get(concept.hubIds[0]);
      const lastHub = hubById.get(concept.hubIds.at(-1) ?? "");
      dispatch({
        type: "add-variant",
        variant: {
          id,
          name: `${country.shortName} · variant ${state.variants.length + 1}`,
          note: concept.note,
          month: state.activeMonth,
          stops: concept.hubIds.map((hubId, index) => ({ hubId, nights: nights[index] })),
          arrivalPort: firstHub?.name ?? "Nog kiezen",
          departurePort: lastHub?.name ?? "Nog kiezen",
          manualException: "",
          snapshotId: SNAPSHOT_ID,
        },
      });
      return id;
    },
    [state.activeMonth, state.hubConcepts, state.variants.length],
  );

  const cloneVariant = useCallback(
    (variantId: string) => {
      const source = state.variants.find((variant) => variant.id === variantId);
      if (!source) return undefined;
      const id = createId();
      dispatch({
        type: "add-variant",
        variant: {
          ...source,
          id,
          name: `${source.name} · kopie`,
          stops: source.stops.map((stop) => ({ ...stop })),
          clonedFrom: source.id,
        },
      });
      return id;
    },
    [state.variants],
  );

  const value = useMemo(
    () => ({ state, dispatch, createVariantFromCountry, cloneVariant }),
    [state, createVariantFromCountry, cloneVariant],
  );
  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return value;
}
