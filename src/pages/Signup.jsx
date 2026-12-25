import { User, Mail, Lock, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

const signupImage =
  "https://cdnb.artstation.com/p/assets/images/images/104/512/159/large/smolmeiji-background.jpg?1796201597";

export default function Signup() {
  const navigate = useNavigate();

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const role = email === "admin@brushbox.com" ? "admin" : "user";
  const account = {name, email, password, role};
  
  function handleSubmit(e){
    e.preventDefault();
    if(!name || !email || !password || !confirmPassword){
      toast.error("กรุณากรอกข้อมูลให้ครบ")
      return;
    }
    if(password.length < 8){
      toast.error("รหัสผ่านสั้นเกินไป")
      return;
    }
    if(confirmPassword !== password){
      toast.error("กรอกรหัสผ่านไม่ตรงกัน")
      return;
    }

    localStorage.setItem("account", JSON.stringify(account))
    toast.success("สมัครสมาชิกสำเร็จ")
    navigate("/login")
  }
  return (
    <main className="grid min-h-screen md:grid-cols-2">

      <section className="flex flex-col px-8 py-8 md:px-16">
        <Link to="/" className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" />
          <span className="font-display font-bold text-foreground">Brushbox</span>
        </Link>

        <form className="mx-auto my-auto w-full max-w-sm py-12" onSubmit={handleSubmit}>
          <h1 className="mb-2 text-center font-display text-3xl font-bold">สมัครสมาชิก</h1>
          <p className="mb-8 text-center text-muted-foreground">
            สร้างบัญชีเพื่อแสดงความคิดเห็นและเก็บผลงานที่ชอบ
          </p>

          <div className="relative mb-4">
            <User className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="text" placeholder="ชื่อที่แสดง" className="h-12 bg-muted pl-11"
            value={name}
            onChange={(e)=> setName(e.target.value)} />
          </div>

          <div className="relative mb-4">
            <Mail className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="email" placeholder="อีเมล" className="h-12 bg-muted pl-11" 
            value={email}
            onChange={(e)=> setEmail(e.target.value)}/>
          </div>

          {/* ช่องรหัสผ่าน */}
          <div className="relative mb-4">
            <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="password" placeholder="รหัสผ่าน" className="h-12 bg-muted pl-11" 
            value={password}
            onChange={(e)=>setPassword(e.target.value)}/>
          </div>

          {/* ช่องยืนยันรหัสผ่าน */}
          <div className="relative mb-6">
            <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="password" placeholder="ยืนยันรหัสผ่าน" className="h-12 bg-muted pl-11" 
            value={confirmPassword}
            onChange={(e)=>setConfirmPassword(e.target.value)}/>
          </div>

          {/* ปุ่ม (ยังไม่ได้เชื่อมระบบจริง) */}
          <Button type="submit" size="lg" className="h-12 w-full text-base">สมัครสมาชิก</Button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            มีบัญชีอยู่แล้ว?{" "}
            <Link to="/login" className="font-medium text-primary-strong hover:underline">
              เข้าสู่ระบบ
            </Link>
          </p>
        </form>
      </section>

      {/* ===== ขวา: รูปเต็มครึ่งจอ (ซ่อนบนมือถือ) ===== */}
      <section className="hidden bg-primary-soft md:block">
        <img src={signupImage} alt="" className="size-full object-cover" />
      </section>
    </main>
  );
}
