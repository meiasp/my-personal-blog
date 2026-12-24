import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle } from "lucide-react";

export default function ArticleCard({ article }) {
  return (
    // ทั้งการ์ดเป็นลิงก์ไปหน้ารายละเอียด
    <Link to={`/explore/articles/${article.id}`} className="block h-full">
      <Card className="h-full transition-shadow hover:ring-2 hover:ring-primary-soft">
        {/* aspect-video = ทุกรูปสัดส่วนเท่ากัน 16:9 / object-cover = ครอปให้พอดี ไม่ยืด */}
        <img src={article.cover} alt="" className="aspect-video w-full object-cover" />

        <CardHeader className="gap-2">
          <Badge className="w-fit border-transparent bg-accent text-primary-strong">
            {article.category}
          </Badge>
          <CardTitle className="line-clamp-2 leading-snug">{article.title}</CardTitle>
          {/* line-clamp-2 = แสดงไม่เกิน 2 บรรทัด เกินแล้วขึ้น ... */}
          <p className="line-clamp-2 text-sm text-muted-foreground">{article.description}</p>
        </CardHeader>

        <CardContent className="mt-auto flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><Heart className="size-4" /> {article.likes}</span>
          <span className="flex items-center gap-1"><MessageCircle className="size-4" /> {article.comments}</span>
          <span className="ml-auto">{article.publishedAt}</span>
        </CardContent>
      </Card>
    </Link>
  );
}
