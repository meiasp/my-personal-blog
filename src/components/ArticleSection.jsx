import ArticleCard from "./ArticleCard";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { useState } from "react";

export default function ArticleSection({ title, showViewAll = true, limit}) {
  const [selected, setSelected] = useState(categories[0]);
  const filtered = selected === categories[0] ? articles : articles.filter((article) => article.category === selected);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-8">

      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display font-bold text-3xl leading-tight md:text-4xl">{title}</h2>
        {showViewAll && (
          <Button variant="link" className="px-0" asChild>
            <a href="/articlelist">View all <ArrowRight /></a>
          </Button>
        )}
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-muted p-2 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={selected} onValueChange={setSelected} className="w-full sm:w-auto">
          <TabsList className="h-auto flex-wrap bg-transparent p-0">
            {categories.map((tag) => (
              <TabsTrigger key={tag} value={tag} className="px-4 py-2">
                {tag}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-86">
          <Input placeholder="ค้นหา" className="bg-background pr-9" />
          <Search className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0,limit).map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

    </section>
  );
}
