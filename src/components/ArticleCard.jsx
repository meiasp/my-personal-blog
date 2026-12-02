import { Link } from "react-router-dom";
import { Heart, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ArticleCard({ article }) {
  const date = new Date(article.date).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <Link to={`/articles/${article.id}`} className="group block">
      <Card className="h-full gap-0 overflow-hidden py-0 transition-colors group-hover:border-ring/60">
        {/* ภาพปก */}
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={article.cover}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <CardContent className="flex flex-1 flex-col gap-3 p-5">
          <Badge variant="secondary">{article.category}</Badge>
          <h3 className="text-lg leading-snug font-semibold">{article.title}</h3>

          {/* likes / comments / วันที่ */}
          <div className="mt-auto flex items-center gap-4 pt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Heart className="size-4" /> {article.likes}
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="size-4" /> {article.comments}
            </span>
            <span className="ml-auto">{date}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
