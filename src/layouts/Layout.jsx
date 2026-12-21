import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FlowerCursor from "@/components/FlowerCursor";

export default function Layout() {
  // อ่านว่าตอนนี้อยู่หน้าไหน เช่น "/" หรือ "/explore/assets"
  const { pathname } = useLocation();

  // เปลี่ยนหน้าแล้วเลื่อนกลับขึ้นบนสุด (ไม่งั้นกดการ์ดท้ายหน้า หน้าใหม่จะเปิดค้างกลางหน้า)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <FlowerCursor />
      <Nav />
      <main className={pathname === "/" ? "" : "pt-24"}>
        <Outlet /> {/* ตรงนี้จะเปลี่ยนไปตามหน้าที่เปิด */}
      </main>
      <Footer />
    </>
  );
}
