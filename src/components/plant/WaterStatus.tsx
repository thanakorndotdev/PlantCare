import useGarden from "../../hooks/useGarden";
import styles from "./WaterStatus.module.css";

interface WaterStatusProps {
  daysLeft: number;
}

// ป้ายสีบอกสถานะการรดน้ำ: เขียว = ยังอีกนาน, ฟ้า = ใกล้แล้ว, ส้ม = วันนี้, แดง = เลยกำหนด
export default function WaterStatus({ daysLeft }: WaterStatusProps) {
  const { setting } = useGarden();

  let text = `อีก ${daysLeft} วัน`;
  let color = styles.ok;

  if (daysLeft < 0) {
    text = `เลยกำหนด ${Math.abs(daysLeft)} วัน`;
    color = styles.late;
  } else if (daysLeft === 0) {
    text = "ต้องรดวันนี้";
    color = styles.today;
  } else if (daysLeft <= setting.remindBefore) {
    color = styles.soon;
  }

  return <span className={`${styles.status} ${color}`}>💧 {text}</span>;
}
