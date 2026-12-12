import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { plantLocations, plantTypes } from "../../data/plantOptions";
import type { Plant, PlantInput } from "../../types/plant";
import { today } from "../../utils/dateUtils";
import PlantImage from "./PlantImage";
import ui from "../../styles/ui.module.css";
import styles from "./PlantForm.module.css";

interface PlantFormProps {
  plant: Plant | null; // มีต้นไม้ = แก้ไขต้นเดิม, null = เพิ่มต้นใหม่
  onSave: (plant: PlantInput) => Promise<void>;
}

type PlantErrors = Partial<Record<keyof PlantInput, string>>;

function checkPlant(form: PlantInput): PlantErrors {
  const errors: PlantErrors = {};

  if (form.name.trim() === "") {
    errors.name = "กรุณาใส่ชื่อต้นไม้";
  } else if (form.name.trim().length > 40) {
    errors.name = "ชื่อยาวได้ไม่เกิน 40 ตัวอักษร";
  }

  if (form.plantedDate === "") {
    errors.plantedDate = "กรุณาเลือกวันที่ปลูก";
  } else if (form.plantedDate > today()) {
    errors.plantedDate = "วันที่ปลูกต้องไม่เกินวันนี้";
  }

  if (!Number.isInteger(form.waterEvery) || form.waterEvery < 1 || form.waterEvery > 60) {
    errors.waterEvery = "ใส่เป็นจำนวนวัน 1 - 60 วัน";
  }

  const url = form.imageUrl.trim();
  if (url !== "" && !url.startsWith("http") && !url.startsWith("/")) {
    errors.imageUrl = "ลิงก์รูปต้องขึ้นต้นด้วย http หรือ /";
  }

  if (form.note.length > 200) {
    errors.note = "บันทึกยาวได้ไม่เกิน 200 ตัวอักษร";
  }

  return errors;
}

export default function PlantForm({ plant, onSave }: PlantFormProps) {
  const [form, setForm] = useState<PlantInput>({
    name: plant?.name ?? "",
    type: plant?.type ?? "ไม้ใบ",
    location: plant?.location ?? "ในบ้าน",
    plantedDate: plant?.plantedDate ?? today(),
    waterEvery: plant?.waterEvery ?? 3,
    imageUrl: plant?.imageUrl ?? "",
    note: plant?.note ?? "",
  });
  const [errors, setErrors] = useState<PlantErrors>({});
  const [saving, setSaving] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // เปิดหน้ามาให้เคอร์เซอร์อยู่ที่ช่องชื่อเลย
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "waterEvery" ? Number(value) : value });
    setErrors({ ...errors, [name]: "" }); // พิมพ์แก้แล้วก็ลบ error ของช่องนั้นออก
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault(); // ไม่ให้เบราว์เซอร์ส่งฟอร์มแล้วโหลดหน้าใหม่เอง

    const newErrors = checkPlant(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors); // ยังมีช่องผิด ไม่ส่งไป server
      return;
    }

    // ส่งให้หน้า PlantFormPage ยิง POST/PUT ระหว่างรอปิดปุ่มไว้กันกดซ้ำ
    setSaving(true);
    await onSave({
      ...form,
      name: form.name.trim(),
      imageUrl: form.imageUrl.trim(),
      note: form.note.trim(),
    });
    setSaving(false);
  }

  function handleCancel() {
    navigate(-1); // กลับไปหน้าก่อนหน้า
  }

  return (
    <form noValidate onSubmit={handleSubmit} className={styles.layout}>
      <div className={ui.card}>
        <label className={ui.field}>
          <span className={ui.label}>ชื่อต้นไม้ *</span>
          <input
            ref={nameRef}
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="เช่น มอนสเตอร่า, กะเพราหลังบ้าน"
            className={errors.name ? ui.inputError : ""}
          />
          {errors.name && <p className={ui.error}>{errors.name}</p>}
        </label>

        <div className={styles.row}>
          <label className={ui.field}>
            <span className={ui.label}>ประเภท</span>
            <select name="type" value={form.type} onChange={handleChange}>
              {plantTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <div className={ui.field}>
            <span className={ui.label}>ปลูกไว้ที่</span>
            <div className={styles.radioGroup}>
              {plantLocations.map((location) => (
                <label
                  key={location}
                  className={form.location === location ? `${styles.radio} ${styles.radioChecked}` : styles.radio}
                >
                  <input
                    type="radio"
                    name="location"
                    value={location}
                    checked={form.location === location}
                    onChange={handleChange}
                  />
                  {location}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.row}>
          <label className={ui.field}>
            <span className={ui.label}>วันที่ปลูก *</span>
            <input
              type="date"
              name="plantedDate"
              value={form.plantedDate}
              max={today()}
              onChange={handleChange}
              className={errors.plantedDate ? ui.inputError : ""}
            />
            {errors.plantedDate && <p className={ui.error}>{errors.plantedDate}</p>}
          </label>

          <label className={ui.field}>
            <span className={ui.label}>รดน้ำทุก ๆ (วัน) *</span>
            <input
              type="number"
              name="waterEvery"
              min={1}
              max={60}
              value={form.waterEvery || ""}
              onChange={handleChange}
              className={errors.waterEvery ? ui.inputError : ""}
            />
            {errors.waterEvery ? (
              <p className={ui.error}>{errors.waterEvery}</p>
            ) : (
              <p className={ui.hint}>ไม้อวบน้ำ 7-14 วัน, ผักสวนครัว 1-2 วัน</p>
            )}
          </label>
        </div>

        <label className={ui.field}>
          <span className={ui.label}>ลิงก์รูปภาพ</span>
          <input
            type="text"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://... หรือ /images/rose.svg"
            className={errors.imageUrl ? ui.inputError : ""}
          />
          {errors.imageUrl ? (
            <p className={ui.error}>{errors.imageUrl}</p>
          ) : (
            <p className={ui.hint}>เว้นว่างได้ ถ้าไม่ใส่จะใช้รูปกระถางเปล่าแทน</p>
          )}
        </label>

        <label className={ui.field}>
          <span className={ui.label}>บันทึกการดูแล</span>
          <textarea
            name="note"
            rows={3}
            value={form.note}
            onChange={handleChange}
            placeholder="เช่น ชอบแดดรำไร ห้ามรดน้ำแฉะ"
            className={errors.note ? ui.inputError : ""}
          />
          {errors.note ? (
            <p className={ui.error}>{errors.note}</p>
          ) : (
            <p className={ui.hint}>{form.note.length}/200</p>
          )}
        </label>

        <div className={ui.formButtons}>
          <button type="button" className={ui.btn} onClick={handleCancel}>
            ยกเลิก
          </button>
          <button type="submit" className={`${ui.btn} ${ui.primary}`} disabled={saving}>
            {saving ? "กำลังบันทึก..." : plant ? "บันทึกการแก้ไข" : "เพิ่มต้นไม้"}
          </button>
        </div>
      </div>

      {/* ตัวอย่างการ์ด อัปเดตตามที่พิมพ์ */}
      <div className={`${ui.card} ${styles.preview}`}>
        <PlantImage src={form.imageUrl} alt="ตัวอย่างรูป" className={styles.previewImg} />
        <p className={styles.previewName}>{form.name || "ชื่อต้นไม้"}</p>
        <p className={ui.hint}>
          {form.type} · {form.location} · รดน้ำทุก {form.waterEvery || "-"} วัน
        </p>
      </div>
    </form>
  );
}
