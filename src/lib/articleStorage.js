//use data/articles as starting point to put in localStorage
import { articles as defaultArticles } from "@/data/articles"; 

//get means read
export function getArticles() {
  const saved = localStorage.getItem("articles");
  if (saved) return JSON.parse(saved);
  return defaultArticles;
}

// save mean write -> whole list
export function saveArticles(articles) {
  localStorage.setItem("articles", JSON.stringify(articles));
}
// show only published
export function getPublishedArticles() {
  return getArticles().filter((article) => article.status === "publish");
}
