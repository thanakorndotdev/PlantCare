import { NO_IMAGE } from "../../data/plantOptions";

interface PlantImageProps {
  src: string;
  alt: string;
  className?: string;
}

// ถ้าไม่ได้ใส่รูป หรือลิงก์รูปเสีย ให้โชว์รูปกระถางเปล่าแทน
export default function PlantImage({ src, alt, className }: PlantImageProps) {
  function handleError(e: React.SyntheticEvent<HTMLImageElement>) {
    // เช็กก่อน กันวนลูปถ้ารูปสำรองโหลดไม่ได้อีก
    if (!e.currentTarget.src.endsWith(NO_IMAGE)) {
      e.currentTarget.src = NO_IMAGE;
    }
  }

  return <img src={src || NO_IMAGE} alt={alt} className={className} onError={handleError} />;
}
