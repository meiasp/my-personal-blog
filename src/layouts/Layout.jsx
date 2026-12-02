import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FlowerCursor from "@/components/FlowerCursor";

export default function Layout() {
  const { pathname } = useLocation();

  // เปลี่ยนหน้าแล้วเลื่อนกลับขึ้นบนสุด
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <FlowerCursor />
      <Nav />
      <main>
        <Outlet /> {/* ตรงนี้จะเปลี่ยนไปตามหน้าที่เปิด */}
      </main>
      <Footer />
    </>
  );
}
