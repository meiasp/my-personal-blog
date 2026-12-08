import ArticleCard from "./ArticleCard"
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const articles = [
    { id: 1, title: "Painting Light", category: "แชร์เทคนิค", cover: "https://picsum.photos/seed/rerender-1/800/500" },
    { id: 2, title: "ตั้งราคางานคอมมิชชั่น", category: "เส้นทางอาชีพ", cover: "https://picsum.photos/seed/rerender-2/800/500" },
    { id: 3, title: "Procreate สำหรับมือใหม่", category: "รีวิวและความคิดเห็น", cover: "https://picsum.photos/seed/rerender-3/800/500" },
    { id: 4, title: "Painting Light", category: "แชร์เทคนิค", cover: "https://picsum.photos/seed/rerender-1/800/500" },
    { id: 5, title: "ตั้งราคางานคอมมิชชั่น", category: "เส้นทางอาชีพ", cover: "https://picsum.photos/seed/rerender-2/800/500" },
    { id: 6, title: "Procreate สำหรับมือใหม่", category: "รีวิวและความคิดเห็น", cover: "https://picsum.photos/seed/rerender-3/800/500" },
  ];

export default function ArticleSection() {
    return (
    <section className="mx-auto max-w-6xl px-6 pt-8">
      <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="font-display font-bold text-3xl leading-tight md:text-4xl">
        Latest Articles
      </h2>
      <Button variant="link" className="px-0" asChild>
        <a href="#">View all <ArrowRight /></a>
      </Button>
      </div>

      {/* การ์ด */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
      </div>
    </section>
)}