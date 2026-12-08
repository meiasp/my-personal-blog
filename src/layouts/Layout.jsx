import { Outlet } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FlowerCursor from "@/components/FlowerCursor";

export default function Layout() {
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
