import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle } from "lucide-react"

export default function ArticleCard({ article }) {
  return (
    // ทั้งการ์ดเป็นลิงก์ไปหน้ารายละเอียด
    <Link to={`/explore/articles/${article.id}`} className="block h-full">
    <Card className="h-full transition-shadow hover:ring-2 hover:ring-primary-soft">
      {/* aspect-video + object-cover: รูปทุกใบเป็นสัดส่วนเดียวกัน (ครอปส่วนเกิน) การ์ดในแถวเดียวกันเลยไม่ยืด */}
      <img src={article.cover} alt={article.title} className="aspect-video w-full object-cover" />
      <CardHeader>
        <Badge className="border-transparent bg-accent text-primary-strong">
          {article.category}
        </Badge>
        <CardTitle>{article.title}</CardTitle>
      </CardHeader>
      <CardContent className="mt-auto flex items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Heart className="size-4" /> {article.likes}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="size-4" /> {article.comments}
        </span>
        <span className="ml-auto">{article.publishedAt}</span>
      </CardContent>
    </Card>
    </Link>
  );
}