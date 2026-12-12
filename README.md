# 🌱 Plant Care – ระบบดูแลต้นไม้

Final Project วิชา INT251 Frontend Development Framework

## ทำอะไรได้บ้าง

- **เพิ่มต้นไม้ที่ปลูก**: กรอกชื่อ ประเภท ที่ปลูก วันที่ปลูก ความถี่ในการรดน้ำ รูป และบันทึก จากนั้นแก้ไขหรือลบได้
- **บันทึกวันรดน้ำ**:
  - กดปุ่ม "💧 รดน้ำแล้ว" ได้จากหน้ารายการต้นไม้ หน้ารายละเอียด และหน้าแจ้งเตือน (กดแล้ววันนั้นปุ่มจะเปลี่ยนเป็น "✓ วันนี้รดแล้ว")
  - ในหน้าต้นไม้บันทึกย้อนหลังพร้อมโน้ตได้ และลบประวัติที่บันทึกผิดได้
- **แจ้งเตือนวันดูแล** แสดงหลายที่:
  - ตัวเลขสีแดงบนเมนู แถบสีเหลืองด้านบน และชื่อแท็บเบราว์เซอร์ เช่น `(2) Plant Care`
  - หน้าแจ้งเตือน แบ่งเป็นกลุ่มเลยกำหนด / ต้องรดวันนี้ / ใกล้ถึงกำหนด
  - กด "เตือนพรุ่งนี้" เพื่อเลื่อนการเตือนได้
  - ตั้งได้ว่าจะให้เตือนล่วงหน้ากี่วัน
  - มีตารางรดน้ำ 7 วันข้างหน้า
- **บันทึกการเติบโตพร้อมรูปภาพ**: ใส่ความสูงและรูป ระบบแสดงกราฟความสูงกับไทม์ไลน์รูป และบอกว่าแต่ละครั้งสูงขึ้นกี่ ซม.

## วิธีรัน

```bash
npm install
```

รัน json-server กับเว็บพร้อมกันใน terminal เดียว

```bash
npm run dev:all
```

- json-server (บรรทัดที่ขึ้นต้นด้วย `[api]`) รันที่ http://localhost:3000
- เว็บ (บรรทัดที่ขึ้นต้นด้วย `[web]`) เปิดที่ http://localhost:5173
- กด `Ctrl+C` ครั้งเดียว ปิดทั้งสองตัว

`dev:all` ใช้แพ็กเกจ `concurrently` สั่ง `npm run server` กับ `npm run dev` พร้อมกัน (แบบเดียวกับ lab) ถ้าอยากแยก 2 terminal แบบในสไลด์ Week 7 ก็ยังทำได้

```bash
npm run server
```

```bash
npm run dev
```

ถ้าอยากล้างข้อมูลกลับเป็นข้อมูลตัวอย่าง ให้ปิด json-server ก่อน แล้วรัน

```bash
npm run reset-db
```

> lab อื่นใช้ port 3000 กับ 5173 เหมือนกัน ถ้ายังเปิด `npm run dev:all` ของ lab ค้างไว้ บรรทัด `[api]` จะขึ้น `EADDRINUSE` และเว็บจะไปดึงข้อมูลจาก server ของ lab แทน ให้กด `Ctrl+C` ปิดของ lab ก่อน
> ถ้าจะเปลี่ยน port ให้แก้ทั้งใน `package.json` (script `server`) และไฟล์ `.env` (`VITE_API_URL`) แล้วรัน `npm run dev:all` ใหม่

## เรื่องรูปภาพ

ช่องรูปภาพให้ใส่เป็นลิงก์ ใส่ได้ 2 แบบ

1. ลิงก์รูปจากเว็บ เช่น `https://...`
2. รูปในโฟลเดอร์ `public/images` เช่น `/images/rose.svg` ถ้าเป็นรูปที่ถ่ายเอง ให้ก๊อปไฟล์ไปไว้ในโฟลเดอร์นี้ แล้วใส่ `/images/ชื่อไฟล์.jpg`

รูปตัวอย่างในโปรเจกต์เป็นไฟล์ SVG ที่วาดเอง ถ้าลิงก์รูปเสียหรือไม่ได้ใส่รูป ระบบจะแสดงรูปกระถางเปล่า (`/images/no-image.svg`) แทน

## หน้าเว็บ (Routes)

เขียน route แบบ Declarative (`<BrowserRouter>` ใน `main.tsx` และ `<Routes>` / `<Route>` ใน `App.tsx`)

| Path | หน้า |
| --- | --- |
| `/` | redirect ไป `/plants` (`<Navigate replace />`) |
| `/plants` | รายการต้นไม้ ค้นหาด้วยชื่อ และกรองตามประเภทด้วย `?type=` เช่น `/plants?type=ไม้ดอก` |
| `/plants/new` | เพิ่มต้นไม้ |
| `/plants/:id` | รายละเอียดต้นไม้ (redirect ไปแท็บ `water`) |
| `/plants/:id/water` | แท็บประวัติรดน้ำ + ฟอร์มบันทึกการรดน้ำ |
| `/plants/:id/growth` | แท็บการเติบโต + กราฟ + ไทม์ไลน์รูป |
| `/plants/:id/edit` | แก้ไขต้นไม้ |
| `/reminders` | แจ้งเตือน + ตั้งค่า + ตารางรดน้ำ 7 วัน |
| `*` | หน้า 404 |

## โครงสร้างโฟลเดอร์

```
src/
  api/          ฟังก์ชันเรียก json-server (client.ts, plantApi.ts)
  components/
    layout/     AppLayout (มี Outlet), AppHeader, ReminderBanner
    plant/      การ์ดต้นไม้, ฟอร์มต่าง ๆ, ปุ่มรดน้ำ, ป้ายสถานะ
    reminder/   แถวแจ้งเตือน, ตารางรดน้ำ 7 วัน
    ui/         ErrorMessage กล่องแสดง error + คำแนะนำ
  context/      useReducer + Context เก็บต้นไม้ ประวัติรดน้ำ และการตั้งค่าแจ้งเตือน
  data/         ตัวเลือกประเภทต้นไม้และที่ปลูก
  hooks/        custom hook: useGarden, useReminders
  pages/        หน้าของแต่ละ route
  styles/       CSS Module ที่หลายหน้าใช้ร่วมกัน
  types/        type ของข้อมูลทั้งหมด
  utils/        ฟังก์ชันจัดการวันที่ และคำนวณวันรดน้ำครั้งต่อไป
  App.tsx       กำหนด Routes ทั้งหมด
  main.tsx      จุดเริ่มของแอป ครอบด้วย BrowserRouter
db.json         ข้อมูลของ json-server
db.seed.json    สำเนาข้อมูลตัวอย่าง (ใช้ตอน reset)
```

## การทำงานหลัก (ไว้อธิบายตอนนำเสนอ)

1. `main.tsx` ครอบ `<App />` ด้วย `<BrowserRouter>` ส่วน `App.tsx` เขียน `<Routes>` ทุกหน้าเป็น nested route ของ `/` ที่ใช้ `AppLayout` ซึ่งมี `<Outlet />` เป็นที่แสดงหน้าลูก
2. `GardenProvider` ครอบ `<Routes>` ไว้ ตอนเปิดเว็บจะดึง `plants` กับ `waterings` ใน `useEffect` ด้วย `Promise.all` และมี `AbortController` ยกเลิก request ใน cleanup (ตอน dev จะเห็น GET 2 รอบเพราะ StrictMode อันแรกถูก abort เป็นเรื่องปกติ)
3. ระหว่างโหลด `AppLayout` จะโชว์ "กำลังโหลด..." ถ้าโหลดไม่ได้จะโชว์ `ErrorMessage` (เช่น ลืมเปิด json-server จะได้ `Failed to fetch`) โหลดเสร็จแล้วถึงแสดง `<Outlet />`
4. ข้อมูลกลางเก็บใน `useReducer(gardenReducer)` แล้วส่งผ่าน Context ทุกหน้าเรียกใช้ด้วย `useGarden()` การตั้งค่าแจ้งเตือนถูกเซฟลง localStorage ด้วย `useEffect`
5. หน้ารายละเอียด หน้าแก้ไข และแท็บการเติบโต ใช้ `useParams()` อ่าน `id` แล้วดึงข้อมูลใน `useEffect` ที่มี `[id]` เป็น dependency แยกเป็น 3 สถานะ loading / error / data
6. การเพิ่ม แก้ไข ลบ ทำแบบรอ server ก่อน (pessimistic): ฟอร์มเรียก `onSave(data)` → หน้าเรียก API (POST / PUT / DELETE) → server ตอบ OK แล้วค่อย `dispatch` หรือ `setState` → `navigate()` ไปหน้าถัดไป ถ้า request ไม่สำเร็จจะ `alert` บอกสาเหตุ และข้อมูลเดิมยังอยู่
7. ก่อนลบทุกครั้งจะถาม `confirm()` และปุ่มจะถูกปิด (`disabled`) ระหว่างรอ server กันกดซ้ำ
8. `getWaterInfo()` หาวันรดน้ำล่าสุดของต้นไม้ แล้วบวกจำนวนวัน `waterEvery` ได้เป็นวันที่ต้องรดครั้งต่อไป ถ้ายังไม่เคยรด จะนับจากวันที่ปลูก
9. `useReminders()` วนทุกต้นแล้วแบ่งกลุ่มเป็น เลยกำหนด / วันนี้ / ใกล้ถึง / เลื่อนไว้ ใช้ในเมนู แถบเหลือง และหน้าแจ้งเตือน
10. ฟอร์มเป็น controlled form ใน `onSubmit` เรียก `e.preventDefault()` แล้วตรวจข้อมูล ถ้าผิดจะโชว์ข้อความ error ใต้ช่องนั้นและไม่ส่งไป server

## Requirement กับไฟล์ที่ใช้

| Requirement | อยู่ที่ไหน |
| --- | --- |
| Vite + React + TypeScript (strict) | `tsconfig.app.json` (`"strict": true`) |
| React Router | Declarative mode: `<BrowserRouter>` ใน `src/main.tsx`, `<Routes>` / `<Route>` ใน `src/App.tsx` |
| json-server REST backend | `db.json`, `src/api/client.ts` (`request<T>()` เช็ก `res.ok`), `src/api/plantApi.ts` (1 ฟังก์ชันต่อ 1 endpoint) |
| CSS Modules | ไฟล์ `*.module.css` ทุก component และ `src/styles/ui.module.css`, inline style เฉพาะค่าที่คำนวณ (หลอดน้ำ, กราฟ) |
| Typed props / state / events / API data | `src/types/plant.ts` (`PlantInput = Omit<Plant, "id">`), `interface XxxProps` ทุก component, `React.ChangeEvent`, `React.SubmitEvent`, `request<T>()` |
| useState + event handlers | `PlantListPage` (ค้นหา), `PlantForm`, `WaterForm`, `GrowthForm`, `WaterNowButton`, `handleDelete` ในหน้าต่าง ๆ |
| useEffect / useRef / custom hook | `GardenProvider` และหน้า detail / edit / growth (useEffect ดึงข้อมูล + AbortController), `PlantForm` (useRef โฟกัสช่องชื่อ), `AppHeader` (useEffect เปลี่ยน title), `hooks/useGarden.ts`, `hooks/useReminders.ts` |
| Controlled form + validation message | `PlantForm`, `WaterForm`, `GrowthForm` |
| Nested layout, NavLink, dynamic `:id` | `AppLayout` + `Outlet`, `PlantDetailPage` (แท็บ NavLink + `Outlet`), `plants/:id`, `useParams()` |
| useNavigate / useSearchParams / Navigate | `navigate()` หลังเพิ่ม แก้ไข ลบ, ปุ่มย้อนกลับ `navigate(-1)`, ตัวกรองประเภท `?type=` ใน `PlantListPage`, redirect ด้วย `<Navigate replace />` |
| CRUD ผ่าน REST API | plants ครบ CRUD (GET / POST / PUT / DELETE), waterings และ growths ใช้ GET / POST / DELETE |
| Global state ด้วย useReducer + Context | `src/context/gardenReducer.ts`, `src/context/GardenProvider.tsx`, `src/hooks/useGarden.ts` |
| loading / error | `AppLayout`, `PlantDetailPage`, `PlantFormPage`, `GrowthPage` และ `src/components/ui/ErrorMessage.tsx` |

> หมายเหตุ: ไม่ได้ใช้ loader / action / `<Form>` / errorElement เพราะเป็นของ Data mode (`createBrowserRouter`) โปรเจกต์นี้ใช้ Declarative mode ตามสไลด์ Week 6 – 7 จึงโหลดข้อมูลด้วย `useEffect` + `AbortController` ส่งฟอร์มด้วย `onSubmit` + `useNavigate` และแสดง error ด้วย component `ErrorMessage` แทน

## หมายเหตุเรื่องข้อมูล

- ข้อมูลมี 3 ตาราง: `plants`, `waterings` และ `growths` สองตารางหลังผูกกับต้นไม้ผ่าน `plantId`
- ลบต้นไม้แล้ว ประวัติรดน้ำและรูปการเติบโตของต้นนั้นจะถูกลบไปด้วย (`?_dependent=waterings&_dependent=growths`)
- id ของข้อมูลตัวอย่างเป็นตัวหนังสือ เช่น `"monstera"` เพราะ json-server v1 แปลงตัวเลขใน query string เป็น number ทำให้ `?plantId=1` หาไม่เจอ ส่วน id ที่ json-server สร้างเองเป็นตัวหนังสือสุ่มอยู่แล้ว จึงไม่มีปัญหา
- วันที่ในข้อมูลตัวอย่างตั้งไว้รอบวันที่ 7 ธ.ค. 2569 ถ้าเปิดวันอื่น ต้นไม้จะขึ้นเลยกำหนดเกือบหมด ให้กด "รดน้ำแล้ว" ก่อนนำเสนอ หรือแก้วันที่ใน `db.json`
