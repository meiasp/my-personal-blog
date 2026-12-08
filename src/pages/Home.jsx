import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import ArticleSection from "@/components/ArticleSection"

const heroImage =
  "https://cdnb.artstation.com/p/assets/images/images/104/512/159/large/smolmeiji-background.jpg?1796201597";

const popularTags = ["แชร์เทคนิค","เบื้องหลังผลงาน","สภาพจิตใจ","เส้นทางอาชีพ","รีวิวและความคิดเห็น","ไลฟ์สไตล์"];

function Home() {
  
  return (
    <>
    <section
      className="relative flex min-h-screen items-center bg-cover bg-center"
      style={{ backgroundImage: `url("${heroImage}")` }}>
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-20">
        <h1 className="font-display font-bold text-6xl leading-tight sm:text-7xl md:text-8xl">
          RE:RENDER
        </h1>
        <p className="max-w-2xl text-lg font-sans font-medium text-foreground/80">
          พื้นที่สำหรับสายผลิตไทยให้มาเรียนรู้ แชร์ประสบการณ์ และเติบโตไปด้วยกัน
        </p>
        {/* Search bar (ยังค้นหาไม่ได้จริง) */}
        <div className="mt-8 flex max-w-2xl gap-2">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="ช่วงนี้คุณกำลังสนใจเรื่องอะไรอยู่?"
              className="h-15 bg-background pl-10"
            />
          </div>
          <Button size="lg" className="h-15 px-6">ค้นหา</Button>
        </div>

        {/* Popular tags */}
        <div className="mt-4 flex max-w-2xl flex-wrap items-center gap-2">
        {popularTags.map((tag) => (
        <Button key={tag} variant="outline" size="sm" className="rounded-full bg-background/70">
        {tag}
        </Button>
  ))}
</div>
      </div>
    </section>
    <ArticleSection/>
    </>
  );
}

export default Home