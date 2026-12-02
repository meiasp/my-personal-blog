import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Articles", link: "/articles" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault(); // กันไม่ให้หน้าเว็บรีโหลดตอนกดส่งฟอร์ม
    if (email) setSubscribed(true); // ยังไม่มีหลังบ้าน แค่โชว์ข้อความขอบคุณ
  }

  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-12">
        {/* แบรนด์ */}
        <div className="md:col-span-4">
          <p className="mb-4 font-display text-2xl">RE:RENDER</p>
          <p className="max-w-xs text-sm text-muted-foreground">
            A space for artists to learn, share, and grow together.
          </p>
        </div>

        {/* ลิงก์ */}
        <div className="md:col-span-2">
          <p className="mb-4 text-sm font-medium">Navigate</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {footerLinks.map((item) => (
              <li key={item.name}>
                <Link to={item.link} className="hover:text-foreground">{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* About */}
        <div className="md:col-span-2">
          <p className="mb-4 text-sm font-medium">About re:render</p>
          <p className="text-sm text-muted-foreground">
            Run by artists, for artists.{" "}
            <Link to="/about" className="underline underline-offset-4 hover:text-foreground">
              Our story
            </Link>
          </p>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-4">
          <p className="mb-4 text-sm font-medium">Newsletter</p>
          {subscribed ? (
            <p className="text-sm text-muted-foreground">Thanks! You're on the list.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit">Subscribe</Button>
            </form>
          )}
        </div>
      </div>

      {/* แถบล่าง */}
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} re:render. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
