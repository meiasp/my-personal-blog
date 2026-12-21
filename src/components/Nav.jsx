import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "Explore Assets", link: "/explore/assets" },
  { name: "Explore Articles", link: "/explore/articles" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-xl border bg-background/70 px-5 py-3 backdrop-blur-md">
        {/* โลโก้ */}
        <Link to="/" className="font-display font-bold text-lg tracking-tight">
          Brushbox
        </Link>

        {/* ลิงก์หลัก: แสดงเฉพาะจอใหญ่ (md ขึ้นไป) */}
        <ul className="hidden items-center gap-10 md:flex">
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

        {/* ปุ่ม: แสดงเฉพาะจอใหญ่ (ยังไม่มีระบบสมาชิก กดแล้วยังไม่ทำอะไร) */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" className="h-10 px-4">Login</Button>
          <Button className="h-10 px-4">Sign Up</Button>
        </div>

        {/* เมนู 3 ขีด: แสดงเฉพาะจอเล็ก (md:hidden = ซ่อนตอนจอใหญ่) */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="เปิดเมนู">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>

          {/* เมนูที่เลื่อนออกมาจากด้านขวา */}
          <SheetContent>
            <SheetHeader>
              <SheetTitle className="font-display text-lg">Brushbox</SheetTitle>
              <SheetDescription className="sr-only">เมนูหลัก</SheetDescription>
            </SheetHeader>

            {/* ลิงก์: กดแล้วปิดเมนูให้อัตโนมัติ (SheetClose) */}
            <div className="flex flex-col gap-1 px-4">
              {navLinks.map((item) => (
                <SheetClose asChild key={item.name}>
                  <Link to={item.link} className="rounded-md px-3 py-3 text-base hover:bg-accent">
                    {item.name}
                  </Link>
                </SheetClose>
              ))}
            </div>

            {/* ปุ่มอยู่ล่างสุดของเมนู */}
            <div className="mt-auto flex flex-col gap-2 p-4">
              <Button variant="outline" className="h-11">Login</Button>
              <Button className="h-11">Sign Up</Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
