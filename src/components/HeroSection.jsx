import { Button } from "@/components/ui/button";
import { UserPlus, Shuffle } from "lucide-react";

const heroImage =
  "https://cdnb.artstation.com/p/assets/images/images/104/512/159/large/smolmeiji-background.jpg?1796201597";
  
  export default function HeroSection(){
    return(
        <section
          className="relative flex h-180 items-center bg-cover bg-center"
          style={{ backgroundImage: `url("${heroImage}")` }}>
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-20">
            <h1 className="font-display font-bold text-6xl leading-tight sm:text-7xl md:text-8xl">
              Brushbox
            </h1>
            <p className="max-w-2xl text-lg font-sans font-medium text-foreground/80">
              พื้นที่สำหรับสายผลิตไทยให้มาเรียนรู้ แชร์ประสบการณ์ และเติบโตไปด้วยกัน
            </p>
            {/* ปุ่ม: flex ทำให้เรียงแนวนอน, gap-3 เว้นระยะระหว่างปุ่ม */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="h-12 px-6 text-base">
                <UserPlus /> สมัครสมาชิก
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 bg-background/70 px-6 text-base backdrop-blur-sm"
              >
                <Shuffle /> สุ่มอ่านบทความ
              </Button>
            </div>
          </div>
        </section>
    )
}