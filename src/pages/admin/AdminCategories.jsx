import { Plus, Search, Pencil, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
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
import { getCategories, saveCategories } from "@/lib/categoryStorage";
import { getArticles, saveArticles } from "@/lib/articleStorage";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminCategories() {
  const [categories, setCategories] = useState(getCategories())
  const [editingId, setEditingId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // TODO: more state → search, newCategory, editName
  const [searchWord, setSearchWord] = useState("");
  const [newCategory, setNewCategory] = useState("")
  const [editName, setEditName] = useState("")

  
  // TODO: functions → handleAdd(e), handleSaveEdit(id), handleConfirmDelete()
  function handleAdd(e){
    e.preventDefault();
    if(newCategory.trim() === ""){
      toast.error("กรุณากรอกชื่อหมวดหมู่")
      return;
    }
    //is there existing cateogires match what i typed?
    if(categories.some((cat)=> cat.name === newCategory.trim())){
      toast.error("มีหมวดหมู่นี้อยู่แล้ว")
      return;
    }
    const newItem = {
      id: Date.now(),
      name: newCategory.trim(),
      createdAt: new Date().toISOString().slice(0,10)
    }
    const newList = [...categories, newItem];
    setCategories(newList);
    saveCategories(newList);

    setNewCategory("")
    toast.success("สร้างหมวดหมู่ใหม่สำเร็จ")
  }

  function handleSaveEdit(id){
    if(!editName.trim()){
      toast.error("กรุณากรอกชื่อหมวดหมู่")
      return;
    }
    if(categories.some((cat)=> cat.id !== id && cat.name === editName.trim())){
      toast.error("มีหมวดหมู่นี้อยู่แล้ว")
      return;
    }
    const updated = categories.map((cat) => cat.id === id ? {...cat, name: editName.trim() } : cat)
    setCategories(updated);
    saveCategories(updated);

    // บทความเก็บหมวดหมู่เป็น "ชื่อ" → เปลี่ยนชื่อหมวดแล้ว ต้องเปลี่ยนในบทความที่ใช้ชื่อเดิมด้วย
    // ไม่งั้นบทความจะค้างชื่อเก่า และกรองตามหมวดใหม่ไม่เจอ
    const oldName = categories.find((cat) => cat.id === id).name;
    const updatedArticles = getArticles().map((article) =>
      article.category === oldName ? { ...article, category: editName.trim() } : article
    );
    saveArticles(updatedArticles);

    setEditingId(null);
    toast.success("บันทึกการแก้ไขแล้ว");
  }

  function handleConfirmDelete() {
      const updated = categories.filter(
        (category) => category.id !== deleteTarget.id,
      );
      setCategories(updated);
      saveCategories(updated);
      toast.success(`ลบ "${deleteTarget.name}" แล้ว`);
      setDeleteTarget(null);
    }

  const filtered = categories.filter((cat)=>{
    const keyword = searchWord.toLowerCase();
    const matchSearch = cat.name.toLowerCase().includes(keyword)
    return matchSearch;
  }) 

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold">จัดการหมวดหมู่</h1>
        <p className="text-muted-foreground">หมวดหมู่ทั้งหมด {categories.length} รายการ</p>
      </div>

      <form onSubmit={handleAdd}className="mb-4 flex gap-2">
        <Input value={newCategory} onChange={(e)=> setNewCategory(e.target.value)} placeholder="ชื่อหมวดหมู่ใหม่" className="bg-background" />
        <Button type="submit" className="shrink-0">
          <Plus /> เพิ่มหมวดหมู่
        </Button>
      </form>

      <div className="relative mb-4">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={searchWord} onChange={(e)=>setSearchWord(e.target.value)} placeholder="ค้นหาหมวดหมู่..." className="bg-background pl-9" />
      </div>

      <div className="overflow-x-auto rounded-xl border bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-48">ชื่อหมวดหมู่</TableHead>
              <TableHead>วันที่สร้าง</TableHead>
              <TableHead className="text-right">จัดการ</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="py-10 text-center text-muted-foreground">
                  ไม่พบหมวดหมู่
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((category) =>
                editingId === category.id ? ( //are user editing the category? 
                  <TableRow key={category.id}>
                    <TableCell colSpan={2}>
                      {/* if yes, turn to input field with old category name and change when user type */}
                      <Input value={editName} onChange={(e)=> setEditName(e.target.value)} className="h-9 bg-muted" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button onClick={()=> handleSaveEdit(category.id)} variant="ghost" size="icon" aria-label="บันทึก">
                        <Check />
                      </Button>
                      {/* when editingId turn back to null it goes to else */}
                      <Button onClick={()=> setEditingId(null)} variant="ghost" size="icon" aria-label="ยกเลิก">
                        <X />
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell className="text-muted-foreground">{category.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        aria-label="แก้ไข"
                        onClick={()=>{
                          setEditingId(category.id) //which row
                          setEditName(category.name) //put old name in input
                        }}
                        ><Pencil />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="ลบ"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(category)}
                      >
                        <Trash2 />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              )
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>ลบหมวดหมู่นี้?</AlertDialogTitle>
            <AlertDialogDescription>
              "{deleteTarget?.name}" จะถูกลบถาวร และกู้คืนไม่ได้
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
