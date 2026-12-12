import { useState } from "react";
import { today } from "../../utils/dateUtils";
import ui from "../../styles/ui.module.css";
import styles from "./WaterForm.module.css";

interface WaterFormProps {
  // คืนค่า true ถ้าบันทึกสำเร็จ ฟอร์มจะได้ล้างช่องบันทึก
  onSave: (date: string, note: string) => Promise<boolean>;
}

// ฟอร์มบันทึกการรดน้ำ (ย้อนหลังได้) อยู่ในหน้า /plants/:id/water
export default function WaterForm({ onSave }: WaterFormProps) {
  const [date, setDate] = useState(today());
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDate(e.target.value);
    setError("");
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (date === "") {
      setError("กรุณาเลือกวันที่รดน้ำ");
      return;
    }
    if (date > today()) {
      setError("บันทึกล่วงหน้าไม่ได้ เลือกวันที่ไม่เกินวันนี้");
      return;
    }

    setSaving(true);
    const saved = await onSave(date, note.trim());
    setSaving(false);

    if (saved) {
      setNote(""); // ล้างช่องบันทึกรอครั้งต่อไป
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.title}>💧 บันทึกการรดน้ำ</h3>
      <div className={styles.fields}>
        <label className={ui.field}>
          <span className={ui.label}>วันที่</span>
          <input
            type="date"
            name="date"
            value={date}
            max={today()}
            onChange={handleDateChange}
            className={error ? ui.inputError : ""}
          />
        </label>

        <label className={ui.field}>
          <span className={ui.label}>บันทึก (ถ้ามี)</span>
          <input
            type="text"
            name="note"
            value={note}
            maxLength={100}
            onChange={(e) => setNote(e.target.value)}
            placeholder="เช่น ใส่ปุ๋ยด้วย, ดินยังชื้นอยู่"
          />
        </label>

        <button type="submit" className={`${ui.btn} ${ui.primary}`} disabled={saving}>
          {saving ? "กำลังบันทึก..." : "บันทึก"}
        </button>
      </div>
      {error && <p className={ui.error}>{error}</p>}
    </form>
  );
}
