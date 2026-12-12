import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { createPlant, getPlant, updatePlant } from "../api/plantApi";
import PlantForm from "../components/plant/PlantForm";
import ErrorMessage from "../components/ui/ErrorMessage";
import useGarden from "../hooks/useGarden";
import type { Plant, PlantInput } from "../types/plant";
import ui from "../styles/ui.module.css";

// ใช้หน้าเดียวทั้งเพิ่มและแก้ไข
// /plants/new ไม่มี id = เพิ่มต้นใหม่, /plants/:id/edit มี id = แก้ไขต้นเดิม
export default function PlantFormPage() {
  const { id } = useParams();
  const { dispatch } = useGarden();
  const navigate = useNavigate();

  const [plant, setPlant] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(id !== undefined);
  const [error, setError] = useState<string | null>(null);

  // หน้าแก้ไข: ดึงข้อมูลต้นไม้ตาม id มาใส่ในฟอร์ม
  useEffect(() => {
    const controller = new AbortController();

    async function loadPlant() {
      if (!id) return; // หน้าเพิ่มต้นไม้ ไม่ต้องโหลดอะไร
      try {
        const data = await getPlant(id, controller.signal);
        setPlant(data);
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

  // PlantForm เรียกตอนกดบันทึก (ข้อมูลผ่านการตรวจแล้ว)
  async function handleSave(input: PlantInput) {
    try {
      if (id) {
        const updated = await updatePlant(id, input);
        dispatch({ type: "update_plant", plant: updated });
        navigate(`/plants/${updated.id}`);
      } else {
        const created = await createPlant(input);
        dispatch({ type: "add_plant", plant: created });
        navigate(`/plants/${created.id}`);
      }
    } catch (err) {
      alert((err as Error).message);
    }
  }

  if (loading) {
    return <p className={ui.loading}>กำลังโหลดข้อมูลต้นไม้...</p>;
  }
  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div>
      <p className={ui.breadcrumb}>
        <Link to="/plants">ต้นไม้ของฉัน</Link>
        {plant && (
          <>
            {" / "}
            <Link to={`/plants/${plant.id}`}>{plant.name}</Link>
          </>
        )}
        {plant ? " / แก้ไข" : " / เพิ่มต้นไม้"}
      </p>

      <h1 className={ui.pageTitle}>{plant ? `แก้ไขข้อมูล ${plant.name}` : "เพิ่มต้นไม้ใหม่"}</h1>
      <p className={ui.subtitle}>ช่องที่มี * ต้องกรอก</p>

      <PlantForm plant={plant} onSave={handleSave} />
    </div>
  );
}
