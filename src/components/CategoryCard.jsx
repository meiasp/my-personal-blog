import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function CategoryCard({ category, number }) {
  return (
    // กดแล้วไปหน้า Articles พร้อมกรองหมวดนี้ไว้ให้
    <Link to={`/articles?category=${category.name}`} className="group block">
      <Card className="h-full py-0 transition-colors group-hover:bg-accent">
        <CardContent className="flex h-full flex-col gap-6 p-6">
          <div className="flex items-start justify-between text-sm text-muted-foreground">
            <span>{String(number).padStart(2, "0")}</span>
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </div>
          <div className="mt-auto">
            <h3 className="mb-2 font-display text-lg">{category.name}</h3>
            <p className="text-sm text-muted-foreground">{category.description}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
