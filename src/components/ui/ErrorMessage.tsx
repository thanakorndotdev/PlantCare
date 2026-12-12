import { Link } from "react-router";
import ui from "../../styles/ui.module.css";
import styles from "./ErrorMessage.module.css";

interface ErrorMessageProps {
  message: string;
}

// เดาสาเหตุจากข้อความ error แล้วบอกวิธีแก้
function getHint(message: string) {
  if (message.endsWith("404")) {
    return "ไม่พบข้อมูลนี้ อาจถูกลบไปแล้ว หรือลิงก์ไม่ถูกต้อง";
  }
  // fetch จะ throw เองเฉพาะตอนต่อ server ไม่ได้ เช่น "Failed to fetch"
  if (message.includes("fetch") || message === "Load failed") {
    return "เชื่อมต่อ server ไม่ได้ ลองเปิด json-server ด้วยคำสั่ง npm run server แล้วกดลองใหม่";
  }
  return "ลองใหม่อีกครั้ง ถ้ายังไม่ได้ให้เปิดดู error ใน Console";
}

// กล่องแสดง error + คำแนะนำ ใช้ตอนโหลดข้อมูลไม่สำเร็จ
export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className={styles.box}>
      <div className={styles.icon}>🥀</div>
      <h1>โหลดข้อมูลไม่สำเร็จ</h1>
      <p>{getHint(message)}</p>
      <code className={styles.message}>{message}</code>

      <div className={styles.buttons}>
        <Link to="/plants" className={ui.btn}>
          กลับหน้าต้นไม้ของฉัน
        </Link>
        <button type="button" className={`${ui.btn} ${ui.primary}`} onClick={() => window.location.reload()}>
          ลองใหม่
        </button>
      </div>
    </div>
  );
}
