import { useState } from "react";
import { createWatering } from "../../api/plantApi";
import useGarden from "../../hooks/useGarden";
import { today } from "../../utils/dateUtils";
import ui from "../../styles/ui.module.css";

interface WaterNowButtonProps {
  plantId: string;
}

// ปุ่มกดทีเดียว = บันทึกว่ารดน้ำวันนี้แล้ว (ใช้ในการ์ดต้นไม้, หน้ารายละเอียด, หน้าแจ้งเตือน)
export default function WaterNowButton({ plantId }: WaterNowButtonProps) {
  const { waterings, dispatch } = useGarden();
  const [saving, setSaving] = useState(false);

  // วันนี้บันทึกไปแล้ว ไม่ให้กดซ้ำ (ถ้าจะรดเพิ่มไปบันทึกในหน้าประวัติรดน้ำ)
  const wateredToday = waterings.some((water) => water.plantId === plantId && water.date === today());

  async function handleClick() {
    setSaving(true);
    try {
      const water = await createWatering({ plantId, date: today(), note: "" });
      dispatch({ type: "add_water", water });
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  if (wateredToday) {
    return (
      <button type="button" className={`${ui.btn} ${ui.small}`} disabled>
        ✓ วันนี้รดแล้ว
      </button>
    );
  }

  return (
    <button type="button" className={`${ui.btn} ${ui.water} ${ui.small}`} onClick={handleClick} disabled={saving}>
      {saving ? "กำลังบันทึก..." : "💧 รดน้ำแล้ว"}
    </button>
  );
}
