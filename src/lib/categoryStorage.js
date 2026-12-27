import { defaultArticleCategories } from "@/data/categories";

//get means read
export function getCategories() {
  const saved = localStorage.getItem("categories");
  if (saved) return JSON.parse(saved);
  return defaultArticleCategories;
}

// save mean write -> whole list
export function saveCategories(categories) {
  localStorage.setItem("categories", JSON.stringify(categories))
}

// default label for categories
export const ALL_CATEGORIES = "ทั้งหมด";

// ชื่อหมวดหมู่อย่างเดียว เช่น ["แชร์เทคนิค", "ฮาวทู", ...] (ไว้ใช้ทำ dropdown / tabs)
export function getCategoryNames() {
  return getCategories().map((category) => category.name);
}
