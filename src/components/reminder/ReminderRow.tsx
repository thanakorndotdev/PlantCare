import { Link } from "react-router";
import useGarden from "../../hooks/useGarden";
import type { Reminder } from "../../types/plant";
import { addDays, thaiDate, today } from "../../utils/dateUtils";
import PlantImage from "../plant/PlantImage";
import WaterNowButton from "../plant/WaterNowButton";
import WaterStatus from "../plant/WaterStatus";
import ui from "../../styles/ui.module.css";
import styles from "./ReminderRow.module.css";

interface ReminderRowProps {
  reminder: Reminder;
  snoozed?: boolean;
}

export default function ReminderRow({ reminder, snoozed = false }: ReminderRowProps) {
  const { dispatch } = useGarden();
  const { plant, info } = reminder;

  function handleSnooze() {
    // เลื่อนไปเตือนใหม่พรุ่งนี้
    dispatch({ type: "snooze", plantId: plant.id, until: addDays(today(), 1) });
  }

  function handleUnsnooze() {
    dispatch({ type: "unsnooze", plantId: plant.id });
  }

  return (
    <li className={styles.row}>
      <PlantImage src={plant.imageUrl} alt={plant.name} className={styles.thumb} />

      <div className={styles.info}>
        <Link to={`/plants/${plant.id}`} className={styles.name}>
          {plant.name}
        </Link>
        <p className={styles.meta}>
          รดล่าสุด {thaiDate(info.lastWater)} · ครบกำหนด {thaiDate(info.nextWater)}
        </p>
      </div>

      <WaterStatus daysLeft={info.daysLeft} />

      <div className={styles.buttons}>
        <WaterNowButton plantId={plant.id} />
        {snoozed && (
          <button type="button" className={`${ui.btn} ${ui.small}`} onClick={handleUnsnooze}>
            เตือนตอนนี้
          </button>
        )}
        {!snoozed && info.daysLeft <= 0 && (
          <button type="button" className={`${ui.btn} ${ui.small}`} onClick={handleSnooze}>
            ⏰ เตือนพรุ่งนี้
          </button>
        )}
      </div>
    </li>
  );
}
