import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import GardenProvider from "./context/GardenProvider";
import GrowthPage from "./pages/GrowthPage";
import NotFoundPage from "./pages/NotFoundPage";
import PlantDetailPage from "./pages/PlantDetailPage";
import PlantFormPage from "./pages/PlantFormPage";
import PlantListPage from "./pages/PlantListPage";
import ReminderPage from "./pages/ReminderPage";
import WaterHistoryPage from "./pages/WaterHistoryPage";

// /                     -> ไปที่ /plants
// /plants               รายการต้นไม้ทั้งหมด (กรองประเภทด้วย ?type=)
// /plants/new           เพิ่มต้นไม้
// /plants/:id           -> ไปที่ /plants/:id/water
// /plants/:id/water     รายละเอียดต้นไม้ + ประวัติรดน้ำ
// /plants/:id/growth    รายละเอียดต้นไม้ + รูปการเติบโต
// /plants/:id/edit      แก้ไขต้นไม้
// /reminders            แจ้งเตือน + ตั้งค่า
// *                     ไม่พบหน้า
export default function App() {
  return (
    // GardenProvider อยู่นอก Routes ทุกหน้าเลยใช้ข้อมูลต้นไม้ชุดเดียวกันได้
    <GardenProvider>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/plants" replace />} />

          <Route path="plants">
            <Route index element={<PlantListPage />} />
            {/* หน้าเพิ่มกับหน้าแก้ไขใช้ component เดียวกัน ใส่ key ต่างกันให้ React สร้างหน้าใหม่ทุกครั้งที่สลับไปมา
                ไม่งั้นค่าในฟอร์มจะค้างมาจากหน้าเดิม */}
            <Route path="new" element={<PlantFormPage key="new" />} />
            <Route path=":id" element={<PlantDetailPage />}>
              <Route index element={<Navigate to="water" replace />} />
              <Route path="water" element={<WaterHistoryPage />} />
              <Route path="growth" element={<GrowthPage />} />
            </Route>
            <Route path=":id/edit" element={<PlantFormPage key="edit" />} />
          </Route>

          <Route path="reminders" element={<ReminderPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </GardenProvider>
  );
}
