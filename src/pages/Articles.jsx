import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import ArticleCard from "@/components/ArticleCard";
import { articles, categories } from "@/data/articles";

const PAGE_SIZE = 12; // โหลดทีละ 12 บทความ
const filterOptions = ["All", ...categories.map((c) => c.name)];

export default function Articles() {
  // อ่านหมวดจากลิงก์ เช่น /articles?category=Tutorial (มาจากการ์ดหมวดในหน้า Home)
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "All";

  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("latest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  function changeCategory(name) {
    setSearchParams(name === "All" ? {} : { category: name });
    setVisibleCount(PAGE_SIZE); // เปลี่ยนตัวกรองแล้วเริ่มนับใหม่
  }

  // 1) กรองตามหมวด  2) กรองตามคำค้น  3) เรียงลำดับ
  const filtered = articles
    .filter((a) => category === "All" || a.category === category)
    .filter((a) => a.title.toLowerCase().includes(keyword.toLowerCase()))
    .sort((a, b) =>
      sort === "popular" ? b.likes - a.likes : new Date(b.date) - new Date(a.date)
    );

  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36">
      {/* 1. Page Header */}
      <header className="mb-12">
        <h1 className="mb-4 font-display text-3xl sm:text-5xl">Explore Articles</h1>
        <p className="max-w-xl text-muted-foreground">
          Techniques, stories and honest advice from artists at every stage. Find something that
          sparks your next piece.
        </p>
      </header>

      {/* 2. Search & Sort */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by keyword..."
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="pl-9"
          />
        </div>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="latest">Latest</SelectItem>
            <SelectItem value="popular">Popular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 3. Category Filter buttons */}
      <div className="mb-10 flex flex-wrap gap-2">
        {filterOptions.map((name) => (
          <Button
            key={name}
            size="sm"
            variant={category === name ? "default" : "outline"}
            onClick={() => changeCategory(name)}
            className="rounded-full"
          >
            {name}
          </Button>
        ))}
      </div>

      {/* 4. Article Listing */}
      {visible.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-muted-foreground">
          No articles found. Try another keyword or category.
        </p>
      )}

      {/* 5. Load More */}
      {filtered.length > 0 && (
        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Showing {visible.length} of {filtered.length} articles
          </p>
          {visibleCount < filtered.length && (
            <Button variant="outline" onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}>
              Load more
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
