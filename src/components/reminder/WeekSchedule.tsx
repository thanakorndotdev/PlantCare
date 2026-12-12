import useGarden from "../../hooks/useGarden";
import type { Plant } from "../../types/plant";
import { addDays, daysBetween, thaiDate, today, weekdayText } from "../../utils/dateUtils";
import { getWaterInfo } from "../../utils/waterInfo";
import ui from "../../styles/ui.module.css";
import styles from "./WeekSchedule.module.css";

interface DayPlan {
  date: string;
  plants: Plant[];
}

// ตารางรดน้ำ 7 วันข้างหน้า (คิดแบบง่าย ๆ ว่าผู้ใช้รดตรงรอบทุกครั้ง)
export default function WeekSchedule() {
  const { plants, waterings } = useGarden();
  const now = today();

  const days: DayPlan[] = [];
  for (let i = 0; i < 7; i++) {
    const date = addDays(now, i);
    const duePlants: Plant[] = [];

    for (const plant of plants) {
      const { nextWater } = getWaterInfo(plant, waterings);
      // ต้นที่เลยกำหนดมาแล้ว นับว่าต้องรดวันนี้
      const firstDay = nextWater < now ? now : nextWater;
      const diff = daysBetween(firstDay, date);
      if (diff >= 0 && diff % plant.waterEvery === 0) {
        duePlants.push(plant);
      }
    }

    days.push({ date, plants: duePlants });
  }

  return (
    <section className={ui.card}>
      <h2 className={styles.title}>🗓 ตารางรดน้ำ 7 วันข้างหน้า</h2>
      <div className={styles.days}>
        {days.map((day) => (
          <div key={day.date} className={day.date === now ? `${styles.day} ${styles.today}` : styles.day}>
            <div className={styles.dayName}>{day.date === now ? "วันนี้" : weekdayText(day.date)}</div>
            <div className={styles.dayDate}>{thaiDate(day.date)}</div>

            {day.plants.length === 0 && <span className={styles.none}>ว่าง</span>}
            {day.plants.map((plant) => (
              <span key={plant.id} className={styles.plant} title={plant.name}>
                💧 {plant.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
