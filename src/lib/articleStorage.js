import { articles as defaultArticles } from "@/data/articles";

// read the articles. The first time, there's nothing saved yet, so use the data file
export function getArticles() {
  const saved = localStorage.getItem("articles");
  if (saved) return JSON.parse(saved);
  return defaultArticles;
}

// save the whole list
export function saveArticles(articles) {
  localStorage.setItem("articles", JSON.stringify(articles));
}