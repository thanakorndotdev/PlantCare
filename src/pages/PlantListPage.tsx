import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import PlantCard from "../components/plant/PlantCard";
import { plantTypes } from "../data/plantOptions";
import useGarden from "../hooks/useGarden";
import { getWaterInfo } from "../utils/waterInfo";
import ui from "../styles/ui.module.css";
import styles from "./PlantListPage.module.css";

export default function PlantListPage() {
  const { plants, waterings } = useGarden();
  const [search, setSearch] = useState("");

  // ประเภทที่เลือกเก็บไว้ใน URL เช่น /plants?type=ไม้ดอก กดย้อนกลับหรือแชร์ลิงก์แล้วยังกรองอยู่
  const [searchParams, setSearchParams] = useSearchParams();
  const pickType = searchParams.get("type") ?? "ทั้งหมด";

  function handlePickType(type: string) {
    if (type === "ทั้งหมด") {
      setSearchParams({}); // ไม่กรอง = ลบ ?type ออก
    } else {
      setSearchParams({ type });
    }
  }

  const cards = plants
    .filter((plant) => pickType === "ทั้งหมด" || plant.type === pickType)
    .filter((plant) => plant.name.toLowerCase().includes(search.trim().toLowerCase()))
    .map((plant) => ({ plant, info: getWaterInfo(plant, waterings) }))
    .sort((a, b) => a.info.daysLeft - b.info.daysLeft); // ต้นที่ใกล้ถึงวันรดน้ำขึ้นก่อน

  let content;
  if (plants.length === 0) {
    content = (
      <div className={ui.empty}>
        <p>ยังไม่มีต้นไม้ในสวนเลย 🌱</p>
        <Link to="/plants/new" className={`${ui.btn} ${ui.primary}`}>
          + เพิ่มต้นไม้ต้นแรก
        </Link>
      </div>
    );
  } else if (cards.length === 0) {
    content = <p className={ui.empty}>ไม่พบต้นไม้ที่ค้นหา ลองเปลี่ยนคำค้นหรือประเภทดู</p>;
  } else {
    content = (
      <div className={styles.grid}>
        {cards.map(({ plant, info }) => (
          <PlantCard key={plant.id} plant={plant} info={info} />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className={styles.top}>
        <div>
          <h1 className={ui.pageTitle}>ต้นไม้ของฉัน</h1>
          <p className={ui.subtitle}>ปลูกไว้ทั้งหมด {plants.length} ต้น</p>
        </div>
        <input
          type="search"
          className={styles.search}
          placeholder="🔍 ค้นหาชื่อต้นไม้..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.chips}>
        {["ทั้งหมด", ...plantTypes].map((type) => (
          <button
            key={type}
            type="button"
            className={type === pickType ? `${styles.chip} ${styles.chipActive}` : styles.chip}
            onClick={() => handlePickType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      {content}
    </div>
  );
}
