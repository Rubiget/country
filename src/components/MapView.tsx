import React, { useState, useMemo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import { type Coordinates, type MapPosition } from "../game/types";
import { GEO_URL, ADMIN1_URL } from "../game/data";
import "../styles/map.css";

// Компонент-обертка для безопасного рендера регионов
const SafeRegions: React.FC<{
  url: string;
  visibleBounds: any;
  selectedRegion: string | null;
  // ИСПРАВЛЕНИЕ: используем тип из useState, чтобы можно было передавать (prev) => ...
  setSelectedRegion: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedCountry: React.Dispatch<React.SetStateAction<string | null>>;
}> = ({ url, visibleBounds, selectedRegion, setSelectedRegion, setSelectedCountry }) => {
  const isRegionVisible = (geo: any) => {
    try {
      const geom = geo.geometry;
      let coords: number[][] = [];
      if (geom.type === "Polygon") {
        coords = geom.coordinates[0];
      } else if (geom.type === "MultiPolygon") {
        coords = geom.coordinates[0][0];
      }
      if (!coords || coords.length === 0) return false;

      const lngs = coords.map((c: number[]) => c[0]);
      const lats = coords.map((c: number[]) => c[1]);
      const regMinLng = Math.min(...lngs);
      const regMaxLng = Math.max(...lngs);
      const regMinLat = Math.min(...lats);
      const regMaxLat = Math.max(...lats);

      return (
        regMaxLng >= visibleBounds.minLng &&
        regMinLng <= visibleBounds.maxLng &&
        regMaxLat >= visibleBounds.minLat &&
        regMinLat <= visibleBounds.maxLat
      );
    } catch {
      return false;
    }
  };

  return (
    <Geographies geography={url} onError={(err) => console.error("Ошибка регионов:", err)}>
      {({ geographies }) => {
        if (!geographies || geographies.length === 0) return null;
        
        return geographies
          .filter((geo) => isRegionVisible(geo))
          .map((geo) => {
            const regionName = geo.properties?.name || "Unknown";
            const countryName = geo.properties?.admin || "Unknown";
            const regionId = `${countryName}-${regionName}`;
            const isSelected = selectedRegion === regionId;

            return (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                onClick={(e) => {
                  e.stopPropagation();
                  // Теперь TypeScript не будет ругаться
                  setSelectedRegion((prev) => (prev === regionId ? null : regionId));
                  setSelectedCountry(countryName);
                }}
                fill={isSelected ? "rgba(80, 250, 123, 0.25)" : "rgba(0,0,0,0)"}
                stroke={isSelected ? "#50fa7b" : "#8fd4a8"}
                strokeWidth={isSelected ? 2 : 1}
                vectorEffect="non-scaling-stroke"
                style={{ outline: "none", cursor: "pointer" }}
              />
            );
          });
      }}
    </Geographies>
  );
};

export const MapView: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [position, setPosition] = useState<MapPosition>({
    coordinates: [0, 0],
    zoom: 1,
  });

  const handleZoomIn = () => {
    if (position.zoom >= 10) return;
    setPosition((pos) => ({ ...pos, zoom: pos.zoom * 1.2 }));
  };

  const handleZoomOut = () => {
    if (position.zoom <= 1) return;
    setPosition((pos) => ({ ...pos, zoom: pos.zoom / 1.2 }));
  };

  const showRegions = position.zoom > 2.5;

  const visibleBounds = useMemo(() => {
    const baseRadius = 120;
    const radius = baseRadius / position.zoom;
    const [lng, lat] = position.coordinates;
    return {
      minLng: lng - radius,
      maxLng: lng + radius,
      minLat: lat - radius,
      maxLat: lat + radius,
    };
  }, [position.coordinates, position.zoom]);

  return (
    <div className="map-container">
      <div className="zoom-controls">
        <button className="zoom-btn" onClick={handleZoomIn}>+</button>
        <button className="zoom-btn" onClick={handleZoomOut}>-</button>
      </div>

      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 200 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ZoomableGroup
          zoom={position.zoom}
          center={position.coordinates}
          onMoveEnd={({ coordinates, zoom }) => {
            if (coordinates && typeof zoom === "number") {
              setPosition({ coordinates: coordinates as Coordinates, zoom });
            }
          }}
        >
          {/* Страны (Всегда видимы) */}
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const countryName = geo.properties?.name || "Unknown";
                const isSelected = selectedCountry === countryName;
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => {
                      setSelectedCountry((prev) => (prev === countryName ? null : countryName));
                      setSelectedRegion(null);
                    }}
                    fill={isSelected ? "#50fa7b" : "#1e3a2f"}
                    stroke="#2e5a4a"
                    strokeWidth={0.5 / position.zoom}
                    style={{ outline: "none", cursor: "pointer", transition: "fill 0.2s ease" }}
                  />
                );
              })
            }
          </Geographies>

          {/* Регионы (Изолированы, чтобы не сломать карту) */}
          {showRegions && (
            <SafeRegions
              url={ADMIN1_URL}
              visibleBounds={visibleBounds}
              selectedRegion={selectedRegion}
              setSelectedRegion={setSelectedRegion}
              setSelectedCountry={setSelectedCountry}
            />
          )}
        </ZoomableGroup>
      </ComposableMap>

      {(selectedCountry || selectedRegion) && (
        <div className="info-panel selected">
          {selectedCountry && !selectedRegion && (
            <div>
              Выбрана страна: <strong style={{ color: "#50fa7b" }}>{selectedCountry}</strong>
            </div>
          )}
          {selectedRegion && (
            <>
              <h3>{selectedRegion.split("-").slice(1).join("-")}</h3>
              <p>Страна: {selectedCountry}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
};