import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Download, Share2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AssetCard from "@/components/AssetCard";
import { assets } from "@/data/assets";

const badgeLabels = {
  popular: "🔥 ยอดนิยม",
  new: "✨ มาใหม่",
  promoted: "⭐ แนะนำ",
};

// หน้ารายละเอียด asset: /explore/assets/:id
export default function AssetDetail() {
  // useParams = อ่านค่าจาก URL เช่น /explore/assets/3 → id = "3"
  const { id } = useParams();

  // หา asset ที่ id ตรงกัน (id ใน URL เป็นข้อความ เลยแปลงเป็นตัวเลขด้วย Number)
  const asset = assets.find((item) => item.id === Number(id));

  // ถ้าไม่เจอ (เช่นพิมพ์ id ที่ไม่มีอยู่จริง)
  if (!asset) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h1 className="mb-4 font-display text-3xl font-bold">ไม่พบ asset นี้</h1>
        <Button asChild>
          <Link to="/explore/assets">กลับไปหน้าคลังงานศิลป์</Link>
        </Button>
      </section>
    );
  }

  // asset อื่นในหมวดเดียวกัน (ไม่เอาอันที่เปิดอยู่)
  const related = assets
    .filter((item) => item.category === asset.category && item.id !== asset.id)
    .slice(0, 5);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-8">
      {/* ลิงก์กลับ */}
      <Button variant="ghost" className="mb-6 -ml-3 text-muted-foreground" asChild>
        <Link to="/explore/assets"><ArrowLeft /> คลังงานศิลป์</Link>
      </Button>

      {/* ส่วนหลัก: รูปซ้าย / ข้อมูลขวา (มือถือเรียงลงมา) */}
      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/10">
          <img src={asset.cover} alt={asset.title} className="aspect-square size-full object-cover" />
        </div>

        <div className="flex flex-col">
          {/* ป้าย */}
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge className="border-transparent bg-accent text-primary-strong">{asset.category}</Badge>
            {asset.badge && <Badge variant="outline">{badgeLabels[asset.badge]}</Badge>}
          </div>

          <h1 className="mb-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            {asset.title}
          </h1>

          {/* สถิติ */}
          <div className="mb-6 flex items-center gap-5 text-muted-foreground">
            <span className="flex items-center gap-1.5"><Heart className="size-4" /> {asset.like} ถูกใจ</span>
            <span className="flex items-center gap-1.5"><Download className="size-4" /> {asset.downloaded} ดาวน์โหลด</span>
          </div>

          {/* คำอธิบาย (ยังไม่มีใน data เลยใส่ข้อความตัวอย่างไว้) */}
          <p className="mb-8 leading-relaxed text-foreground/80">
            รายละเอียดของ asset ชิ้นนี้ เช่น ใช้กับโปรแกรมอะไร มีกี่ชิ้นในชุด
            และเงื่อนไขการใช้งาน จะแสดงตรงนี้เมื่อมีข้อมูลจริง
          </p>

          {/* ปุ่ม */}
          <div className="mt-auto flex flex-wrap gap-3">
            <Button size="lg" className="h-12 flex-1 px-6 text-base" asChild>
              <a href={asset.link} target="_blank" rel="noreferrer">
                ไปที่โพสต์ของนักวาด <ExternalLink />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="size-12" aria-label="ถูกใจ">
              <Heart />
            </Button>
            <Button size="lg" variant="outline" className="size-12" aria-label="แชร์">
              <Share2 />
            </Button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Brushbox ไม่ได้ขาย asset เอง ปุ่มนี้จะพาไปยังโพสต์ของนักวาดโดยตรง
          </p>
        </div>
      </div>

      {/* asset อื่นในหมวดเดียวกัน (แสดงเฉพาะเมื่อมี) */}
      {related.length > 0 && (
        <div className="pt-20">
          <h2 className="mb-6 font-display text-2xl font-bold">
            อื่น ๆ ในหมวด {asset.category}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((item) => (
              <AssetCard key={item.id} asset={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
