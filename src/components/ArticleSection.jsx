import ArticleCard from "./ArticleCard";
import { ArrowRight, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { ALL_CATEGORIES, getCategoryNames } from "@/lib/categoryStorage";
import { getPublishedArticles } from "@/lib/articleStorage";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ArticleSection({ title, showViewAll = true, limit }) {
  // แท็บหมวดหมู่: "ทั้งหมด" + หมวดจริงจาก localStorage (admin เพิ่ม/แก้แล้วเปลี่ยนตาม)
  const articleCategories = [ALL_CATEGORIES, ...getCategoryNames()];
  // บทความ: อ่านจาก localStorage (เฉพาะที่เผยแพร่) → สิ่งที่ admin สร้าง/แก้ จะขึ้นหน้าบ้านด้วย
  const articles = getPublishedArticles();
  const [selected, setSelected] = useState(ALL_CATEGORIES);
  const [searchWord, setSearchWord] = useState("");
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);

  const keywords = searchWord.trim().toLowerCase();

  const filtered = articles.filter((article) => {
    return selected === articleCategories[0] || article.category === selected;
  });

  const searchResults = articles.filter((article) => {
    return (
      article.title.toLowerCase().includes(keywords) ||
      article.description.toLowerCase().includes(keywords)
    );
  });

  return (
    <section className="mx-auto max-w-6xl px-6 pt-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display font-bold text-3xl leading-tight md:text-4xl">
          {title}
        </h2>
        {showViewAll && (
          <Button variant="link" className="px-0" asChild>
            <Link to="/explore/articles">
              View All <ArrowRight />
            </Link>
          </Button>
        )}
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-muted p-2 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={selected}
          onValueChange={setSelected}
          className="hidden sm:flex"
        >
          <TabsList className="h-auto flex-wrap bg-transparent p-0">
            {articleCategories.map((tag) => (
              <TabsTrigger key={tag} value={tag} className="px-4 py-2">
                {tag}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-86">
          <Input
            placeholder="ค้นหา"
            value={searchWord}
            onChange={(e) => setSearchWord(e.target.value)}
            onFocus={() => setIsDropDownOpen(true)}
            onBlur={() => setIsDropDownOpen(false)}
            className="bg-background pr-9"
          />
          <Search className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
          {isDropDownOpen && keywords && (
            <div
              onMouseDown={(e) => e.preventDefault()}
              className="absolute top-full right-0 left-0 z-20 mt-2 rounded-xl bg-card p-2 shadow-lg"
            >
              {searchResults.length === 0 ? (
                <p className="px-3 py-2 text-sm text-muted-foreground">
                  ไม่พบบทความ
                </p>
              ) : (
                searchResults.map((article) => (
                  <Link
                    key={article.id}
                    to={`/explore/articles/${article.id}`}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                  >
                    {article.title}
                  </Link>
                ))
              )}
            </div>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between bg-background sm:hidden"
            >
              {selected}
              <ChevronDown className="text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width)">
            <DropdownMenuRadioGroup
              value={selected}
              onValueChange={setSelected}
            >
              {articleCategories.map((tag) => (
                <DropdownMenuRadioItem key={tag} value={tag}>
                  {tag}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, limit).map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
