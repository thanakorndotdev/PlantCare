import { Link } from "react-router";
import ui from "../styles/ui.module.css";

export default function NotFoundPage() {
  return (
    <div className={ui.empty}>
      <h1>🍂 404 ไม่พบหน้านี้</h1>
      <p>หน้าที่หาอยู่อาจถูกย้ายไปแล้ว หรือพิมพ์ URL ผิด</p>
      <Link to="/plants" className={`${ui.btn} ${ui.primary}`}>
        กลับหน้าต้นไม้ของฉัน
      </Link>
    </div>
  );
}
