import { useEffect } from "react";
import { Link, NavLink } from "react-router";
import useReminders from "../../hooks/useReminders";
import ui from "../../styles/ui.module.css";
import styles from "./AppHeader.module.css";

export default function AppHeader() {
  const { count } = useReminders();

  // ให้ชื่อแท็บบอกด้วยว่ามีต้นไม้รอรดน้ำกี่ต้น เช่น "(2) Plant Care"
  useEffect(() => {
    document.title = count > 0 ? `(${count}) Plant Care` : "Plant Care";
  }, [count]);

  function linkClass({ isActive }: { isActive: boolean }) {
    return isActive ? `${styles.link} ${styles.active}` : styles.link;
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/plants" className={styles.logo}>
          🌱 Plant Care
        </Link>

        <nav className={styles.nav}>
          <NavLink to="/plants" className={linkClass}>
            ต้นไม้ของฉัน
          </NavLink>
          <NavLink to="/reminders" className={linkClass}>
            แจ้งเตือน
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </NavLink>
        </nav>

        <Link to="/plants/new" className={`${ui.btn} ${ui.primary}`}>
          + เพิ่มต้นไม้
        </Link>
      </div>
    </header>
  );
}
