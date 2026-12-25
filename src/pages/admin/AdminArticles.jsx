import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { getArticles } from "@/lib/articleStorage";
import { articleCategories } from "@/data/categories";

// ตัวเลือกสถานะ: value = ค่าที่เก็บในข้อมูล / label = คำที่แสดง
const statusOptions = [
  { value: "all", label: "ทุกสถานะ" },
  { value: "publish", label: "เผยแพร่" },
  { value: "draft", label: "ฉบับร่าง" },
];

export default function AdminArticles() {
  // รายการบทความ (เก็บใน state เพราะเดี๋ยวจะลบ/แก้ได้)
  const [articles] = useState(getArticles());

  // ค่าของช่องค้นหา + ตัวกรอง 2 ตัว
  const [searchWord, setSearchWord] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState(articleCategories[0]); // "ทั้งหมด"

  const filtered = articles.filter((article)=> {
    const keyword = searchWord.toLowerCase();
    const matchSearch = article.title.toLowerCase().includes(keyword);
    const matchStatus = statusFilter === "all" || statusFilter === article.status;
    const matchFilter = categoryFilter === articleCategories[0] || categoryFilter === article.category;
    return matchSearch && matchStatus && matchFilter;
  })

  return (
    <div>
      {/* ===== หัวข้อ + ปุ่มสร้าง ===== */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">จัดการบทความ</h1>
          <p className="text-muted-foreground">บทความทั้งหมด {articles.length} รายการ</p>
        </div>
        {/* TODO (Requirement #3): สร้าง route /admin/articles/new */}
        <Button asChild>
          <Link to="/admin/articles/new">
            <Plus /> สร้างบทความ
          </Link>
        </Button>
      </div>

      {/* ===== แถบค้นหา + ตัวกรอง ===== */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="ค้นหาบทความ..."
            value={searchWord}
            onChange={(e) => setSearchWord(e.target.value)}
            className="bg-background pl-9"
          />
        </div>

        {/* Select: value = ค่าที่เลือกอยู่ / onValueChange = ตอนเลือกค่าใหม่ (คล้าย Tabs) */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full bg-background sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full bg-background sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {articleCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {category === articleCategories[0] ? "ทุกหมวดหมู่" : category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* ===== ตาราง ===== */}
      {/* overflow-x-auto = จอเล็ก ตารางเลื่อนซ้ายขวาได้ แทนที่จะล้นจอ */}
      <div className="overflow-x-auto rounded-xl border bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-64">ชื่อบทความ</TableHead>
              <TableHead>หมวดหมู่</TableHead>
              <TableHead>สถานะ</TableHead>
              <TableHead>วันที่</TableHead>
              <TableHead className="text-right">จัดการ</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.length === 0 ? (
              // ไม่เจอบทความ: 1 แถว กว้างเต็ม 5 คอลัมน์ (colSpan)
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  ไม่พบบทความ
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((article) => (
                <TableRow key={article.id}>
                  <TableCell className="font-medium">{article.title}</TableCell>
                  <TableCell className="text-muted-foreground">{article.category}</TableCell>
                  <TableCell>
                    {/* เผยแพร่ = ชมพู / ฉบับร่าง = เทา */}
                    {article.status === "publish" ? (
                      <Badge className="border-transparent bg-accent text-primary-strong">เผยแพร่</Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground">ฉบับร่าง</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{article.publishedAt}</TableCell>
                  <TableCell className="text-right">
                    {/* TODO (Requirement #5, #6): ทำให้ปุ่มแก้ไข / ลบ ใช้งานได้ */}
                    <Button variant="ghost" size="icon" aria-label="แก้ไข">
                      <Pencil />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="ลบ" className="text-destructive hover:text-destructive">
                      <Trash2 />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
