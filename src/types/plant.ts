export type PlantType = "ไม้ดอก" | "ไม้ใบ" | "ไม้อวบน้ำ" | "ผักสวนครัว" | "สมุนไพร";
export type PlantLocation = "ในบ้าน" | "ระเบียง" | "สวน";

export interface Plant {
  id: string;
  name: string;
  type: PlantType;
  location: PlantLocation;
  plantedDate: string; // "YYYY-MM-DD"
  waterEvery: number; // รดน้ำทุก ๆ กี่วัน
  imageUrl: string;
  note: string;
}

// ข้อมูลที่ส่งไปให้ server ยังไม่มี id (json-server สร้าง id ให้เอง)
export type PlantInput = Omit<Plant, "id">;

export interface Watering {
  id: string;
  plantId: string;
  date: string;
  note: string;
}

export type WateringInput = Omit<Watering, "id">;

export interface Growth {
  id: string;
  plantId: string;
  date: string;
  height: number; // หน่วย ซม.
  imageUrl: string;
  note: string;
}

export type GrowthInput = Omit<Growth, "id">;

// ช่องที่กรอกในฟอร์มบันทึกการเติบโต (plantId เอามาจาก URL ทีหลัง)
export type GrowthFields = Omit<GrowthInput, "plantId">;

// ค่าที่คำนวณจากประวัติการรดน้ำ ไม่ได้เก็บใน db.json
export interface WaterInfo {
  lastWater: string;
  nextWater: string;
  daysLeft: number; // ติดลบ = เลยกำหนดมาแล้ว
}

export interface Reminder {
  plant: Plant;
  info: WaterInfo;
}
