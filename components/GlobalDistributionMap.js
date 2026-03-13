"use client";

import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip } from "react-leaflet";

const hubs = [
  { name: "London", position: [51.5072, -0.1276] },
  { name: "Dubai", position: [25.2048, 55.2708] },
  { name: "Mumbai", position: [19.076, 72.8777] },
  { name: "Singapore", position: [1.3521, 103.8198] },
  { name: "New York", position: [40.7128, -74.006] },
];

const routes = [
  [
    [51.5072, -0.1276],
    [25.2048, 55.2708],
  ],
  [
    [25.2048, 55.2708],
    [19.076, 72.8777],
  ],
  [
    [19.076, 72.8777],
    [1.3521, 103.8198],
  ],
  [
    [51.5072, -0.1276],
    [40.7128, -74.006],
  ],
];

export default function GlobalDistributionMap() {
  return (
    <MapContainer
      center={[20, 20]}
      zoom={2}
      minZoom={2}
      maxZoom={5}
      zoomControl={false}
      scrollWheelZoom={true}
      className="h-full w-full"
      worldCopyJump={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />

      {routes.map((route, index) => (
        <Polyline
          key={`route-${index}`}
          positions={route}
          pathOptions={{
            color: index % 2 === 0 ? "#00c2a8" : "#ffb84d",
            weight: 2.4,
            opacity: 0.85,
          }}
        />
      ))}

      {hubs.map((hub) => (
        <CircleMarker
          key={hub.name}
          center={hub.position}
          radius={8}
          pathOptions={{
            color: "#7cffb2",
            fillColor: "#00c2a8",
            fillOpacity: 0.9,
            weight: 1.5,
          }}
        >
          <Tooltip direction="top" offset={[0, -8]} opacity={0.95}>
            {hub.name}
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
