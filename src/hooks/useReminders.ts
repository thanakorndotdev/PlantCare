import type { Reminder } from "../types/plant";
import { today } from "../utils/dateUtils";
import { getWaterInfo } from "../utils/waterInfo";
import useGarden from "./useGarden";

// แบ่งต้นไม้ที่ต้องดูแลเป็นกลุ่ม: เลยกำหนด / วันนี้ / ใกล้ถึง / เลื่อนไว้
export default function useReminders() {
  const { plants, waterings, setting } = useGarden();
  const now = today();

  const late: Reminder[] = [];
  const dueToday: Reminder[] = [];
  const soon: Reminder[] = [];
  const snoozed: Reminder[] = [];

  for (const plant of plants) {
    const info = getWaterInfo(plant, waterings);
    if (info.daysLeft > setting.remindBefore) continue; // ยังอีกนาน ไม่ต้องเตือน

    const snoozeUntil = setting.snooze[plant.id];
    if (snoozeUntil && snoozeUntil > now) {
      snoozed.push({ plant, info });
    } else if (info.daysLeft < 0) {
      late.push({ plant, info });
    } else if (info.daysLeft === 0) {
      dueToday.push({ plant, info });
    } else {
      soon.push({ plant, info });
    }
  }

  // ต้นที่เลยกำหนดนานสุดขึ้นก่อน
  late.sort((a, b) => a.info.daysLeft - b.info.daysLeft);
  soon.sort((a, b) => a.info.daysLeft - b.info.daysLeft);

  return { late, dueToday, soon, snoozed, count: late.length + dueToday.length };
}
