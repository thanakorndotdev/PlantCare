import type { Growth } from "../../types/plant";
import { thaiDate } from "../../utils/dateUtils";
import PlantImage from "./PlantImage";
import ui from "../../styles/ui.module.css";
import styles from "./GrowthCard.module.css";

interface GrowthCardProps {
  growth: Growth;
  grew: number | null; // สูงขึ้นจากครั้งก่อนกี่ ซม. (null = เป็นรูปแรก)
  onDelete: (id: string) => void;
}

export default function GrowthCard({ growth, grew, onDelete }: GrowthCardProps) {
  return (
    <div className={styles.card}>
      <PlantImage src={growth.imageUrl} alt={`รูปวันที่ ${thaiDate(growth.date)}`} className={styles.photo} />

      <div className={styles.body}>
        <div className={styles.top}>
          <b>{thaiDate(growth.date)}</b>
          <span className={styles.height}>{growth.height} ซม.</span>
        </div>

        {grew !== null && grew >= 0 && <p className={styles.up}>▲ สูงขึ้น {grew} ซม.</p>}
        {grew !== null && grew < 0 && <p className={styles.down}>▼ เตี้ยลง {Math.abs(grew)} ซม. (ตัดแต่งกิ่ง?)</p>}
        {growth.note && <p className={styles.note}>{growth.note}</p>}

        <button
          type="button"
          className={`${ui.btn} ${ui.small} ${ui.danger} ${styles.deleteButton}`}
          onClick={() => onDelete(growth.id)}
        >
          ลบ
        </button>
      </div>
    </div>
  );
}
