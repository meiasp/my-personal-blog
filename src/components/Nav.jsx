import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// เมนูหลัก: ตอนนี้มีหน้าเดียว ลิงก์อื่นใส่ "#" ไว้ก่อน พอมีหน้าจริงค่อยเปลี่ยน
const navLinks = [
  { name: "Home", link: "/" },
  { name: "About", link: "#" },
  { name: "Articles", link: "#" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-xl border bg-background/70 px-5 py-3 backdrop-blur-md">
        {/* โลโก้ */}
        <Link to="/" className="font-display text-lg tracking-tight">
          re:render
        </Link>

        {/* ลิงก์หลัก */}
        <ul className="flex items-center gap-6">
          {navLinks.map((item) => (
            <li key={item.name}>
              <Link
                to={item.link}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* ปุ่ม (ยังไม่มีระบบสมาชิก กดแล้วยังไม่ทำอะไร) */}
        <div className="hidden items-center gap-2 sm:flex">
          <Button variant="ghost" size="sm">Log in</Button>
          <Button size="sm">Sign up</Button>
        </div>
      </nav>
    </header>
  );
}
