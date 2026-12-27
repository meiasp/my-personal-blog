import { Link, Navigate } from "react-router-dom";
import { Settings, FileText, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { getPublishedArticles } from "@/lib/articleStorage";
import { assets } from "@/data/assets";

// หน้าโปรไฟล์: ซ้าย = การ์ดผู้ใช้ (แบบเดียวกับ AuthorCard) / ขวา = ฟีดโพสต์ของผู้ใช้
export default function Profile() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
  return <Navigate to="/login" />;
  }

  const myArticles = getPublishedArticles().filter((a) => a.authorId === 1);
  const myAssets = assets.filter((a) => a.artistId === 1);

  // รวมบทความ + asset เป็นรายการเดียว ให้ทุกอันมีหน้าตาข้อมูลเหมือนกัน (ไว้ใช้ .map ทีเดียว)
  const feed = [
    ...myArticles.map((a) => ({
      key: `article-${a.id}`,
      type: "บทความ",
      title: a.title,
      cover: a.cover,
      detail: a.description,
      date: a.publishedAt,
      link: `/explore/articles/${a.id}`,
    })),
    ...myAssets.map((a) => ({
      key: `asset-${a.id}`,
      type: "Asset",
      title: a.title,
      cover: a.cover,
      detail: a.category,
      date: null, // asset ยังไม่มีวันที่ในข้อมูล
      link: `/explore/assets/${a.id}`,
    })),
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 pt-8 pb-20">
      {/* 2 คอลัมน์บนจอใหญ่: ซ้าย 300px (การ์ดผู้ใช้) / ขวา ที่เหลือ (ฟีด) */}
      <div className="grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)]">

        {/* ===== ซ้าย: การ์ดผู้ใช้ (sticky = เลื่อนแล้วค้างอยู่) ===== */}
        <aside>
          <div className="rounded-2xl bg-muted p-6 lg:sticky lg:top-28">
            <div className="flex items-center gap-4">
              <Avatar className="size-16">
                <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
                <AvatarFallback className="bg-accent text-xl text-primary-strong">
                  {user.name[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-display text-xl font-bold">{user.name}</p>
                <p className="truncate text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <hr className="my-5 border-border" />

            {/* ไบโอ: ถ้ายังไม่มี ขึ้นข้อความชวนเขียน */}
            <p className="leading-relaxed text-muted-foreground">
              {user.bio || "ยังไม่มีไบโอ"}
            </p>

            {/* ตัวเลขสรุป */}
            <div className="my-5 flex gap-6 text-sm">
              <p><span className="font-bold text-foreground">{myArticles.length}</span> <span className="text-muted-foreground">บทความ</span></p>
              <p><span className="font-bold text-foreground">{myAssets.length}</span> <span className="text-muted-foreground">Assets</span></p>
            </div>

            {/* ไปหน้าตั้งค่า (TODO: เพิ่ม route /settings ใน App.jsx) */}
            <Button variant="outline" className="w-full bg-background" asChild>
              <Link to="/settings">
                <Settings /> แก้ไขโปรไฟล์
              </Link>
            </Button>
          </div>
        </aside>

        {/* ===== ขวา: ฟีดโพสต์ ===== */}
        <section>
          <h1 className="mb-6 font-display text-2xl font-bold">โพสต์ล่าสุด</h1>

          {feed.length === 0 ? (
            // ยังไม่มีโพสต์
            <div className="rounded-2xl border border-dashed p-12 text-center text-muted-foreground">
              ยังไม่มีโพสต์ เริ่มแชร์บทความหรือ asset แรกของคุณได้เลย
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {feed.map((item) => (
                // ทั้งแถวเป็นลิงก์ไปหน้ารายละเอียด
                <Link
                  key={item.key}
                  to={item.link}
                  className="flex gap-4 rounded-2xl border bg-card p-4 transition-shadow hover:ring-2 hover:ring-primary-soft"
                >
                  <img src={item.cover} alt="" className="size-24 shrink-0 rounded-xl object-cover sm:size-28" />

                  <div className="min-w-0 flex-1">
                    {/* บรรทัดบน: ประเภทโพสต์ + วันที่ */}
                    <p className="mb-1 text-xs text-muted-foreground">
                      {item.type === "บทความ" ? (
                        <FileText className="mr-1 inline size-3.5 align-[-2px]" />
                      ) : (
                        <Palette className="mr-1 inline size-3.5 align-[-2px]" />
                      )}
                      {user.name} โพสต์{item.type}
                      {item.date && ` · ${item.date}`}
                    </p>
                    <p className="mb-1 line-clamp-2 font-medium">{item.title}</p>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
