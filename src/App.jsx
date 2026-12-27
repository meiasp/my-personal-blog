import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import FlowerCursor from "@/components/FlowerCursor";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import ExploreAssets from "@/pages/ExploreAssets";   
import ExploreArticles from "@/pages/ExploreArticles";
import AssetDetail from "@/pages/AssetDetail";
import ArticleDetail from "@/pages/ArticleDetail";
import NotFound from "@/pages/NotFound";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

// หน้า admin
import AdminLayout from "@/layouts/AdminLayout";
import AdminArticles from "@/pages/admin/AdminArticles";
import AdminArticleForm from "@/pages/admin/AdminArticleForm";
import AdminCategories from "@/pages/admin/AdminCategories";
import AdminProfile from "@/pages/admin/AdminProfile";
import AdminNotifications from "@/pages/admin/AdminNotifications";
import AdminResetPassword from "@/pages/admin/AdminResetPassword";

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
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/articles" />} />
          {/* child path has no "/" */}
          <Route path="articles" element={<AdminArticles />} />
          <Route path="articles/new" element={<AdminArticleForm />} />
          <Route path="articles/:id/edit" element={<AdminArticleForm />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="reset-password" element={<AdminResetPassword />} />
        </Route>

      </Routes>
    </>
  );
}

export default App;
