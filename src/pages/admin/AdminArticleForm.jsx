import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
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
import { getCategoryNames } from "@/lib/categoryStorage";
import { useState } from "react";
import { getArticles, saveArticles } from "@/lib/articleStorage";
import { toast } from "sonner";

export default function AdminArticleForm() {
  const navigate = useNavigate();
  const categoryOptions = getCategoryNames();

  const { id } = useParams();       
  const isEdit = Boolean(id);    

  const existing = isEdit ? getArticles().find((a) => a.id === Number(id)) : null;

  const [title, setTitle] = useState(existing?.title || "");
  const [category, setCategory] = useState(existing?.category || "");
  const [description, setDescription] = useState(existing?.description || "");
  const [cover, setCover] = useState(existing?.cover || "");

  if (isEdit && !existing) {
    return <Navigate to="/admin/articles" />;
  }

  function handleSave(status) {
    if (!title.trim() || !category || !description.trim()) {
      toast.error("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const articles = getArticles();

    if (isEdit) {
      const updated = articles.map((article) =>
        article.id === existing.id
          ? { ...article, title, category, cover, description, status }
          : article
      );
      saveArticles(updated);
      toast.success("บันทึกการแก้ไขแล้ว");
    } else {
      const newArticle = {
        id: Date.now(),
        authorId: 1, // mock
        title,
        category,
        cover,
        description,
        likes: 0,
        comments: 0,
        publishedAt: new Date().toISOString().slice(0, 10),
        status,
      };
      saveArticles([...articles, newArticle]);
      toast.success(status === "draft" ? "บันทึกฉบับร่างแล้ว" : "เผยแพร่บทความแล้ว");
    }

    navigate("/admin/articles");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Button
        variant="ghost"
        className="mb-4 -ml-3 text-muted-foreground"
        asChild
      >
        <Link to="/admin/articles">
          <ArrowLeft /> กลับไปหน้ารายการ
        </Link>
      </Button>

      <h1 className="mb-2 font-display text-3xl font-bold">
        {isEdit ? "แก้ไขบทความ" : "สร้างบทความ"}
      </h1>
      <p className="mb-8 text-muted-foreground">
        {isEdit
          ? "แก้ไขข้อมูลแล้วเลือกบันทึกเป็นฉบับร่าง หรือเผยแพร่"
          : "กรอกข้อมูลแล้วเลือกบันทึกเป็นฉบับร่าง หรือเผยแพร่เลย"}
      </p>

      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>ข้อมูลบทความ</CardTitle>
            <CardDescription>ช่องที่มี * ต้องกรอก</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">ชื่อบทความ *</span>
              <Input
                placeholder="เช่น เทคนิคลงสีให้ดูนุ่มละมุน"
                className="h-11 bg-muted"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">หมวดหมู่ *</span>
              <Select value={category}
                    onValueChange={setCategory}>
                <SelectTrigger className="h-11 w-full bg-muted sm:w-64">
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
