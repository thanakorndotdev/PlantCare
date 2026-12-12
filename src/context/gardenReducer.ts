import type { Plant, Watering } from "../types/plant";

// การตั้งค่าแจ้งเตือน เก็บไว้ใน localStorage
export interface Setting {
  remindBefore: number; // เตือนล่วงหน้ากี่วัน
  showBanner: boolean; // โชว์แถบแจ้งเตือนสีเหลืองด้านบนไหม
  snooze: Record<string, string>; // plantId -> เลื่อนการเตือนไว้ถึงวันที่เท่าไหร่
}

// state กลางที่หลายหน้าใช้ร่วมกัน
export interface GardenState {
  plants: Plant[];
  waterings: Watering[];
  setting: Setting;
}

export type GardenAction =
  // ข้อมูลจาก server: dispatch หลังจาก server ตอบกลับว่าสำเร็จแล้วเท่านั้น
  | { type: "loaded"; plants: Plant[]; waterings: Watering[] }
  | { type: "add_plant"; plant: Plant }
  | { type: "update_plant"; plant: Plant }
  | { type: "delete_plant"; id: string }
  | { type: "add_water"; water: Watering }
  | { type: "delete_water"; id: string }
  // ตั้งค่าแจ้งเตือน
  | { type: "set_before"; days: number }
  | { type: "toggle_banner" }
  | { type: "snooze"; plantId: string; until: string }
  | { type: "unsnooze"; plantId: string };

export const emptyGarden: GardenState = {
  plants: [],
  waterings: [],
  setting: { remindBefore: 1, showBanner: true, snooze: {} },
};

const STORAGE_KEY = "plant-care-setting";

// ตอนเปิดแอป เอาค่าตั้งค่าที่เคยเซฟไว้มาทับค่าเริ่มต้น
export function loadSetting(start: GardenState): GardenState {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return start;

  try {
    return { ...start, setting: { ...start.setting, ...JSON.parse(saved) } };
  } catch {
    return start;
  }
}

export function saveSetting(setting: Setting) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(setting));
}

export function gardenReducer(state: GardenState, action: GardenAction): GardenState {
  switch (action.type) {
    case "loaded":
      return { ...state, plants: action.plants, waterings: action.waterings };

    case "add_plant":
      return { ...state, plants: [...state.plants, action.plant] };

    case "update_plant":
      return {
        ...state,
        plants: state.plants.map((plant) => (plant.id === action.plant.id ? action.plant : plant)),
      };

    case "delete_plant":
      // server ลบประวัติรดน้ำของต้นนี้ไปด้วยแล้ว (_dependent) ใน state ก็ต้องลบตาม
      return {
        ...state,
        plants: state.plants.filter((plant) => plant.id !== action.id),
        waterings: state.waterings.filter((water) => water.plantId !== action.id),
      };

    case "add_water":
      return { ...state, waterings: [...state.waterings, action.water] };

    case "delete_water":
      return { ...state, waterings: state.waterings.filter((water) => water.id !== action.id) };

    case "set_before":
      return { ...state, setting: { ...state.setting, remindBefore: action.days } };

    case "toggle_banner":
      return { ...state, setting: { ...state.setting, showBanner: !state.setting.showBanner } };

    case "snooze":
      return {
        ...state,
        setting: {
          ...state.setting,
          snooze: { ...state.setting.snooze, [action.plantId]: action.until },
        },
      };

    case "unsnooze": {
      const snooze = { ...state.setting.snooze };
      delete snooze[action.plantId];
      return { ...state, setting: { ...state.setting, snooze } };
    }

    default:
      return state;
  }
}
