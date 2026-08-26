import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { geoGraticule10, geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry, Polygon } from "geojson";
import type { GeometryCollection as TopologyGeometryCollection, Topology } from "topojson-specification";
import worldTopology from "world-atlas/countries-110m.json";

const WIDTH = 860;
const HEIGHT = 560;

const countryNumericIds: Record<string, string> = {
  vietnam: "704",
  maleisie: "458",
  thailand: "764",
  singapore: "702",
  indonesie: "360",
  taiwan: "158",
  japan: "392",
  "sri-lanka": "144",
};

const topology = worldTopology as unknown as Topology<{
  countries: TopologyGeometryCollection;
}>;

const world = feature(
  topology,
  topology.objects.countries,
) as unknown as FeatureCollection<Geometry, { name?: string }>;

export interface AtlasMarker {
  id: string;
  label: string;
  coordinates: [number, number];
  countryId?: string;
  sequence?: number;
  selected?: boolean;
}

interface AtlasMapProps {
  markers: AtlasMarker[];
  routeIds?: string[];
  activeMarkerId?: string;
  highlightedCountryIds?: string[];
  onActivate?: (markerId: string) => void;
  scope?: "auto" | "asia";
  compact?: boolean;
  ariaLabel: string;
}

function boundsFeature(markers: AtlasMarker[], scope: AtlasMapProps["scope"]): Feature<Polygon> {
  if (scope === "asia" || markers.length === 0) {
    return {
      type: "Feature",
      properties: {},
      geometry: {
        type: "Polygon",
        coordinates: [[[88, -14], [88, 42], [148, 42], [148, -14], [88, -14]]],
      },
    };
  }

  const longitudes = markers.map((marker) => marker.coordinates[0]);
  const latitudes = markers.map((marker) => marker.coordinates[1]);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const lngSpan = Math.max(maxLng - minLng, 2.2);
  const latSpan = Math.max(maxLat - minLat, 2.2);
  const lngPad = Math.max(lngSpan * 0.45, 1.2);
  const latPad = Math.max(latSpan * 0.45, 1.2);

  return {
    type: "Feature",
    properties: {},
    geometry: {
      type: "Polygon",
      coordinates: [[
        [minLng - lngPad, minLat - latPad],
        [minLng - lngPad, maxLat + latPad],
        [maxLng + lngPad, maxLat + latPad],
        [maxLng + lngPad, minLat - latPad],
        [minLng - lngPad, minLat - latPad],
      ]],
    },
  };
}

export function AtlasMap({
  markers,
  routeIds = [],
  activeMarkerId,
  highlightedCountryIds = [],
  onActivate,
  scope = "auto",
  compact = false,
  ariaLabel,
}: AtlasMapProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ pointerId: number; x: number; y: number; panX: number; panY: number } | undefined>(undefined);
  const highlightedIds = new Set(highlightedCountryIds.map((id) => countryNumericIds[id]));

  const projection = useMemo(
    () => geoMercator().fitExtent([[38, 34], [WIDTH - 38, HEIGHT - 34]], boundsFeature(markers, scope)),
    [markers, scope],
  );
  const path = useMemo(() => geoPath(projection), [projection]);
  const projectedMarkers = markers.map((marker) => ({ marker, point: projection(marker.coordinates) }));
  const routePoints = routeIds
    .map((id) => projectedMarkers.find(({ marker }) => marker.id === id)?.point)
    .filter((point): point is [number, number] => Boolean(point));

  const changeZoom = (amount: number) => setZoom((current) => Math.min(3, Math.max(1, current + amount)));
  const reset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };
  const startDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (compact || zoom === 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
  };
  const moveDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return;
    setPan({
      x: drag.current.panX + event.clientX - drag.current.x,
      y: drag.current.panY + event.clientY - drag.current.y,
    });
  };
  const endDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (drag.current?.pointerId === event.pointerId) drag.current = undefined;
  };

  return (
    <div className={`atlas-map ${compact ? "is-compact" : ""}`}>
      {!compact ? (
        <div className="atlas-toolbar" aria-label="Kaartbediening">
          <div>
            <span className="atlas-live-dot" aria-hidden="true" />
            <span>Interactieve atlas</span>
          </div>
          <div className="atlas-controls">
            <button type="button" onClick={() => changeZoom(-0.35)} disabled={zoom <= 1} aria-label="Kaart verkleinen">−</button>
            <output aria-label="Zoomniveau">{Math.round(zoom * 100)}%</output>
            <button type="button" onClick={() => changeZoom(0.35)} disabled={zoom >= 3} aria-label="Kaart vergroten">+</button>
            <button type="button" onClick={reset} disabled={zoom === 1 && pan.x === 0 && pan.y === 0}>Centreer</button>
          </div>
        </div>
      ) : null}
      <div className="atlas-canvas">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={ariaLabel}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onWheel={(event) => {
            if (compact) return;
            event.preventDefault();
            changeZoom(event.deltaY < 0 ? 0.2 : -0.2);
          }}
        >
          <rect className="atlas-sea" width={WIDTH} height={HEIGHT} />
          <g transform={`translate(${pan.x} ${pan.y}) translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${zoom}) translate(${-WIDTH / 2} ${-HEIGHT / 2})`}>
            <path className="atlas-graticule" d={path(geoGraticule10()) ?? undefined} />
            <g className="atlas-land">
              {world.features.map((country, index) => (
                <path
                  key={country.id == null ? `land-${index}` : String(country.id)}
                  className={highlightedIds.has(String(country.id)) ? "is-highlighted" : undefined}
                  d={path(country) ?? undefined}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
            {routePoints.length > 1 ? (
              <>
                <polyline
                  className="atlas-route-shadow"
                  points={routePoints.map(([x, y]) => `${x},${y}`).join(" ")}
                  vectorEffect="non-scaling-stroke"
                />
                <polyline
                  className="atlas-route"
                  points={routePoints.map(([x, y]) => `${x},${y}`).join(" ")}
                  vectorEffect="non-scaling-stroke"
                />
              </>
            ) : null}
            {projectedMarkers.map(({ marker, point }) => point ? (
              <g
                key={marker.id}
                className={`atlas-marker ${marker.id === activeMarkerId ? "is-active" : ""} ${marker.selected ? "is-selected" : ""}`}
                transform={`translate(${point[0]} ${point[1]})`}
              >
                {onActivate ? (
                  <circle
                    className="marker-hit"
                    r="24"
                    role="button"
                    tabIndex={0}
                    aria-label={`Bekijk ${marker.label} op de kaart`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onActivate(marker.id);
                    }}
                    onPointerDown={(event) => event.stopPropagation()}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onActivate(marker.id);
                      }
                    }}
                  />
                ) : null}
                <circle className="marker-pulse" r={marker.id === activeMarkerId ? 19 : 15} vectorEffect="non-scaling-stroke" />
                <circle className="marker-core" r={marker.id === activeMarkerId ? 10 : 8} vectorEffect="non-scaling-stroke" />
                {marker.sequence ? <text className="marker-sequence" textAnchor="middle" y="3.5">{marker.sequence}</text> : null}
                <text className="marker-label" x="14" y="-12">{marker.label}</text>
              </g>
            ) : null)}
          </g>
        </svg>
        {!compact ? <p className="atlas-hint">Sleep na inzoomen · scroll of gebruik +/− · kies een marker voor detail</p> : null}
      </div>
    </div>
  );
}

export function CountrySilhouette({
  countryId,
  label,
  hubs,
}: {
  countryId: string;
  label: string;
  hubs: { id: string; coordinates: [number, number] }[];
}) {
  const country = world.features.find((item) => String(item.id) === countryNumericIds[countryId]);
  const projection = useMemo(() => {
    const next = geoMercator();
    if (country) next.fitExtent([[34, 26], [426, 244]], country);
    return next;
  }, [country]);
  const path = geoPath(projection);

  return (
    <svg className="country-silhouette" viewBox="0 0 460 270" role="img" aria-label={`Kaartvorm van ${label} met drie onderzochte hubs`}>
      <defs>
        <pattern id={`dots-${countryId}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" />
        </pattern>
      </defs>
      <rect width="460" height="270" className="country-silhouette-sea" />
      {country ? <path d={path(country) ?? undefined} className="country-silhouette-land" /> : null}
      {country ? <path d={path(country) ?? undefined} fill={`url(#dots-${countryId})`} className="country-silhouette-pattern" /> : null}
      {hubs.map((hub, index) => {
        const point = projection(hub.coordinates);
        return point ? (
          <g key={hub.id} transform={`translate(${point[0]} ${point[1]})`}>
            <circle className="country-hub-dot" r="7" />
            <text textAnchor="middle" y="3">{index + 1}</text>
          </g>
        ) : null;
      })}
    </svg>
  );
}

export function countryCentroid(hubs: { coordinates: [number, number] }[]): [number, number] {
  return [
    hubs.reduce((sum, hub) => sum + hub.coordinates[0], 0) / hubs.length,
    hubs.reduce((sum, hub) => sum + hub.coordinates[1], 0) / hubs.length,
  ];
}
