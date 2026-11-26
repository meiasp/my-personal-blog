import { useState } from "react";

const mainLinks = [
    { name: "Home", link: "/" },
    { name: "Build Logs", link: "/build-logs" },
    { name: "My Learning", link: "/my-learning" },
    { name: "Gallery", link: "/gallery" },
  ];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-4 right-4 z-50 w-[calc(100%-2rem)] max-w-xl">
      <div className="overflow-hidden rounded-sm bg-[#2b2824]/85 text-[#f6f2e5] backdrop-blur-md shadow-lg">
        {/* แถบบน */}
        <div className="flex items-center justify-between px-6 py-4">
          <a href="/" className="font-display text-2xl tracking-tight">
            meiasp
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="font-display text-xl uppercase tracking-tight hover:opacity-70 transition"
            aria-expanded={open}
          >
            {open ? "Close" : "Open"}
          </button>
        </div>

        {/* เมนูที่ขยายลงมา */}
        <div
          className={`grid transition-all duration-500 ease-in-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex justify-between gap-6 border-t border-white/10 px-6 pb-8 pt-6">
              {/* ฝั่งซ้าย: ลิงก์หลัก */}
              <div className="flex flex-col justify-end gap-3">
                {mainLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.link}
                    className="font-display text-3xl uppercase tracking-tight hover:opacity-60 transition"
                  >
                    {item.name}
                  </a>
                ))}
                <a
                  href="mailto:normei210@gmail.com"
                  className="mt-4 text-sm font-medium opacity-80 hover:opacity-100"
                >
                  normei210@gmail.com
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}