// src/game/types.ts
export interface City {
  name: string;
  lat: number;
  lng: number;
  population: number;
}

export type Coordinates = [number, number];

export interface MapPosition {
  coordinates: Coordinates;
  zoom: number;
}