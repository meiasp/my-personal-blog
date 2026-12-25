import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { articleCategories } from "@/data/categories";
import { useState } from "react";
import { getArticles, saveArticles } from "@/lib/articleStorage";
import { toast } from "sonner";

// หมวดหมู่ที่เลือกได้ตอนสร้าง: ตัด "ทั้งหมด" (ตัวแรก) ออก เพราะไม่ใช่หมวดจริง
const categoryOptions = articleCategories.slice(1);

// หน้าสร้างบทความ (ตอนนี้มีแค่หน้าตา: ดู TODO)
export default function AdminArticlesCreate() {
  // TODO 1: useState สำหรับ title, category, cover, description
  //         แล้วใส่ value + onChange ให้ทุกช่อง (Select ใช้ value + onValueChange)
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState("");
  const navigate = useNavigate();

  // TODO 2: function handleSave(status) { ... }
  //         เช็คข้อมูล → สร้าง object บทความใหม่ → เพิ่มลง array → saveArticles → toast → navigate
  function handleSave(status) {
    if (!title.trim() || !category || !description) {
      toast.error("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    const newArticle = {
      id: Date.now(),
      authorId: 1, //mock
      title,
      category,
      cover,
      description,
      likes: 0,
      comments: 0,
      publishedAt: new Date().toISOString().slice(0, 10), // วันนี้ เช่น "2026-12-25"
      status,
    };

    const articles = getArticles(); //อ่านอันเก่าก่อน
    saveArticles([...articles, newArticle]); //เอาอันใหม่มาต่อกันเก่าแล้วเซฟ
    toast.success(status === "draft" ? "บันทึกฉบับร่างแล้ว" : "เผยแพร่บทความแล้ว");
    navigate("/admin/articles");
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* ลิงก์กลับ */}
      <Button
        variant="ghost"
        className="mb-4 -ml-3 text-muted-foreground"
        asChild
      >
        <Link to="/admin/articles">
          <ArrowLeft /> กลับไปหน้ารายการ
        </Link>
      </Button>

      <h1 className="mb-2 font-display text-3xl font-bold">สร้างบทความ</h1>
      <p className="mb-8 text-muted-foreground">
        กรอกข้อมูลแล้วเลือกบันทึกเป็นฉบับร่าง หรือเผยแพร่เลย
      </p>

      <div className="flex flex-col gap-6">
        {/* ===== การ์ด 1: ข้อมูลหลัก ===== */}
        <Card>
          <CardHeader>
            <CardTitle>ข้อมูลบทความ</CardTitle>
            <CardDescription>ช่องที่มี * ต้องกรอก</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {/* ชื่อบทความ */}
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">ชื่อบทความ *</span>
              <Input
                placeholder="เช่น เทคนิคลงสีให้ดูนุ่มละมุน"
                className="h-11 bg-muted"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>

            {/* หมวดหมู่: ใช้ Select ตัวเดียวกับหน้ารายการ */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">หมวดหมู่ *</span>
              <Select value={category}
                    onValueChange={setCategory}>
                <SelectTrigger className="h-11 w-full bg-muted sm:w-64">
                  {/* placeholder = ข้อความตอนยังไม่ได้เลือก */}
                  <SelectValue
                    placeholder="เลือกหมวดหมู่"
                  />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* คำอธิบาย: Textarea พิมพ์ได้หลายบรรทัด */}
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">คำอธิบาย *</span>
              <Textarea
                rows={5}
                placeholder="สรุปสั้นๆ ว่าบทความนี้เกี่ยวกับอะไร (แสดงบนการ์ดบทความ)"
                className="resize-none bg-muted"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
          </CardContent>
        </Card>

        {/* ===== การ์ด 2: รูปปก ===== */}
        <Card>
          <CardHeader>
            <CardTitle>รูปปก</CardTitle>
            <CardDescription>
              วางลิงก์รูป (URL) แล้วจะเห็นตัวอย่างด้านล่าง
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Input
              placeholder="https://..."
              className="h-11 bg-muted"
              value={cover}
              onChange={(e) => setCover(e.target.value)}
            />

            {/* ตัวอย่างรูป: มีลิงก์ → แสดงรูป / ไม่มี → กล่องว่างมีไอคอน */}
            <div className="aspect-video overflow-hidden rounded-xl border bg-muted">
              {cover ? (
                <img src={cover} alt="" className="size-full object-cover" />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
                  <ImageIcon className="size-8" />
                  <span className="text-sm">ยังไม่มีรูปปก</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* ===== ปุ่มบันทึก: 2 ปุ่ม ใช้ฟังก์ชันเดียวกัน ต่างกันแค่ status ===== */}
        {/* TODO 3: onClick={() => handleSave("draft")} และ onClick={() => handleSave("publish")} */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button onClick={()=> handleSave("draft")} type="button" variant="outline" className="bg-background">
            บันทึกฉบับร่าง
          </Button>
          <Button onClick={()=> handleSave("publish")} type="button">เผยแพร่</Button>
        </div>
      </div>
    </div>
  );
}
