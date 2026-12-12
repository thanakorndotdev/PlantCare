import { Link } from "react-router";
import useGarden from "../../hooks/useGarden";
import useReminders from "../../hooks/useReminders";
import styles from "./ReminderBanner.module.css";

// แถบสีเหลืองใต้เมนู บอกว่าวันนี้มีต้นไหนต้องรดน้ำบ้าง
export default function ReminderBanner() {
  const { setting, dispatch } = useGarden();
  const { late, dueToday, count } = useReminders();

  if (!setting.showBanner || count === 0) {
    return null;
  }

  const names = [...late, ...dueToday].map((item) => item.plant.name).join(", ");

  return (
    <div className={styles.banner}>
      <div className={styles.inner}>
        <p className={styles.text}>
          💧 วันนี้มีต้นไม้ต้องรดน้ำ <b>{count} ต้น</b> : {names}
        </p>
        <Link to="/reminders" className={styles.link}>
          ดูแจ้งเตือน
        </Link>
        <button
          type="button"
          className={styles.close}
          title="ซ่อนแถบนี้ (เปิดใหม่ได้ที่หน้าแจ้งเตือน)"
          onClick={() => dispatch({ type: "toggle_banner" })}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
