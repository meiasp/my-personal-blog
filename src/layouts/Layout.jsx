import { Outlet, useLocation } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FlowerCursor from "@/components/FlowerCursor";

export default function Layout() {
  // อ่านว่าตอนนี้อยู่หน้าไหน เช่น "/" หรือ "/explore/assets"
  const { pathname } = useLocation();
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
