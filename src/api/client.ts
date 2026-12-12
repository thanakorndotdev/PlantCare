// ที่อยู่ json-server อ่านจากไฟล์ .env (VITE_API_URL) ถ้าไม่มีใช้ port 3000
export const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

// ทุก request ผ่านฟังก์ชันนี้ ใส่ header JSON ให้ และเช็ก res.ok ทุกครั้ง
// (fetch ไม่ throw ตอนได้ 404 หรือ 500 ต้องเช็กเอง)
export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });

  if (!res.ok) {
    throw new Error(`${options.method ?? "GET"} ${path} failed: ` + res.status);
  }
  return (await res.json()) as T;
}
