import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, MessageCircle, Share2, CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ArticleCard from "@/components/ArticleCard";
import AuthorCard from "@/components/AuthorCard";
import { articles } from "@/data/articles";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

// เนื้อหาตัวอย่าง (ใน data ยังไม่มีเนื้อหาบทความจริง)
const sampleParagraphs = [
  "ย่อหน้าแรกของบทความ เล่าว่าบทความนี้จะพาไปเรียนรู้อะไร และทำไมเรื่องนี้ถึงสำคัญกับนักวาด",
  "เนื้อหาส่วนกลาง อธิบายเทคนิคหรือประสบการณ์ทีละขั้น อาจมีรูปตัวอย่างประกอบระหว่างย่อหน้า",
  "ย่อหน้าสรุป ทบทวนสิ่งที่ได้เรียนรู้ และชวนผู้อ่านลองนำไปใช้กับงานของตัวเอง",
];

// ความคิดเห็นตัวอย่าง (ระบบ comment จริงต้องรอหลังบ้าน)
const sampleComments = [
  { id: 1, name: "มะลิ", text: "อ่านแล้วเข้าใจง่ายมากเลยค่ะ ขอบคุณที่แชร์นะคะ" },
  { id: 2, name: "เคน", text: "ลองทำตามแล้วงานดูมีมิติขึ้นจริง 👍" },
];

const isLoggedIn = false;

// หน้ารายละเอียดบทความ: /explore/articles/:id
export default function ArticleDetail() {
  // อ่าน id จาก URL เช่น /explore/articles/2 → id = "2"
  const { id } = useParams();
  const article = articles.find((item) => item.id === Number(id));

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="mb-4 font-display text-3xl font-bold">ไม่พบบทความนี้</h1>
        <Button asChild>
          <Link to="/explore/articles">กลับไปหน้าบทความ</Link>
        </Button>
      </section>
    );
  }

  // บทความอื่น 3 อัน (ไม่เอาอันที่เปิดอยู่)
  const related = articles.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <>
      <div className="mx-auto max-w-6xl px-6 pt-8">
        {/* ลิงก์กลับ */}
        <Button variant="ghost" className="mb-6 -ml-3 text-muted-foreground" asChild>
          <Link to="/explore/articles"><ArrowLeft /> บทความทั้งหมด</Link>
        </Button>

        {/* 2 คอลัมน์: บทความ (ซ้าย) + ผู้เขียน (ขวา) / มือถือเรียงลงมาคอลัมน์เดียว */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          {/* ===== คอลัมน์ซ้าย: บทความ ===== */}
          <article>
            {/* หัวบทความ */}
            <Badge className="mb-4 border-transparent bg-accent text-primary-strong">{article.category}</Badge>
            <h1 className="mb-4 font-display text-3xl font-bold leading-tight md:text-5xl">{article.title}</h1>
            <div className="mb-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CalendarDays className="size-4" /> {article.publishedAt}</span>
              <span className="flex items-center gap-1.5"><Heart className="size-4" /> {article.likes}</span>
              <span className="flex items-center gap-1.5"><MessageCircle className="size-4" /> {article.comments}</span>
            </div>

            {/* รูปปก */}
            <img src={article.cover} alt={article.title} className="mb-10 aspect-video w-full rounded-2xl object-cover" />

            {/* เนื้อหา */}
            <div className="space-y-6 text-lg leading-relaxed text-foreground/90">
              {sampleParagraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            {/* แถบ Like / Share (ยังกดไม่ได้จริง) */}
            <div className="my-10 flex items-center gap-3 border-y py-4">
              <Button variant="outline"><Heart /> ถูกใจ {article.likes}</Button>
              <Button variant="outline"><Share2 /> แชร์</Button>
            </div>

            {/* การ์ดผู้เขียน (มือถือ): แสดงตรงนี้ก่อนความคิดเห็น / จอใหญ่ซ่อน เพราะไปอยู่คอลัมน์ขวาแล้ว */}
            <div className="mb-12 lg:hidden">
              <AuthorCard authorId={article.authorId} />
            </div>

            {/* ความคิดเห็น */}
            <h2 className="mb-4 font-display text-2xl font-bold">ความคิดเห็น ({sampleComments.length})</h2>
            <div className="mb-6 flex flex-col gap-3">
              <textarea
                rows={3}
                placeholder="แสดงความคิดเห็น..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
              {isLoggedIn ? 
              (<Button className="self-end">แสดงความคิดเห็น</Button>) : 
              (<AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="self-end">ส่งความคิดเห็น</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>เข้าสู่ระบบก่อนแสดงความคิดเห็น</AlertDialogTitle>
                    <AlertDialogDescription>
                      สมาชิก Brushbox เท่านั้นที่แสดงความคิดเห็นได้ เข้าสู่ระบบหรือสมัครสมาชิกฟรีได้เลย
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>ไว้ทีหลัง</AlertDialogCancel>
                  <AlertDialogAction asChild>
                    <Link to="/login">ไปหน้าเข้าสู่ระบบ</Link>
                  </AlertDialogAction>
                </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>)}
            </div>
            <div className="space-y-4">
              {sampleComments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary-strong">
                    {comment.name[0]}
                  </div>
                  <div className="rounded-xl bg-muted px-4 py-2">
                    <p className="text-sm font-semibold">{comment.name}</p>
                    <p className="text-sm">{comment.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* ===== คอลัมน์ขวา: ผู้เขียน (จอใหญ่เท่านั้น) ===== */}
          {/* sticky = เลื่อนอ่านแล้วการ์ดยังค้างอยู่ด้านบน / top-28 = เว้นที่ให้ Nav */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <AuthorCard authorId={article.authorId} />
            </div>
          </aside>
        </div>
      </div>

      {/* บทความอื่น */}
      <section className="mx-auto max-w-6xl px-6 pt-20">
        <h2 className="mb-6 font-display text-2xl font-bold">บทความอื่นที่น่าสนใจ</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.id} article={item} />
          ))}
        </div>
      </section>
    </>
  );
}
