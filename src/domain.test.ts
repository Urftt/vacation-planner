import { describe, expect, it } from "vitest";
import { countries, getTransfer, hubById } from "./data/research";
import { distributeTwenty, routeLabel, totalNights, variantStatus } from "./domain";
import type { Variant } from "./types";

const variant = (stops: Variant["stops"]): Variant => ({
  id: "test",
  name: "Testvariant",
  note: "",
  month: "april",
  stops,
  arrivalPort: "Hanoi",
  departurePort: "Hoi An",
  manualException: "",
  snapshotId: "research-2026-08-24-v1",
});

describe("research snapshot parity", () => {
  it("contains all eight blueprint countries", () => {
    expect(countries.map((country) => country.id)).toEqual([
      "vietnam",
      "maleisie",
      "thailand",
      "singapore",
      "indonesie",
      "taiwan",
      "japan",
      "sri-lanka",
    ]);
  });

  it("gives every country the same comparison contract and three hubs", () => {
    for (const country of countries) {
      expect(country.flight).toBeTruthy();
      expect(country.climate.maart).toBeTruthy();
      expect(country.climate.april).toBeTruthy();
      expect(country.climate.mei).toBeTruthy();
      expect(country.floris).toBeTruthy();
      expect(country.care).toBeTruthy();
      expect(country.cost).toBeTruthy();
      expect(country.hubs).toHaveLength(3);
      expect(country.evidenceIds.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("keeps each hub owned by exactly its declared country", () => {
    for (const country of countries) {
      for (const hub of country.hubs) {
        expect(hub.countryId).toBe(country.id);
        expect(hubById.get(hub.id)).toEqual(hub);
      }
    }
  });
});

describe("variant domain rules", () => {
  it("distributes exactly twenty nights without losing a stop", () => {
    const result = distributeTwenty(["hanoi", "ninh-binh", "hoi-an"]);
    expect(result).toHaveLength(3);
    expect(result.reduce((sum, nights) => sum + nights, 0)).toBe(20);
    expect(result.every((nights) => nights > 0)).toBe(true);
  });

  it("keeps an incomplete allocation in concept state", () => {
    expect(variantStatus(variant([
      { hubId: "hanoi", nights: 5 },
      { hubId: "ninh-binh", nights: 5 },
    ]))).toBe("concept");
  });

  it("accepts twenty nights when every transfer has an estimate or visible warning", () => {
    const item = variant([
      { hubId: "hanoi", nights: 6 },
      { hubId: "ninh-binh", nights: 6 },
      { hubId: "hoi-an", nights: 8 },
    ]);
    expect(totalNights(item)).toBe(20);
    expect(getTransfer("ninh-binh", "hoi-an").warning).toContain("Zwak uitgewerkte");
    expect(variantStatus(item)).toBe("vergelijkbaar");
  });

  it("renders a truthful cross-country route without changing hub ownership", () => {
    const item = variant([
      { hubId: "civic-district", nights: 5 },
      { hubId: "penang", nights: 8 },
      { hubId: "langkawi", nights: 7 },
    ]);
    expect(routeLabel(item)).toBe("Civic District → Penang → Langkawi");
    expect(hubById.get("civic-district")?.countryId).toBe("singapore");
    expect(hubById.get("penang")?.countryId).toBe("maleisie");
  });
});
