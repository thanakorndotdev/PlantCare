import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { createGrowth, deleteGrowth, getGrowths } from "../api/plantApi";
import GrowthCard from "../components/plant/GrowthCard";
import GrowthForm from "../components/plant/GrowthForm";
import ErrorMessage from "../components/ui/ErrorMessage";
import type { Growth, GrowthFields } from "../types/plant";
import { daysBetween, thaiDate } from "../utils/dateUtils";
import ui from "../styles/ui.module.css";
import styles from "./GrowthPage.module.css";

// ปัดทศนิยม 1 ตำแหน่ง กันเลขแบบ 0.30000000000000004
function round1(num: number) {
  return Math.round(num * 10) / 10;
}

export default function GrowthPage() {
  const { id } = useParams();
  const [growths, setGrowths] = useState<Growth[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // รูปการเติบโตใช้แค่หน้านี้ เลยโหลดเฉพาะของต้นนี้ตอนเปิดแท็บ ไม่ได้เก็บใน context
  useEffect(() => {
    const controller = new AbortController();

    async function loadGrowths() {
      if (!id) return;
      try {
        const data = await getGrowths(id, controller.signal);
        setGrowths(data);
        setError(null);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError((err as Error).message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadGrowths();
    return () => controller.abort();
  }, [id]);

  async function handleAddGrowth(input: GrowthFields) {
    if (!id) return false;
    try {
      const created = await createGrowth({ ...input, plantId: id });
      setGrowths((prev) => [...prev, created]);
      return true;
    } catch (err) {
      alert((err as Error).message);
      return false;
    }
  }

  async function handleDeleteGrowth(growthId: string) {
    if (!confirm("ลบรูปการเติบโตนี้?")) return;
    try {
      await deleteGrowth(growthId);
      setGrowths((prev) => prev.filter((growth) => growth.id !== growthId));
    } catch (err) {
      alert((err as Error).message);
    }
  }

  if (loading) {
    return <p className={ui.loading}>กำลังโหลดรูปการเติบโต...</p>;
  }
  if (error) {
    return <ErrorMessage message={error} />;
  }

  // เรียงจากเก่าไปใหม่ จะได้เห็นว่าโตขึ้นเรื่อย ๆ
  const sorted = [...growths].sort((a, b) => a.date.localeCompare(b.date));

  let maxHeight = 0;
  for (const growth of sorted) {
    if (growth.height > maxHeight) maxHeight = growth.height;
  }

  // แต่ละรูปสูงขึ้นจากรูปก่อนหน้ากี่ ซม. แล้วกลับลำดับให้รูปใหม่สุดขึ้นก่อน
  const timeline = sorted
    .map((growth, index) => ({
      growth,
      grew: index === 0 ? null : round1(growth.height - sorted[index - 1].height),
    }))
    .reverse();

  if (sorted.length === 0) {
    return (
      <section>
        <GrowthForm onSave={handleAddGrowth} />
        <p className={ui.empty}>ยังไม่มีรูปการเติบโต ถ่ายรูปต้นไม้แล้วบันทึกไว้ดูย้อนหลังได้เลย</p>
      </section>
    );
  }

  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  return (
    <section>
      <GrowthForm onSave={handleAddGrowth} />

      <div className={`${ui.card} ${styles.chartBox}`}>
        <div className={styles.chartHead}>
          <h3>📈 กราฟความสูง (ซม.)</h3>
          {sorted.length > 1 && (
            <p>
              โตขึ้น {round1(last.height - first.height)} ซม. ใน {daysBetween(first.date, last.date)} วัน
            </p>
          )}
        </div>

        <div className={styles.chart}>
          {sorted.map((growth) => (
            <div key={growth.id} className={styles.barCol}>
              <div className={styles.barArea}>
                <div className={styles.bar} style={{ height: `${(growth.height / maxHeight) * 100}%` }}>
                  <span className={styles.barValue}>{growth.height}</span>
                </div>
              </div>
              <span className={styles.barDate}>{thaiDate(growth.date)}</span>
            </div>
          ))}
        </div>
      </div>

      <h3>ไทม์ไลน์รูปภาพ ({sorted.length} รูป)</h3>
      <div className={styles.grid}>
        {timeline.map(({ growth, grew }) => (
          <GrowthCard key={growth.id} growth={growth} grew={grew} onDelete={handleDeleteGrowth} />
        ))}
      </div>
    </section>
  );
}
