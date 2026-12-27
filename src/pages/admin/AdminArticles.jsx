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
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { getArticles, saveArticles } from "@/lib/articleStorage";
import { ALL_CATEGORIES, getCategoryNames } from "@/lib/categoryStorage";

const statusOptions = [
  { value: "all", label: "ทุกสถานะ" },
  { value: "publish", label: "เผยแพร่" },
  { value: "draft", label: "ฉบับร่าง" },
];

//action in this page: view, search cat status filter✅ , delete✅

export default function AdminArticles() {
  //display existing articles as default state
  const [articles, setArticles] = useState(getArticles());

  //put target article that want to delete
  const [deleteTarget, setDeleteTarget] = useState(null);
  function handleConfirmDelete() {
    const updated = articles.filter(
      (article) => article.id !== deleteTarget.id,
    );
    //when executed, display all articles except the one id matches deleteTarget.id
    setArticles(updated);
    //then overwrite updated whole list to localStorage
    saveArticles(updated);
    toast.success(`ลบ "${deleteTarget.title}" แล้ว`);
    //clear deleteTarget value
    setDeleteTarget(null);
  }

  const [searchWord, setSearchWord] = useState(""); //input field in search start with empty
  const [statusFilter, setStatusFilter] = useState(statusOptions[0].value); //filter status start with all
  const [categoryFilter, setCategoryFilter] = useState(ALL_CATEGORIES); //filter cat start with all
  const articleCategories = [ALL_CATEGORIES, ...getCategoryNames()]; // "ทั้งหมด" + real categories

  const filtered = articles.filter((article) => {
    //check matchSearch from title that includes word types in searchWord
    const keyword = searchWord.toLowerCase();
    const matchSearch = article.title.toLowerCase().includes(keyword);

    //either show all (in case user didnt apply filter) or chosen article.status
    const matchStatus =
      statusFilter === statusOptions[0].value ||
      statusFilter === article.status;
    //either show all (in case user didnt apply filter) or chosen article.category
    const matchFilter =
      categoryFilter === ALL_CATEGORIES ||
      categoryFilter === article.category;
    return matchSearch && matchStatus && matchFilter;
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">จัดการบทความ</h1>
          <p className="text-muted-foreground">
            บทความทั้งหมด {articles.length} รายการ
          </p>
        </div>
        <Button asChild>
          <Link to="/admin/articles/new">
            <Plus /> สร้างบทความ
          </Link>
        </Button>
      </div>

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

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full bg-background sm:w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full bg-background sm:w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            {articleCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {category === ALL_CATEGORIES ? "ทุกหมวดหมู่" : category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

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
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-10 text-center text-muted-foreground"
                >
                  ไม่พบบทความ
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((article) => (
                <TableRow key={article.id}>
                  <TableCell className="font-medium">{article.title}</TableCell>
                  <TableCell className="text-muted-foreground">{article.category}</TableCell>
                  <TableCell>
                    {article.status === "publish" ? (
                      <Badge className="border-transparent bg-accent text-primary-strong">
                        เผยแพร่
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-muted-foreground"
                      >
                        ฉบับร่าง
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{article.publishedAt}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" aria-label="แก้ไข" asChild>
                      <Link to={`/admin/articles/${article.id}/edit`}><Pencil /></Link>
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="ลบ" className="text-destructive hover:text-destructive" 
                      onClick={() => setDeleteTarget(article)}>
                      <Trash2 />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog
        open={deleteTarget !== null} //show dialog when deleteTarget is selected
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null); //if action make the dialog close clear deleteTarget value
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>ลบบทความนี้?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleteTarget?.title}" จะถูกลบถาวร และกู้คืนไม่ได้
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleConfirmDelete}>ลบ</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
