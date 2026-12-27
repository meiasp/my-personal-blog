import { Link, NavLink, Outlet, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import { FileText, Tags, UserRound, Bell, KeyRound, ArrowLeft, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const adminLinks = [
  { name: "บทความ", link: "/admin/articles", icon: FileText },
  { name: "หมวดหมู่", link: "/admin/categories", icon: Tags },
  { name: "โปรไฟล์", link: "/admin/profile", icon: UserRound },
  { name: "การแจ้งเตือน", link: "/admin/notifications", icon: Bell },
  { name: "เปลี่ยนรหัสผ่าน", link: "/admin/reset-password", icon: KeyRound },
];

function AdminNavLinks({ onNavigate }) {
  return (
    <nav className="flex flex-col gap-1">
      {adminLinks.map((item) => {
        const Icon = item.icon; // ตัวแปรที่เป็น component ต้องขึ้นต้นด้วยตัวใหญ่
        return (
          <NavLink
            key={item.link}
            to={item.link}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                isActive
                  ? "bg-accent font-medium text-primary-strong"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )
            }
          >
            <Icon className="size-4" />{item.name}
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function AdminLayout() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  //mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  if( !currentUser || currentUser.role !== "admin"){
    return <Navigate to="/"/>;
  } //if not login or user is not admin, they cant get in

  function handleLogout() {
    localStorage.removeItem("currentUser");
    navigate("/");
  }

  const name = currentUser?.name || "Admin";

  // const 2 component section then use in return
  const brand = (
    <Link to="/admin" className="flex items-center gap-2">
      <span className="font-display text-lg font-bold">Brushbox</span>
      <Badge className="border-transparent bg-accent text-primary-strong">Admin</Badge>
    </Link>
  );
  const sidebarFooter = (
    <div className="flex flex-col gap-1 border-t pt-4">
      <div className="mb-2 flex items-center gap-3 px-3">
        <Avatar className="size-9">
          <AvatarImage src={currentUser?.avatar} alt={name} className="object-cover" />
          <AvatarFallback className="bg-accent text-sm text-primary-strong">
            {name[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{currentUser?.email}</p>
        </div>
      </div>
      <Button variant="ghost" className="justify-start gap-3 text-muted-foreground" asChild>
        <Link to="/">
          <ArrowLeft /> กลับหน้าเว็บ
        </Link>
      </Button>
      <Button variant="ghost" className="justify-start gap-3 text-muted-foreground" onClick={handleLogout}>
        <LogOut /> ออกจากระบบ
      </Button>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-muted/40">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 border-r bg-background p-4 md:flex">
        <div className="px-3 pt-2">{brand}</div>
        <AdminNavLinks />
        <div className="mt-auto">{sidebarFooter}</div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* mobile only keyword: md:hidden */}
        <header className="sticky top-0 z-40 flex items-center justify-between border-b bg-background/80 px-4 py-3 backdrop-blur-md md:hidden">
          {brand}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="เปิดเมนู">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <SheetHeader>
                <SheetTitle>{brand}</SheetTitle>
                <SheetDescription className="sr-only">เมนูผู้ดูแล</SheetDescription>
              </SheetHeader>
              <div className="flex flex-1 flex-col gap-6 px-4 pb-4">
                <AdminNavLinks onNavigate={() => setIsMenuOpen(false)} />
                <div className="mt-auto">{sidebarFooter}</div>
              </div>
            </SheetContent>
          </Sheet>
        </header>

        <main className="mx-auto max-w-5xl px-6 py-8 md:px-10 md:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
