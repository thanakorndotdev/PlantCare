import ReminderRow from "../components/reminder/ReminderRow";
import WeekSchedule from "../components/reminder/WeekSchedule";
import useGarden from "../hooks/useGarden";
import useReminders from "../hooks/useReminders";
import type { Reminder } from "../types/plant";
import ui from "../styles/ui.module.css";
import styles from "./ReminderPage.module.css";

interface ReminderGroupProps {
  title: string;
  items: Reminder[];
  snoozed?: boolean;
}

// กลุ่มรายการแจ้งเตือน ถ้าไม่มีต้นไหนในกลุ่มก็ไม่ต้องโชว์หัวข้อ
function ReminderGroup({ title, items, snoozed = false }: ReminderGroupProps) {
  if (items.length === 0) return null;

  return (
    <section className={styles.group}>
      <h2 className={styles.groupTitle}>
        {title} <span>({items.length})</span>
      </h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <ReminderRow key={item.plant.id} reminder={item} snoozed={snoozed} />
        ))}
      </ul>
    </section>
  );
}

export default function ReminderPage() {
  const { setting, dispatch } = useGarden();
  const { late, dueToday, soon, snoozed } = useReminders();
  const total = late.length + dueToday.length + soon.length + snoozed.length;

  return (
    <div>
      <h1 className={ui.pageTitle}>แจ้งเตือนการดูแล</h1>
      <p className={ui.subtitle}>
        {setting.remindBefore === 0
          ? "ต้นไม้ที่ถึงวันต้องรดน้ำ"
          : `ต้นไม้ที่ถึงวันต้องรดน้ำ หรือจะถึงภายใน ${setting.remindBefore} วัน`}
      </p>

      <div className={styles.layout}>
        <div>
          {total === 0 && <p className={ui.empty}>🎉 ไม่มีต้นไหนต้องรดน้ำตอนนี้ พักผ่อนได้เลย</p>}
          <ReminderGroup title="🔴 เลยกำหนดแล้ว" items={late} />
          <ReminderGroup title="🟠 ต้องรดวันนี้" items={dueToday} />
          <ReminderGroup title="🔵 ใกล้ถึงกำหนด" items={soon} />
          <ReminderGroup title="⏰ เลื่อนไปเตือนพรุ่งนี้" items={snoozed} snoozed />
        </div>

        <aside className={`${ui.card} ${styles.setting}`}>
          <h2>⚙️ ตั้งค่าการแจ้งเตือน</h2>

          <label className={ui.field}>
            <span className={ui.label}>เตือนล่วงหน้า</span>
            <select
              value={setting.remindBefore}
              onChange={(e) => dispatch({ type: "set_before", days: Number(e.target.value) })}
            >
              <option value={0}>เฉพาะวันที่ต้องรด</option>
              <option value={1}>ล่วงหน้า 1 วัน</option>
              <option value={2}>ล่วงหน้า 2 วัน</option>
              <option value={3}>ล่วงหน้า 3 วัน</option>
              <option value={7}>ล่วงหน้า 7 วัน</option>
            </select>
          </label>

          <label className={styles.check}>
            <input
              type="checkbox"
              checked={setting.showBanner}
              onChange={() => dispatch({ type: "toggle_banner" })}
            />
            แสดงแถบแจ้งเตือนสีเหลืองด้านบน
          </label>

          <p className={ui.hint}>ค่าที่ตั้งไว้เก็บในเบราว์เซอร์ (localStorage) ปิดเว็บแล้วเปิดใหม่ก็ยังอยู่</p>
        </aside>
      </div>

      <WeekSchedule />
    </div>
  );
}
