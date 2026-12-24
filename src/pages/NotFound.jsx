import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// หน้า 404: แสดงเมื่อ URL ไม่ตรงกับ route ไหนเลย (path="*" ใน App.jsx)
// ใช้เลย์เอาต์เดียวกับ "ไม่พบ asset นี้" ใน AssetDetail
export default function NotFound({
  title = "ไม่พบหน้านี้", 
  description = "หน้าที่คุณหาอยู่อาจอยู่ระหว่างปรับปรุง โปรดลองใหม่ภายหลัง", 
  buttonLabel = "กลับหน้าหลัก"}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-center">
      <h1 className="mb-4 font-display text-3xl font-bold">{title}</h1>
      <p className="mb-8 text-muted-foreground">
        {description}
      </p>
      <Button asChild>
        <Link to="/">{buttonLabel}</Link>
      </Button>
    </section>
  );
}

