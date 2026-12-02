import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, User, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Articles", link: "/articles" },
];

export default function Nav() {
  // ยังไม่มีระบบสมาชิกจริง: true = login แล้ว (โชว์ Avatar), false = ยังไม่ login
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-xl border bg-background/70 px-5 py-3 backdrop-blur-md">
        {/* โลโก้ */}
        <Link to="/" className="font-display text-lg tracking-tight">
          re:render
        </Link>

        {/* ลิงก์หลัก (จอใหญ่) */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.link}
                end={item.link === "/"}
                className={({ isActive }) =>
                  `text-sm transition-colors hover:text-foreground ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* ฝั่งขวา: ปุ่ม login หรือ avatar */}
        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Avatar className="size-9">
                  <AvatarImage src="https://i.pravatar.cc/100?img=47" alt="Your profile" />
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem><User /> Profile</DropdownMenuItem>
                <DropdownMenuItem><Settings /> Account Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setIsLoggedIn(false)}>
                  <LogOut /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" size="sm" onClick={() => setIsLoggedIn(true)}>
                Log in
              </Button>
              <Button size="sm" onClick={() => setIsLoggedIn(true)}>
                Sign up
              </Button>
            </div>
          )}

          {/* เมนูมือถือ */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="font-display">re:render</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {navLinks.map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link to={item.link} className="rounded-md px-2 py-3 text-lg hover:bg-accent">
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
              </div>
              {!isLoggedIn && (
                <div className="mt-auto flex flex-col gap-2 p-4">
                  <Button variant="outline" onClick={() => setIsLoggedIn(true)}>Log in</Button>
                  <Button onClick={() => setIsLoggedIn(true)}>Sign up</Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
