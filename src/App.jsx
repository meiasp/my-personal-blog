import { Routes, Route } from "react-router-dom";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import ExploreAssets from "@/pages/ExploreAssets";   
import ExploreArticles from "@/pages/ExploreArticles";
import AssetDetail from "@/pages/AssetDetail";
import ArticleDetail from "@/pages/ArticleDetail";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} /> {/*render home.jsx*/}
        <Route path="/explore/assets" element={<ExploreAssets />} />
        <Route path="/explore/articles" element={<ExploreArticles />} />
        {/* :id = ช่องที่เปลี่ยนไปตามรายการ เช่น /explore/assets/3 */}
        <Route path="/explore/assets/:id" element={<AssetDetail />} />
        <Route path="/explore/articles/:id" element={<ArticleDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
