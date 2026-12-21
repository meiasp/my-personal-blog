import { useEffect, useState } from "react";
import ArticleCard from "./ArticleCard";
import axios from "axios";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { postCategories } from "@/data/postCategories";

// convert 1 API post into the shape ArticleCard expects
const toArticle = (post) => ({
  id: post.id,
  title: post.title,
  category: post.category,
  cover: post.image,                    // image → cover
  likes: post.likes,
  comments: 0,                          // the API doesn't have this, so start at 0
  publishedAt: post.date.slice(0, 10),  // "2024-09-11T00:00..." → "2024-09-11"
});

function PostSection(){
    const [ posts, setPosts ] = useState([]);
    const [ selected, setSelected ] = useState("All");
    const [ isLoading, setIsLoading ] = useState(true); //loading or not

    useEffect(()=>{
        setIsLoading(true);
        axios
        .get("https://blog-post-project-api.vercel.app/posts",{ 
            params:{
                limit:6, 
                category: selected === "All" ? undefined : selected,
            },})
        .then((response) => setPosts(response.data.posts))
        .finally(()=> setIsLoading(false));
        },[selected]);
    return (
    <section className="mx-auto max-w-6xl px-6 pt-8">
        <h2 className="mb-6 font-display font-bold text-3xl leading-tight md:text-4xl">Latest Posts</h2>

        {/* tabs: clicking one changes `selected` → useEffect fetches again */}
        <Tabs value={selected} onValueChange={setSelected} className="mb-6">
        <TabsList className="h-auto flex-wrap">
        {postCategories.map((category) => (
            <TabsTrigger key={category} value={category} className="px-4 py-2">
            {category}
            </TabsTrigger>
        ))}
        </TabsList>
        </Tabs>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
            <p className="text-muted-foreground">กำลังโหลด...</p>
            ) : (
            posts.map((post) => (
            <ArticleCard key={post.id} article={toArticle(post)} />
            ))
            )}
        </div>
    </section>
);
}

export default PostSection;