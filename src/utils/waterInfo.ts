import type { Plant, WaterInfo, Watering } from "../types/plant";
import { addDays, daysBetween, today } from "./dateUtils";

// หาว่าต้นนี้รดน้ำล่าสุดวันไหน แล้วต้องรดครั้งต่อไปวันไหน
export function getWaterInfo(plant: Plant, waterings: Watering[]): WaterInfo {
  // ถ้ายังไม่เคยบันทึกการรดน้ำเลย ให้นับจากวันที่ปลูก
  let lastWater = plant.plantedDate;
  for (const water of waterings) {
    if (water.plantId === plant.id && water.date > lastWater) {
      lastWater = water.date;
    }
  }

  const nextWater = addDays(lastWater, plant.waterEvery);
  return {
    lastWater,
    nextWater,
    daysLeft: daysBetween(today(), nextWater),
  };
}
