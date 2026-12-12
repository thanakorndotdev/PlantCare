// วันที่ทั้งหมดในแอปเก็บเป็น string "YYYY-MM-DD" แบบเดียวกับค่าของ <input type="date">
// new Date("2026-12-07") จะได้เวลาเที่ยงคืนแบบ UTC เลยต้องใช้ฟังก์ชันฝั่ง UTC ไม่งั้นวันที่เพี้ยน

export function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function addDays(date: string, days: number) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// นับวันจาก from ไปถึง to ถ้า to มาก่อน from จะได้ค่าติดลบ
export function daysBetween(from: string, to: string) {
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.round((new Date(to).getTime() - new Date(from).getTime()) / oneDay);
}

// "2026-12-07" -> "7 ธ.ค. 69"
export function thaiDate(date: string) {
  return new Date(date).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  });
}

// "2026-12-07" -> "จ."
export function weekdayText(date: string) {
  return new Date(date).toLocaleDateString("th-TH", { weekday: "short", timeZone: "UTC" });
}

export function agoText(date: string) {
  const days = daysBetween(date, today());
  if (days === 0) return "วันนี้";
  if (days === 1) return "เมื่อวาน";
  return `${days} วันที่แล้ว`;
}
