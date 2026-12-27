import { useState } from "react";
import { UserRound } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

// การ์ดแก้ไขชื่อ + ไบโอ (ย้ายมาจากหน้า Settings เพื่อใช้ซ้ำในหน้า Admin ได้)
// onSaved = (ไม่ใส่ก็ได้) ฟังก์ชันที่หน้าแม่ส่งมา ให้เรียกหลังบันทึก เพื่ออัปเดตส่วนอื่นของหน้า
export default function ProfileInfoCard({ onSaved }) {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const account = JSON.parse(localStorage.getItem("account"));

  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");

  function handleSaveInfo(e) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("กรุณากรอกชื่อที่แสดง");
      return;
    }
    // อัปเดตทั้ง account และ currentUser (copy ของเดิม แล้วเปลี่ยนแค่ name, bio)
    const newAccount = { ...account, name: name.trim(), bio };
    const newUser = { ...user, name: name.trim(), bio };
    localStorage.setItem("account", JSON.stringify(newAccount));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    toast.success("บันทึกข้อมูลแล้ว");
    // ?.() = ถ้าหน้าแม่ส่ง onSaved มา ก็เรียก / ถ้าไม่ได้ส่ง ก็ข้ามไป ไม่พัง
    onSaved?.(newUser);
  }

  return (
    <form onSubmit={handleSaveInfo}>
      <Card>
        <CardHeader>
          <CardTitle>ข้อมูลโปรไฟล์</CardTitle>
          <CardDescription>ชื่อและไบโอจะแสดงในหน้าโปรไฟล์ของคุณ</CardDescription>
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
            <Textarea
              rows={4}
              maxLength={160}
              placeholder="เล่าเกี่ยวกับตัวคุณสั้นๆ เช่น ชอบวาดอะไร ใช้โปรแกรมอะไร"
              className="resize-none bg-muted"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
            {/* แสดงจำนวนตัวอักษรที่พิมพ์ไปแล้ว */}
            <span className="text-right text-xs text-muted-foreground">{bio.length}/160</span>
          </label>
        </CardContent>
        <CardFooter className="justify-end">
          <Button type="submit">บันทึกข้อมูล</Button>
        </CardFooter>
      </Card>
    </form>
  );
}
