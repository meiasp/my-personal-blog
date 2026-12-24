import { Link } from "react-router-dom";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// รูปด้านขวา (ใช้งานของตัวเองได้เลย)
const loginImage =
  "https://cdnb.artstation.com/p/assets/images/images/104/512/159/large/smolmeiji-background.jpg?1796201597";

// หน้าเข้าสู่ระบบ: เต็มจอ ไม่มี Nav/Footer (อยู่นอก Layout ใน App.jsx)
export default function Login() {
  return (
    // min-h-screen = สูงเต็มจอ / จอใหญ่แบ่งซ้ายขวาครึ่งต่อครึ่ง
    <main className="grid min-h-screen md:grid-cols-2">

      {/* ===== ซ้าย: ฟอร์ม ===== */}
      <section className="flex flex-col px-8 py-8 md:px-16">
        {/* แถวบน: ลิงก์กลับหน้าหลัก (เพราะหน้านี้ไม่มี Nav) */}
        <Link
          to="/"
          className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          <span className="font-display font-bold text-foreground">Brushbox</span>
        </Link>

        {/* ฟอร์มอยู่กลางแนวตั้ง (my-auto) และกว้างไม่เกิน max-w-sm */}
        <div className="mx-auto my-auto w-full max-w-sm py-12">
          <h1 className="mb-2 text-center font-display text-3xl font-bold">เข้าสู่ระบบ</h1>
          <p className="mb-8 text-center text-muted-foreground">
            เข้าสู่ระบบเพื่อแสดงความคิดเห็นและกดถูกใจผลงาน
          </p>

          {/* ช่องอีเมล: ไอคอนลอยอยู่ซ้ายในช่อง (แบบเดียวกับช่องค้นหา) */}
          <div className="relative mb-4">
            <Mail className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="email" placeholder="อีเมล" className="h-12 bg-muted pl-11" />
          </div>

          {/* ช่องรหัสผ่าน */}
          <div className="relative mb-6">
            <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="password" placeholder="รหัสผ่าน" className="h-12 bg-muted pl-11" />
          </div>

          {/* ปุ่ม (ยังไม่ได้เชื่อมระบบจริง) */}
          <Button size="lg" className="h-12 w-full text-base">เข้าสู่ระบบ</Button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            ยังไม่มีบัญชี?{" "}
            <Link to="/signup" className="font-medium text-primary-strong hover:underline">
              สมัครสมาชิก
            </Link>
          </p>
        </div>
      </section>

      {/* ===== ขวา: รูปเต็มครึ่งจอ (ซ่อนบนมือถือ) ===== */}
      <section className="hidden bg-primary-soft md:block">
        <img src={loginImage} alt="" className="size-full object-cover" />
      </section>
    </main>
  );
}
