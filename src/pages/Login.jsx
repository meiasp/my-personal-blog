import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

const loginImage =
  "https://cdnb.artstation.com/p/assets/images/images/104/512/159/large/smolmeiji-background.jpg?1796201597";

export default function Login() {
  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password, setPassword] = useState("");
  function handleSubmit(e){
    e.preventDefault();
    if(!email || !password){
      toast.error("กรุณากรอกข้อมูลให้ครบ")
      return;
    }
    const account = JSON.parse(localStorage.getItem("account"))

    if(!account || account.email !== email || account.password !== password){
      toast.error("อีเมลหรือรหัสผ่านไม่ถูกต้อง")
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ name: account.name, email: account.email, role: account.role }))
    toast.success("เข้าสู่ระบบสำเร็จ")
    navigate("/");
  }
  return (
    <main className="grid min-h-screen md:grid-cols-2">

      {/* ===== ซ้าย: ฟอร์ม ===== */}
      <section className="flex flex-col px-8 py-8 md:px-16">
        <Link
          to="/"
          className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          <span className="font-display font-bold text-foreground">Brushbox</span>
        </Link>
        <form onSubmit={handleSubmit} className="mx-auto my-auto w-full max-w-sm py-12">
          <h1 className="mb-2 text-center font-display text-3xl font-bold">เข้าสู่ระบบ</h1>
          <p className="mb-8 text-center text-muted-foreground">
            เข้าสู่ระบบเพื่อแสดงความคิดเห็นและกดถูกใจผลงาน
          </p>

          <div className="relative mb-4">
            <Mail className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="email" placeholder="อีเมล" className="h-12 bg-muted pl-11" 
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          <div className="relative mb-6">
            <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="password" placeholder="รหัสผ่าน" className="h-12 bg-muted pl-11" 
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" size="lg" className="h-12 w-full text-base">เข้าสู่ระบบ</Button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            ยังไม่มีบัญชี?{" "}
            <Link to="/signup" className="font-medium text-primary-strong hover:underline">
              สมัครสมาชิก
            </Link>
          </p>
        </form>
      </section>

      <section className="hidden bg-primary-soft md:block">
        <img src={loginImage} alt="" className="size-full object-cover" />
      </section>
    </main>
  );
}
