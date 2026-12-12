import type { Growth, GrowthInput, Plant, PlantInput, Watering, WateringInput } from "../types/plant";
import { request } from "./client";

// ---------- plants ----------
export const getPlants = (signal?: AbortSignal) =>
  request<Plant[]>("/plants", { signal });

export const getPlant = (id: string, signal?: AbortSignal) =>
  request<Plant>(`/plants/${id}`, { signal });

export const createPlant = (plant: PlantInput) =>
  request<Plant>("/plants", { method: "POST", body: JSON.stringify(plant) });

export const updatePlant = (id: string, plant: PlantInput) =>
  request<Plant>(`/plants/${id}`, { method: "PUT", body: JSON.stringify(plant) });

// _dependent = ลบประวัติรดน้ำกับรูปการเติบโตของต้นนี้ไปด้วยเลย
export const deletePlant = (id: string) =>
  request<Plant>(`/plants/${id}?_dependent=waterings&_dependent=growths`, { method: "DELETE" });

// ---------- waterings ----------
export const getWaterings = (signal?: AbortSignal) =>
  request<Watering[]>("/waterings", { signal });

export const createWatering = (water: WateringInput) =>
  request<Watering>("/waterings", { method: "POST", body: JSON.stringify(water) });

export const deleteWatering = (id: string) =>
  request<Watering>(`/waterings/${id}`, { method: "DELETE" });

// ---------- growths ----------
export const getGrowths = (plantId: string, signal?: AbortSignal) =>
  request<Growth[]>(`/growths?plantId=${plantId}`, { signal });

export const createGrowth = (growth: GrowthInput) =>
  request<Growth>("/growths", { method: "POST", body: JSON.stringify(growth) });

export const deleteGrowth = (id: string) =>
  request<Growth>(`/growths/${id}`, { method: "DELETE" });
