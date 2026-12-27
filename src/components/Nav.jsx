import { Link, useNavigate } from "react-router-dom";
import { Menu, ChevronDown, UserRound, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "Explore Assets", link: "/explore/assets" },
  { name: "Explore Articles", link: "/explore/articles" },
];

function CurrentUserLabel({ name }) {
  return (
    <div className="flex items-center gap-2">
      <Avatar className="size-8">
        <AvatarFallback className="bg-accent text-sm font-medium text-primary-strong">
          {name[0].toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium">{name}</span>
    </div>
  );
}

export default function Nav() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );
  const navigate = useNavigate();
  // เปิด/ปิดเมนูมือถือ (คุมเองด้วย state แบบเดียวกับ AdminLayout)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    closeMenu();
    navigate("/");
  }
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-xl border bg-background/70 px-5 py-3 backdrop-blur-md">
        <Link to="/" className="font-display font-bold text-lg tracking-tight">
          Brushbox
        </Link>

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

        {/* ปุ่มด้านขวา (จอใหญ่): ล็อกอินแล้ว → ชื่อ + Logout / ยังไม่ล็อกอิน → Login + Sign Up */}
        <div className="hidden items-center gap-2 md:flex">
          {currentUser ? (
            // เมนูผู้ใช้: กดที่ชื่อแล้วเมนูเด้งลงมา
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-10 gap-2 px-2">
                  <CurrentUserLabel name={currentUser.name} />
                  <ChevronDown className="text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>

              {/* align="end" = ชิดขวาให้ตรงกับปุ่ม */}
              <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
                {/* หัวเมนู: ชื่อ + อีเมล */}
                <DropdownMenuLabel className="font-normal">
                  <p className="font-medium">{currentUser.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                {/* ไปหน้าโปรไฟล์ */}
                <DropdownMenuItem asChild className="rounded-lg py-2">
                  <Link to="/profile">
                    <UserRound /> โปรไฟล์ของฉัน
                  </Link>
                </DropdownMenuItem>

                {/* ไปหน้าตั้งค่า (ยังไม่ได้เพิ่ม route) */}
                <DropdownMenuItem asChild className="rounded-lg py-2">
                  <Link to="/settings">
                    <Settings /> ตั้งค่า
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />

                {/* onSelect = ตอนกดเลือกเมนูนี้ */}
                <DropdownMenuItem onSelect={handleLogout} className="rounded-lg py-2">
                  <LogOut /> ออกจากระบบ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" className="h-10 px-4" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button className="h-10 px-4" asChild>
                <Link to="/signup">Sign Up</Link>
              </Button>
            </>
          )}
        </div>
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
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

            {/* ลิงก์: กดแล้ว closeMenu → isMenuOpen = false → เมนูปิด */}
            <div className="flex flex-col gap-1 px-4">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  onClick={closeMenu}
                  className="rounded-md px-3 py-3 text-base hover:bg-accent"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* ปุ่มอยู่ล่างสุดของเมนู */}
            {currentUser ? (
              <div className="mt-auto flex flex-col gap-3 p-4">
                <CurrentUserLabel name={currentUser.name} />
                {/* handleLogout ปิดเมนูให้ด้วย */}
                <Button variant="outline" className="h-11" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="mt-auto flex flex-col gap-2 p-4">
                <Button variant="outline" className="h-11" asChild>
                  <Link to="/login" onClick={closeMenu}>Login</Link>
                </Button>
                <Button className="h-11" asChild>
                  <Link to="/signup" onClick={closeMenu}>Sign Up</Link>
                </Button>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
