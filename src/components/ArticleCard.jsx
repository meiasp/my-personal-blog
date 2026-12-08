import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ArticleCard({ article }) {
  return (
    <Card className="transition-shadow hover:ring-2 hover:ring-primary-soft">
      <img src={article.cover} alt="" />
      <CardHeader>
        <Badge className="border-transparent bg-accent text-primary-strong">
          {article.category}
        </Badge>
        <CardTitle>{article.title}</CardTitle>
      </CardHeader>
    </Card>
  );
}