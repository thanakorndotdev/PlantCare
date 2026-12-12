import { Link } from "react-router";
import type { Plant, WaterInfo } from "../../types/plant";
import { thaiDate } from "../../utils/dateUtils";
import PlantImage from "./PlantImage";
import WaterNowButton from "./WaterNowButton";
import WaterStatus from "./WaterStatus";
import styles from "./PlantCard.module.css";

interface PlantCardProps {
  plant: Plant;
  info: WaterInfo;
}

export default function PlantCard({ plant, info }: PlantCardProps) {
  // หลอดน้ำ: เต็มตอนเพิ่งรด แล้วค่อย ๆ ลดลงจนหมดในวันที่ต้องรดครั้งต่อไป
  let waterLevel = (info.daysLeft / plant.waterEvery) * 100;
  if (waterLevel < 0) waterLevel = 0;
  if (waterLevel > 100) waterLevel = 100;

  return (
    <div className={styles.card}>
      <Link to={`/plants/${plant.id}`} className={styles.photoLink}>
        <PlantImage src={plant.imageUrl} alt={plant.name} className={styles.photo} />
        <span className={styles.type}>{plant.type}</span>
      </Link>

      <div className={styles.body}>
        <Link to={`/plants/${plant.id}`} className={styles.name}>
          {plant.name}
        </Link>
        <p className={styles.meta}>
          📍 {plant.location} · รดน้ำทุก {plant.waterEvery} วัน
        </p>

        <div className={styles.waterBar} title={`รดน้ำล่าสุด ${thaiDate(info.lastWater)}`}>
          <div className={styles.waterFill} style={{ width: `${waterLevel}%` }} />
        </div>

        <div className={styles.footer}>
          <WaterStatus daysLeft={info.daysLeft} />
          <WaterNowButton plantId={plant.id} />
        </div>
      </div>
    </div>
  );
}
