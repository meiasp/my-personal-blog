import { Routes, Route } from "react-router-dom";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import ExploreAssets from "@/pages/ExploreAssets";   
import ExploreArticles from "@/pages/ExploreArticles";
import AssetDetail from "@/pages/AssetDetail";
import ArticleDetail from "@/pages/ArticleDetail";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} /> {/*render home.jsx*/}
        <Route path="/explore/assets" element={<ExploreAssets />} />
        <Route path="/explore/articles" element={<ExploreArticles />} />
        <Route path="/explore/assets/:assetid" element={<AssetDetail />} />
        <Route path="/explore/articles/:id" element={<ArticleDetail />} />
        {/* path="*" = URL อื่น ๆ ที่ไม่ตรงกับข้างบน ต้องอยู่ท้ายสุด */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
