import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useParams } from "react-router";
import { deletePlant, getPlant } from "../api/plantApi";
import PlantImage from "../components/plant/PlantImage";
import WaterNowButton from "../components/plant/WaterNowButton";
import WaterStatus from "../components/plant/WaterStatus";
import ErrorMessage from "../components/ui/ErrorMessage";
import useGarden from "../hooks/useGarden";
import type { Plant } from "../types/plant";
import { daysBetween, thaiDate, today } from "../utils/dateUtils";
import { getWaterInfo } from "../utils/waterInfo";
import ui from "../styles/ui.module.css";
import styles from "./PlantDetailPage.module.css";

export default function PlantDetailPage() {
  const { id } = useParams();
  const { waterings, dispatch } = useGarden();
  const navigate = useNavigate();

  const [plant, setPlant] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  // ดึงข้อมูลต้นไม้ตาม id ใน URL ถ้า id เปลี่ยนก็ดึงใหม่
  useEffect(() => {
    const controller = new AbortController();

    async function loadPlant() {
      if (!id) return;
      try {
        const data = await getPlant(id, controller.signal);
        setPlant(data);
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

    loadPlant();
    return () => controller.abort();
  }, [id]);

  async function handleDelete() {
    if (!plant) return;
    if (!confirm(`ลบ "${plant.name}" ใช่ไหม?\nประวัติรดน้ำและรูปการเติบโตของต้นนี้จะถูกลบไปด้วย`)) {
      return;
    }

    setDeleting(true);
    try {
      await deletePlant(plant.id);
      // server ลบสำเร็จแล้วค่อยเอาออกจาก state แล้วกลับไปหน้ารายการ
      dispatch({ type: "delete_plant", id: plant.id });
      navigate("/plants");
    } catch (err) {
      alert((err as Error).message);
      setDeleting(false);
    }
  }

  function tabClass({ isActive }: { isActive: boolean }) {
    return isActive ? `${styles.tab} ${styles.activeTab}` : styles.tab;
  }

  if (loading) {
    return <p className={ui.loading}>กำลังโหลดข้อมูลต้นไม้...</p>;
  }
  if (error || !plant) {
    return <ErrorMessage message={error ?? "ไม่พบข้อมูลต้นไม้"} />;
  }

  // ใช้ประวัติรดน้ำจาก context รดน้ำแล้วตัวเลขตรงนี้จะอัปเดตทันที
  const info = getWaterInfo(plant, waterings);
  const age = daysBetween(plant.plantedDate, today());

  return (
    <div>
      <div className={styles.topBar}>
        <p className={ui.breadcrumb}>
          <Link to="/plants">ต้นไม้ของฉัน</Link> / {plant.name}
        </p>
        <button type="button" className={`${ui.btn} ${ui.small}`} onClick={() => navigate(-1)}>
          ← ย้อนกลับ
        </button>
      </div>

      <div className={`${ui.card} ${styles.header}`}>
        <PlantImage src={plant.imageUrl} alt={plant.name} className={styles.photo} />

        <div>
          <div className={styles.titleRow}>
            <h1 className={styles.name}>{plant.name}</h1>
            <span className={styles.type}>{plant.type}</span>
          </div>
          <p className={styles.meta}>
            📍 {plant.location} · ปลูกเมื่อ {thaiDate(plant.plantedDate)} (ปลูกมาแล้ว {age} วัน)
          </p>
          {plant.note && <p className={styles.note}>📝 {plant.note}</p>}

          <div className={styles.waterBox}>
            <div className={styles.waterItem}>
              <span>รดน้ำทุก</span>
              <b>{plant.waterEvery} วัน</b>
            </div>
            <div className={styles.waterItem}>
              <span>รดล่าสุด</span>
              <b>{thaiDate(info.lastWater)}</b>
            </div>
            <div className={styles.waterItem}>
              <span>ครั้งต่อไป</span>
              <b>{thaiDate(info.nextWater)}</b>
            </div>
            <WaterStatus daysLeft={info.daysLeft} />
          </div>

          <div className={styles.actions}>
            <WaterNowButton plantId={plant.id} />
            <Link to={`/plants/${plant.id}/edit`} className={`${ui.btn} ${ui.small}`}>
              ✏️ แก้ไข
            </Link>
            <button
              type="button"
              className={`${ui.btn} ${ui.small} ${ui.danger}`}
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "กำลังลบ..." : "🗑 ลบต้นไม้"}
            </button>
          </div>
        </div>
      </div>

      <nav className={styles.tabs}>
        <NavLink to="water" className={tabClass}>
          💧 ประวัติรดน้ำ
        </NavLink>
        <NavLink to="growth" className={tabClass}>
          📸 การเติบโต
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
}
