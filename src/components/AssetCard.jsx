import { Link } from "react-router-dom";
import { Heart, ExternalLink } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ArtistLabel from "./ArtistLabel";

// การ์ด asset 1 ใบ รับข้อมูลผ่าน props ชื่อ asset
export default function AssetCard({ asset }) {
  return (
    <Card className="group relative h-full gap-0 overflow-hidden py-0 transition-shadow hover:ring-2 hover:ring-primary-soft">
      <div className="relative aspect-[1/1] overflow-hidden">
        <img src={asset.cover} alt={asset.title} className="size-full object-cover" />
          <Badge className="absolute top-3 left-3 border-transparent bg-accent text-primary-strong shadow-sm">
            {asset.category}
          </Badge>
        <div className="absolute top-2 right-2 z-10 flex gap-1.5 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
          <Button size="icon-sm" variant="secondary" className="rounded-full bg-background/90" aria-label="ถูกใจ">
            <Heart />
          </Button>
          <Button size="icon-sm" variant="secondary" className="rounded-full bg-background/90" asChild>
            <a href={asset.link} target="_blank" rel="noreferrer" aria-label="ดูผลงาน">
              <ExternalLink />
            </a>
          </Button>
        </div>
      </div>
      <CardHeader className="py-2">
        <CardTitle className="leading-snug text-md ">
          {/* after:absolute after:inset-0 = ขยายพื้นที่กดของลิงก์ให้เต็มการ์ด (ปุ่มไอคอนมี z-10 เลยยังกดแยกได้) */}
          <Link to={`/explore/assets/${asset.id}`} className="after:absolute after:inset-0">
            {asset.title}
          </Link>
        </CardTitle>
        <ArtistLabel artistId={asset.artistId}/>
      </CardHeader>
    </Card>
  );
}
