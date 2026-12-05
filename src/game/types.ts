// src/game/types.ts
export type Coordinates = [number, number];

export interface MapPosition {
  coordinates: Coordinates;
  zoom: number;
}