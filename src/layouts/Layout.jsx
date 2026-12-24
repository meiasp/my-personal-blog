import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FlowerCursor from "@/components/FlowerCursor";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <FlowerCursor />
      <Nav />
      <main className={pathname === "/" ? "" : "pt-24"}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
