import { hubById } from "../data/research";
import { AtlasMap } from "./AtlasMap";

export function RouteMap({
  hubIds,
  activeHubId,
  onActivate,
  drawRoute = true,
  compact = false,
}: {
  hubIds: string[];
  activeHubId?: string;
  onActivate?: (hubId: string) => void;
  drawRoute?: boolean;
  compact?: boolean;
}) {
  const hubs = hubIds.map((id) => hubById.get(id)).filter((hub) => Boolean(hub));
  if (hubs.length === 0) return <div className="map-empty">Kies hubs om ze op de atlas te zien.</div>;

  const markers = hubs.map((hub, index) => ({
    id: hub!.id,
    label: hub!.name,
    coordinates: hub!.coordinates,
    countryId: hub!.countryId,
    sequence: drawRoute ? index + 1 : undefined,
    selected: drawRoute,
  }));
  const countryIds = [...new Set(hubs.map((hub) => hub!.countryId))];

  return (
    <div className="route-map">
      <AtlasMap
        markers={markers}
        routeIds={drawRoute ? hubIds : []}
        activeMarkerId={activeHubId}
        highlightedCountryIds={countryIds}
        onActivate={onActivate}
        compact={compact}
        ariaLabel={`${drawRoute ? "Interactieve routekaart" : "Interactieve hubkaart"}: ${hubs.map((hub) => hub!.name).join(", ")}`}
      />
      {!compact ? (
        <div className="map-caption">
          <ol className="map-text-route">
            {hubs.map((hub) => <li key={hub!.id}>{hub!.name}</li>)}
          </ol>
          <p className="map-disclaimer">Lijnen tonen de gekozen volgorde, niet de exacte weg of reistijd.</p>
        </div>
      ) : null}
    </div>
  );
}
