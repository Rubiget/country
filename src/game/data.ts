// src/game/data.ts
import Papa from "papaparse";
import { type City } from "./types";

export const GEO_URL = "/countries-110m.json";
export const ADMIN1_URL = "/admin1.geojson"; // <--- ДОБАВИЛИ ЭТО

// Функцию loadCities и URBAN_AREAS_URL можно оставить, 
// если планируешь вернуть города позже, или удалить, если они больше не нужны.
export const loadCities = (): Promise<City[]> => {
  return new Promise((resolve) => {
    Papa.parse("/world_cities.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        const validCities = results.data
          .filter((row: any) => row.latitude && row.longitude && row.population > 1000000)
          .map((row: any) => ({
            name: row.name,
            lat: row.latitude,
            lng: row.longitude,
            population: row.population,
          }));
        resolve(validCities);
      },
    });
  });
};