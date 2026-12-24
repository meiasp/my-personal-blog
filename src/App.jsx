import { Routes, Route } from "react-router-dom";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import ExploreAssets from "@/pages/ExploreAssets";   
import ExploreArticles from "@/pages/ExploreArticles";
import AssetDetail from "@/pages/AssetDetail";
import ArticleDetail from "@/pages/ArticleDetail";
import NotFound from "@/pages/NotFound";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import FlowerCursor from "@/components/FlowerCursor";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <>
      <FlowerCursor />
      <Toaster position="bottom-right" />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/>} />

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/explore/assets" element={<ExploreAssets />} />
          <Route path="/explore/articles" element={<ExploreArticles />} />
          <Route path="/explore/assets/:assetid" element={<AssetDetail />} />
          <Route path="/explore/articles/:id" element={<ArticleDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>

      </Routes>
    </>
  );
}

export default App;
