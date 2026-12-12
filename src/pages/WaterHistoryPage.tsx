import { useParams } from "react-router";
import { createWatering, deleteWatering } from "../api/plantApi";
import WaterForm from "../components/plant/WaterForm";
import useGarden from "../hooks/useGarden";
import { agoText, thaiDate } from "../utils/dateUtils";
import ui from "../styles/ui.module.css";
import styles from "./WaterHistoryPage.module.css";

export default function WaterHistoryPage() {
  const { id } = useParams();
  const { waterings, dispatch } = useGarden();

  // เอาเฉพาะของต้นนี้ เรียงจากล่าสุดไปเก่าสุด
  const history = waterings
    .filter((water) => water.plantId === id)
    .sort((a, b) => b.date.localeCompare(a.date));

  async function handleAddWater(date: string, note: string) {
    if (!id) return false;
    try {
      const water = await createWatering({ plantId: id, date, note });
      dispatch({ type: "add_water", water });
      return true;
    } catch (err) {
      alert((err as Error).message);
      return false;
    }
  }

  async function handleDeleteWater(waterId: string) {
    if (!confirm("ลบประวัติการรดน้ำครั้งนี้?")) return;
    try {
      await deleteWatering(waterId);
      // ลบใน state หลังจาก server ลบสำเร็จแล้วเท่านั้น ถ้าลบไม่ได้รายการก็ยังอยู่
      dispatch({ type: "delete_water", id: waterId });
    } catch (err) {
      alert((err as Error).message);
    }
  }

  return (
    <section>
      <WaterForm onSave={handleAddWater} />

      <h3 className={styles.heading}>ประวัติการรดน้ำ ({history.length} ครั้ง)</h3>

      {history.length === 0 ? (
        <p className={ui.empty}>ยังไม่เคยบันทึกการรดน้ำ ลองบันทึกครั้งแรกด้านบนได้เลย</p>
      ) : (
        <ul className={styles.list}>
          {history.map((water) => (
            <li key={water.id} className={styles.item}>
              <span className={styles.drop}>💧</span>
              <div className={styles.info}>
                <b>{thaiDate(water.date)}</b> <span className={styles.ago}>({agoText(water.date)})</span>
                {water.note && <p className={styles.note}>{water.note}</p>}
              </div>
              <button
                type="button"
                className={`${ui.btn} ${ui.small} ${ui.danger}`}
                onClick={() => handleDeleteWater(water.id)}
              >
                ลบ
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
