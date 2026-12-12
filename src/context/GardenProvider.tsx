import { useEffect, useReducer, useState } from "react";
import { getPlants, getWaterings } from "../api/plantApi";
import { GardenContext } from "./gardenContext";
import { emptyGarden, gardenReducer, loadSetting, saveSetting } from "./gardenReducer";

interface GardenProviderProps {
  children: React.ReactNode;
}

export default function GardenProvider({ children }: GardenProviderProps) {
  // ค่าตั้งค่าอ่านจาก localStorage ครั้งเดียวตอนเปิดแอป (loadSetting)
  const [garden, dispatch] = useReducer(gardenReducer, emptyGarden, loadSetting);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // โหลดต้นไม้กับประวัติรดน้ำทั้งหมดตอนเปิดแอป เพราะทุกหน้าต้องใช้คำนวณแจ้งเตือน
  useEffect(() => {
    const controller = new AbortController();

    async function loadGarden() {
      try {
        // ยิง 2 request พร้อมกัน ไม่ต้องรอทีละอัน
        const [plants, waterings] = await Promise.all([
          getPlants(controller.signal),
          getWaterings(controller.signal),
        ]);
        dispatch({ type: "loaded", plants, waterings });
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError((err as Error).message);
        }
      } finally {
        // ถ้าโดน abort (StrictMode mount 2 รอบ) รอบใหม่ยังโหลดอยู่ เลยยังไม่ปิด loading
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadGarden();
    return () => controller.abort();
  }, []);

  // ตั้งค่าเปลี่ยนเมื่อไหร่ก็เซฟเก็บไว้ ปิดเว็บแล้วเปิดใหม่ค่ายังอยู่
  useEffect(() => {
    saveSetting(garden.setting);
  }, [garden.setting]);

  return (
    <GardenContext.Provider value={{ ...garden, loading, error, dispatch }}>
      {children}
    </GardenContext.Provider>
  );
}
