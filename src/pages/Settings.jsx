import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import ProfileInfoCard from "@/components/ProfileInfoCard";
import ChangePasswordCard from "@/components/ChangePasswordCard";

// หน้าตั้งค่า: การ์ดข้อมูลโปรไฟล์ กับ การ์ดเปลี่ยนรหัสผ่าน ย้ายไปเป็น component แล้ว
// (src/components/) เพื่อให้หน้า Admin ใช้ตัวเดียวกันได้ โค้ด logic เหมือนเดิมทุกอย่าง
export default function Settings() {
  // เก็บ user ใน state เพื่อให้การ์ดรูปโปรไฟล์อัปเดตชื่อทันทีหลังบันทึก
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("currentUser")));

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <section className="mx-auto max-w-2xl px-6 pt-8 pb-20">
      <h1 className="mb-2 font-display text-3xl font-bold md:text-4xl">ตั้งค่า</h1>
      <p className="mb-8 text-muted-foreground">แก้ไขรูป ข้อมูลโปรไฟล์ และรหัสผ่านของคุณ</p>

      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>รูปโปรไฟล์</CardTitle>
            <CardDescription>รองรับไฟล์รูปภาพ ขนาดไม่เกิน 1 MB</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-5">
            <Avatar className="size-20">
              <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
              <AvatarFallback className="bg-accent text-2xl font-medium text-primary-strong">
                {user.name[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div>
              <p className="font-medium">{user.name}</p>
              <p className="mb-3 text-sm text-muted-foreground">{user.email}</p>

              {/* ปุ่มเปลี่ยนรูป: <label> ห่อ input ไฟล์ที่ซ่อนอยู่ กดที่ปุ่ม = เปิดหน้าต่างเลือกไฟล์ */}
              {/* TODO Step 4: ใส่ onChange ที่ input เพื่ออ่านไฟล์ */}
              <Button variant="outline" size="sm" asChild>
                <label className="cursor-pointer">
                  <Camera /> เปลี่ยนรูป
                  <input type="file" accept="image/*" className="hidden" />
                </label>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* onSaved = พอบันทึกแล้ว ส่ง user ใหม่กลับมา → setUser → การ์ดรูปด้านบนเปลี่ยนชื่อตาม */}
        <ProfileInfoCard onSaved={setUser} />
        <ChangePasswordCard />
      </div>
    </section>
  );
}
