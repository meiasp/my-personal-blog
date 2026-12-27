import { useState } from "react";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// การ์ดเปลี่ยนรหัสผ่าน + dialog ยืนยัน (ย้ายมาจากหน้า Settings ทั้งก้อน เพื่อใช้ซ้ำในหน้า Admin)
export default function ChangePasswordCard() {
  const account = JSON.parse(localStorage.getItem("account"));

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // ① เช็คข้อมูลก่อน ผ่านแล้วค่อยเปิด dialog
  function handleCheckPassword(e) {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      toast.error("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    if (currentPassword !== account?.password) {
      toast.error("รหัสผ่านปัจจุบันไม่ถูกต้อง");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("รหัสผ่านใหม่สั้นเกินไป");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast.error("กรอกรหัสผ่านใหม่ไม่ตรงกัน");
      return;
    }
    setIsConfirmOpen(true);
  }

  // ② บันทึกจริง: ทำงานตอนกด "ยืนยัน" ใน dialog เท่านั้น
  function handleConfirmPassword() {
    const newAccount = { ...account, password: newPassword };
    localStorage.setItem("account", JSON.stringify(newAccount));

    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");

    setIsConfirmOpen(false);
    toast.success("เปลี่ยนรหัสผ่านแล้ว");
  }

  return (
    <>
      <form onSubmit={handleCheckPassword}>
        <Card>
          <CardHeader>
            <CardTitle>เปลี่ยนรหัสผ่าน</CardTitle>
            <CardDescription>รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร</CardDescription>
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
            <AlertDialogAction onClick={handleConfirmPassword}>ยืนยัน</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
