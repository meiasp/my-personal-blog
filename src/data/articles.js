// ข้อมูลบทความจำลอง (ยังไม่มีหลังบ้าน เลยเก็บไว้ในไฟล์นี้ก่อน)

export const categories = [
  { name: "Technique", description: "Brushwork, lighting, color and the craft behind the image." },
  { name: "Tutorial", description: "Step-by-step guides you can follow along with." },
  { name: "Process", description: "How artists take a piece from sketch to final render." },
  { name: "Mentality", description: "Motivation, burnout, art block and staying curious." },
  { name: "Business", description: "Pricing, clients, contracts and building a career." },
  { name: "Review", description: "Honest takes on tools, software, books and courses." },
  { name: "Lifestyle", description: "Studios, routines and life around the work." },
  { name: "Community", description: "Stories, collabs and events from fellow artists." },
];

const titles = [
  ["Painting Light: How to Make Your Scenes Glow", "Technique"],
  ["Blender for Illustrators: Your First 3D Block-in", "Tutorial"],
  ["From Thumbnail to Final: A Concept Art Breakdown", "Process"],
  ["Art Block Isn't the Enemy", "Mentality"],
  ["How to Price Your First Commission", "Business"],
  ["Procreate vs. Photoshop in 2026", "Review"],
  ["A Week in a Tiny Home Studio", "Lifestyle"],
  ["What We Learned Running a 30-Day Sketch Challenge", "Community"],
  ["Color Harmony Without the Color Wheel", "Technique"],
  ["Rigging a Simple Character in 20 Minutes", "Tutorial"],
  ["Inside an Animator's Messy Layer Stack", "Process"],
  ["Comparing Yourself Online, and How to Stop", "Mentality"],
  ["Writing a Contract That Protects You", "Business"],
  ["The Best Drawing Tablets Under $300", "Review"],
  ["Morning Routines of Five Working Artists", "Lifestyle"],
  ["Meet the Artists Behind This Month's Zine", "Community"],
  ["Edges: The Secret to Painterly Rendering", "Technique"],
  ["Texturing Stylized Props in Substance Painter", "Tutorial"],
  ["Redesigning a Character Five Times", "Process"],
  ["Finishing Things When You're a Perfectionist", "Mentality"],
  ["Building a Portfolio Studios Actually Read", "Business"],
  ["Book Review: The Art of Seeing Values", "Review"],
  ["Desk Setups That Save Your Wrists", "Lifestyle"],
  ["How Our Discord Critique Nights Work", "Community"],
  ["Gesture Drawing in Under Two Minutes", "Technique"],
  ["Making Seamless Patterns in Illustrator", "Tutorial"],
  ["Lighting a Scene in Three Passes", "Process"],
  ["Rest Is Part of the Practice", "Mentality"],
  ["Selling Prints: What Worked and What Didn't", "Business"],
  ["Trying Every Free 3D App So You Don't Have To", "Review"],
];

const authors = ["Mali S.", "Ken T.", "Ploy W.", "June A.", "Bas R.", "Nina K."];

export const articles = titles.map(([title, category], i) => ({
  id: i + 1,
  title,
  category,
  author: authors[i % authors.length],
  excerpt: "A short preview of the article goes here, giving readers a reason to click in and keep reading.",
  cover: `https://picsum.photos/seed/rerender-${i + 1}/800/500`,
  // วันที่ไล่ย้อนหลังไปทีละ 3 วัน บทความ id 1 ใหม่สุด
  date: new Date(2026, 10, 30 - i * 3).toISOString(),
  likes: (i * 37 + 53) % 480 + 12,
  comments: (i * 13 + 7) % 90,
  featured: [0, 2, 4, 8, 13, 16].includes(i),
}));
