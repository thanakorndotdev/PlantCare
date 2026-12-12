import { createContext, type Dispatch } from "react";
import type { Plant, Watering } from "../types/plant";
import type { GardenAction, Setting } from "./gardenReducer";

export interface GardenValue {
  plants: Plant[];
  waterings: Watering[];
  setting: Setting;
  loading: boolean; // กำลังโหลดข้อมูลครั้งแรกอยู่
  error: string | null; // โหลดไม่สำเร็จ (เช่น ลืมเปิด json-server)
  dispatch: Dispatch<GardenAction>;
}

export const GardenContext = createContext<GardenValue | null>(null);
