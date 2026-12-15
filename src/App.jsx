import { Routes, Route } from "react-router-dom";
import Layout from "@/layouts/Layout";
import Home from "@/pages/Home";
import ExploreAssets from "@/pages/ExploreAssets";   
import SeekArtist from "@/pages/SeekArtist";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} /> {/*render home.jsx*/}
        <Route path="/explore/assets" element={<ExploreAssets />} />
        <Route path="/explore/artist" element={<SeekArtist />} />
      </Route>
    </Routes>
  );
}

export default App;
