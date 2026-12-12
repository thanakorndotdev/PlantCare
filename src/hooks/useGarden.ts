import { useContext } from "react";
import { GardenContext } from "../context/gardenContext";

export default function useGarden() {
  const garden = useContext(GardenContext);
  if (!garden) {
    throw new Error("useGarden() ต้องเรียกใช้ข้างใน <GardenProvider>");
  }
  return garden;
}
