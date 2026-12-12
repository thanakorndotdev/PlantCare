import { Outlet } from "react-router";
import useGarden from "../../hooks/useGarden";
import ErrorMessage from "../ui/ErrorMessage";
import AppHeader from "./AppHeader";
import ReminderBanner from "./ReminderBanner";
import ui from "../../styles/ui.module.css";
import styles from "./AppLayout.module.css";

// โครงหน้าที่ทุกหน้าใช้ร่วมกัน หน้าลูกจะถูกแสดงตรง <Outlet />
export default function AppLayout() {
  const { loading, error } = useGarden();

  let content;
  if (loading) {
    content = <p className={ui.loading}>🌱 กำลังโหลดข้อมูลต้นไม้...</p>;
  } else if (error) {
    content = <ErrorMessage message={error} />;
  } else {
    content = <Outlet />;
  }

  return (
    <div className={styles.page}>
      <AppHeader />
      <ReminderBanner />
      <main className={styles.main}>{content}</main>
      <footer className={styles.footer}>🌱 Plant Care · INT251 Final Project</footer>
    </div>
  );
}
