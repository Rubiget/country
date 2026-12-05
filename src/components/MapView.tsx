import React, { memo, useCallback, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import type { Coordinates, MapPosition } from "../game/types";
import { GEO_URL } from "../game/data";
import { TopBar } from "./UI/TopBar";
import "../styles/map.css";
import "../styles/ui.css";

// ==== ГЕНЕРАЦИЯ ЦВЕТОВ ====
const colorCache = new Map<string, string>();
const getCountryColor = (name: string) => {
  if (colorCache.has(name)) return colorCache.get(name)!;
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const h = Math.abs(hash) % 360;
  const s = 40 + (Math.abs(hash) % 20);
  const l = 50 + (Math.abs(hash) % 10);
  const color = `hsl(${h}, ${s}%, ${l}%)`;
  colorCache.set(name, color);
  return color;
};

interface CountryPathProps {
  geo: any;
  isSelected: boolean;
  onSelect: (name: string) => void;
}

const CountryPath = memo(({ geo, isSelected, onSelect }: CountryPathProps) => {
  const name = geo.properties?.name || "Unknown";
  return (
    <Geography
      geography={geo}
      onClick={() => onSelect(name)}
      fill={isSelected ? "#00ffcc" : getCountryColor(name)}
      stroke={isSelected ? "#ffffff" : "rgba(0,0,0,0.4)"}
      strokeWidth={isSelected ? 1.5 : 0.5}
      style={{
        outline: "none",
        cursor: "pointer",
        transition: "fill 0.2s ease, stroke 0.2s ease",
      }}
    />
  );
}, (prev, next) => prev.geo === next.geo && prev.isSelected === next.isSelected);

export const MapView: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [position, setPosition] = useState<MapPosition>({ coordinates: [0, 0], zoom: 1 });

  const handleSelect = useCallback((name: string) => {
    setSelectedCountry((prev) => (prev === name ? null : name));
  }, []);

  const handleMoveEnd = useCallback(({ coordinates, zoom }: any) => {
    if (!coordinates || typeof zoom !== "number") return;
    setPosition({ coordinates, zoom });
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", background: "#06080a" }}>
      <TopBar />

      <div style={{ width: "100%", height: "100%", paddingTop: "20px" }}>
        <ComposableMap
          projection="geoEqualEarth"
          projectionConfig={{ scale: 210 }}
          style={{ width: "100%", height: "100%", outline: "none" }}
        >
          <ZoomableGroup
            zoom={position.zoom}
            center={position.coordinates}
            onMoveEnd={handleMoveEnd}
            minZoom={1}
            maxZoom={450}
          >
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies
                  .filter((geo) => geo.properties?.name && geo.properties.name !== "Antarctica")
                  .map((geo) => (
                    <CountryPath
                      key={geo.rsmKey}
                      geo={geo}
                      isSelected={selectedCountry === geo.properties?.name}
                      onSelect={handleSelect}
                    />
                  ))
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>
    </div>
  );
};