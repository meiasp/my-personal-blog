import { Camera, UserRound, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function Settings() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const account = JSON.parse(localStorage.getItem("account"));

  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  if (!user) {
    return <Navigate to="/login" />;
  }

  function handleSaveInfo(e) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    const newAccount = { ...account, name, bio };
    const newUser = { ...user, name, bio };
    localStorage.setItem("account", JSON.stringify(newAccount));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    toast.success("บันทึกข้อมูลแล้ว");
  }

  function handleCheckPassword(e) {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      toast.error("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    if (currentPassword !== account.password) {
      toast.error("รหัสผ่านไม่ถูกต้อง");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("รหัสผ่านใหม่สั้นเกินไป");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast.error("กรอกรหัสผ่านไม่ตรงกัน");
      return;
    }
    setIsConfirmOpen(true);
  }

  // ทำงานตอนกด "ยืนยัน" ในกล่อง dialog เท่านั้น (เช็คผ่านมาแล้วจาก handleCheckPassword)
  function handleConfirmPassword() {
    // 1. บันทึกรหัสใหม่: copy account เดิมทั้งหมด แล้วเปลี่ยนแค่ password
    //    (บันทึกที่ account อย่างเดียว เพราะ currentUser ไม่ได้เก็บรหัสผ่าน)
    const newAccount = { ...account, password: newPassword };
    localStorage.setItem("account", JSON.stringify(newAccount));

    // 2. ล้างช่องกรอกทั้ง 3 ช่อง ให้กลับเป็นว่าง
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");

    // 3. ปิด dialog + แจ้งผล
    setIsConfirmOpen(false);
    toast.success("เปลี่ยนรหัสผ่านแล้ว");
  }

  return (
    <section className="mx-auto max-w-2xl px-6 pt-8 pb-20">
      <h1 className="mb-2 font-display text-3xl font-bold md:text-4xl">
        ตั้งค่า
      </h1>
      <p className="mb-8 text-muted-foreground">
        แก้ไขรูป ข้อมูลโปรไฟล์ และรหัสผ่านของคุณ
      </p>

      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>รูปโปรไฟล์</CardTitle>
            <CardDescription>รองรับไฟล์รูปภาพ ขนาดไม่เกิน 1 MB</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-5">
            <Avatar className="size-20">
              <AvatarImage
                src={user.avatar}
                alt={user.name}
                className="object-cover"
              />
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

        <form onSubmit={handleSaveInfo}>
          <Card>
            <CardHeader>
              <CardTitle>ข้อมูลโปรไฟล์</CardTitle>
              <CardDescription>
                ชื่อและไบโอจะแสดงในหน้าโปรไฟล์ของคุณ
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">ชื่อที่แสดง</span>
                <div className="relative">
                  <UserRound className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="ชื่อที่แสดง"
                    className="h-12 bg-muted pl-11"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">ไบโอ</span>
                <textarea
                  rows={4}
                  maxLength={160}
                  placeholder="เล่าเกี่ยวกับตัวคุณสั้นๆ เช่น ชอบวาดอะไร ใช้โปรแกรมอะไร"
                  className="w-full resize-none rounded-md border border-input bg-muted px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
                <span className="text-right text-xs text-muted-foreground">
                  สูงสุด 160 ตัวอักษร
                </span>
              </label>
            </CardContent>
            <CardFooter className="justify-end">
              <Button type="submit">บันทึกข้อมูล</Button>
            </CardFooter>
          </Card>
        </form>

        <form onSubmit={handleCheckPassword}>
          <Card>
            <CardHeader>
              <CardTitle>เปลี่ยนรหัสผ่าน</CardTitle>
              <CardDescription>
                รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="relative">
                <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="รหัสผ่านปัจจุบัน"
                  className="h-12 bg-muted pl-11"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div className="relative">
                <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="รหัสผ่านใหม่"
                  className="h-12 bg-muted pl-11"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="relative">
                <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="ยืนยันรหัสผ่านใหม่"
                  className="h-12 bg-muted pl-11"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button type="submit">เปลี่ยนรหัสผ่าน</Button>
            </CardFooter>
          </Card>
        </form>

        <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>ยืนยันการเปลี่ยนรหัสผ่าน?</AlertDialogTitle>
              <AlertDialogDescription>
                ครั้งหน้าคุณต้องใช้รหัสผ่านใหม่ในการเข้าสู่ระบบ
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmPassword}>
                ยืนยัน
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </section>
  );
}
