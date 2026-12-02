import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { articles } from "@/data/articles";

// หน้าเปล่ารองรับไว้ก่อน ยังไม่ได้ออกแบบ
export default function ArticleDetail() {
  const { id } = useParams(); // id มาจากลิงก์ /articles/:id
  const article = articles.find((a) => a.id === Number(id));

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36">
      <Button variant="ghost" className="mb-8 -ml-3" asChild>
        <Link to="/articles"><ArrowLeft /> Back to articles</Link>
      </Button>
      {article ? (
        <>
          <p className="mb-2 text-sm text-muted-foreground">{article.category}</p>
          <h1 className="text-3xl font-semibold sm:text-4xl">{article.title}</h1>
          <p className="mt-6 text-muted-foreground">Article content coming soon.</p>
        </>
      ) : (
        <h1 className="text-3xl font-semibold">Article not found</h1>
      )}
    </div>
  );
}
