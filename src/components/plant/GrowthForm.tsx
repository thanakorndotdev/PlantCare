import { useState } from "react";
import type { GrowthFields } from "../../types/plant";
import { today } from "../../utils/dateUtils";
import PlantImage from "./PlantImage";
import ui from "../../styles/ui.module.css";
import styles from "./GrowthForm.module.css";

type GrowthErrors = Partial<Record<keyof GrowthFields, string>>;

function blankGrowth(): GrowthFields {
  return { date: today(), height: 0, imageUrl: "", note: "" };
}

function checkGrowth(growth: GrowthFields): GrowthErrors {
  const errors: GrowthErrors = {};

  if (growth.date === "") {
    errors.date = "กรุณาเลือกวันที่";
  } else if (growth.date > today()) {
    errors.date = "วันที่ต้องไม่เกินวันนี้";
  }

  if (!growth.height || growth.height <= 0) {
    errors.height = "ใส่ความสูงมากกว่า 0 ซม.";
  } else if (growth.height > 500) {
    errors.height = "สูงเกิน 500 ซม. พิมพ์ผิดหรือเปล่า?";
  }

  if (growth.imageUrl.trim() === "") {
    errors.imageUrl = "ใส่ลิงก์รูปด้วย จะได้เห็นว่าโตขึ้นแค่ไหน";
  }

  return errors;
}

interface GrowthFormProps {
  // คืนค่า true ถ้าบันทึกสำเร็จ ฟอร์มจะได้ล้างค่ารอครั้งต่อไป
  onSave: (growth: GrowthFields) => Promise<boolean>;
}

export default function GrowthForm({ onSave }: GrowthFormProps) {
  const [growth, setGrowth] = useState<GrowthFields>(blankGrowth());
  const [errors, setErrors] = useState<GrowthErrors>({});
  const [saving, setSaving] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setGrowth({ ...growth, [name]: name === "height" ? Number(value) : value });
    setErrors({ ...errors, [name]: "" });
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = checkGrowth(growth);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSaving(true);
    const saved = await onSave({ ...growth, imageUrl: growth.imageUrl.trim(), note: growth.note.trim() });
    setSaving(false);

    if (saved) {
      setGrowth(blankGrowth());
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className={`${ui.card} ${styles.form}`}>
      <h3 className={styles.title}>📸 บันทึกการเติบโต</h3>

      <div className={styles.grid}>
        <div>
          <div className={styles.row}>
            <label className={ui.field}>
              <span className={ui.label}>วันที่</span>
              <input
                type="date"
                name="date"
                value={growth.date}
                max={today()}
                onChange={handleChange}
                className={errors.date ? ui.inputError : ""}
              />
              {errors.date && <p className={ui.error}>{errors.date}</p>}
            </label>

            <label className={ui.field}>
              <span className={ui.label}>ความสูง (ซม.)</span>
              <input
                type="number"
                name="height"
                min={0}
                step={0.1}
                value={growth.height || ""}
                onChange={handleChange}
                className={errors.height ? ui.inputError : ""}
              />
              {errors.height && <p className={ui.error}>{errors.height}</p>}
            </label>
          </div>

          <label className={ui.field}>
            <span className={ui.label}>ลิงก์รูปภาพ</span>
            <input
              type="text"
              name="imageUrl"
              value={growth.imageUrl}
              onChange={handleChange}
              placeholder="https://... หรือ /images/sprout-2.svg"
              className={errors.imageUrl ? ui.inputError : ""}
            />
            {errors.imageUrl && <p className={ui.error}>{errors.imageUrl}</p>}
          </label>

          <label className={ui.field}>
            <span className={ui.label}>บันทึก</span>
            <textarea
              name="note"
              rows={2}
              value={growth.note}
              onChange={handleChange}
              placeholder="เช่น แตกใบใหม่ 2 ใบ"
            />
          </label>
        </div>

        <PlantImage src={growth.imageUrl} alt="ตัวอย่างรูป" className={styles.preview} />
      </div>

      <div className={ui.formButtons}>
        <button type="submit" className={`${ui.btn} ${ui.primary}`} disabled={saving}>
          {saving ? "กำลังบันทึก..." : "บันทึกการเติบโต"}
        </button>
      </div>
    </form>
  );
}
