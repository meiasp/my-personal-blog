import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ArticleCard from "@/components/ArticleCard";
import CategoryCard from "@/components/CategoryCard";
import { articles, categories } from "@/data/articles";

const heroImage =
  "https://cdnb.artstation.com/p/assets/images/images/104/512/159/large/smolmeiji-background.jpg?1796201597";

export default function Home() {
  const featured = articles.filter((a) => a.featured).slice(0, 6);

  return (
    <>
      {/* 01 · Hero */}
      <section
        className="relative flex min-h-screen items-end bg-cover bg-center"
        style={{ backgroundImage: `url("${heroImage}")` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20">
          <h1 className="mb-6 font-display text-4xl leading-tight sm:text-7xl md:text-8xl">
            re:render
          </h1>
          <p className="mb-8 max-w-md text-lg text-foreground/80">
            A space for artists to learn, share, and grow together.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/articles">Explore articles <ArrowRight /></Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent" asChild>
              <Link to="/about">About us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 02 · Featured Articles */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-muted-foreground">Editor's Picks</p>
            <h2 className="font-display text-2xl sm:text-3xl">Latest Highlights</h2>
          </div>
          <Button variant="link" className="px-0" asChild>
            <Link to="/articles">View all <ArrowRight /></Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* 03 · Categories */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div className="mb-10">
          <p className="mb-2 text-sm text-muted-foreground">Categories</p>
          <h2 className="font-display text-2xl sm:text-3xl">Explore by Topics</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, i) => (
            <CategoryCard key={category.name} category={category} number={i + 1} />
          ))}
        </div>
      </section>
    </>
  );
}
