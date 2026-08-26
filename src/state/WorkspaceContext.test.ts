import { describe, expect, it } from "vitest";
import { initialWorkspace, workspaceReducer } from "./WorkspaceContext";

describe("workspace reducer", () => {
  it("persists only one reversible preliminary preference", () => {
    const preferred = workspaceReducer(initialWorkspace, {
      type: "set-preference",
      variantId: "variant-a",
      reason: "Rustiger einde",
    });
    expect(preferred.preferredVariantId).toBe("variant-a");
    expect(preferred.preferenceReason).toBe("Rustiger einde");
    const changed = workspaceReducer(preferred, { type: "set-preference", variantId: "variant-b" });
    expect(changed.preferredVariantId).toBe("variant-b");
    const cleared = workspaceReducer(changed, { type: "set-preference", variantId: undefined });
    expect(cleared.preferredVariantId).toBeUndefined();
  });

  it("never allows more than four comparison selections", () => {
    const withFour = ["a", "b", "c", "d"].reduce(
      (state, countryId) => workspaceReducer(state, { type: "toggle-country-compare", countryId }),
      initialWorkspace,
    );
    const attemptedFifth = workspaceReducer(withFour, { type: "toggle-country-compare", countryId: "e" });
    expect(attemptedFifth.countryCompare).toEqual(["a", "b", "c", "d"]);
  });

  it("keeps a saved variant independent from later hub concept changes", () => {
    const withConcept = workspaceReducer(initialWorkspace, {
      type: "set-hub-concept",
      countryId: "vietnam",
      concept: { hubIds: ["hanoi", "ninh-binh"], note: "Eerste keuze" },
    });
    const withVariant = workspaceReducer(withConcept, {
      type: "add-variant",
      variant: {
        id: "saved",
        name: "Vietnam",
        note: "Eerste keuze",
        month: "april",
        stops: [{ hubId: "hanoi", nights: 10 }, { hubId: "ninh-binh", nights: 10 }],
        arrivalPort: "Hanoi",
        departurePort: "Ninh Binh",
        manualException: "",
        snapshotId: "snapshot",
      },
    });
    const changedConcept = workspaceReducer(withVariant, {
      type: "set-hub-concept",
      countryId: "vietnam",
      concept: { hubIds: ["hanoi", "hoi-an"], note: "Nieuwe keuze" },
    });
    expect(changedConcept.variants[0].stops.map((stop) => stop.hubId)).toEqual(["hanoi", "ninh-binh"]);
  });
});
