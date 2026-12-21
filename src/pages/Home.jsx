import ArticleSection from "@/components/ArticleSection"
import HeroSection from "@/components/HeroSection"
import AssetSection from "@/components/AssetSection"

function Home() {
  
  return (
    <>
    <HeroSection/>
    <AssetSection title="ของใหม่วันนี้" limit={12} carousel/>
    <ArticleSection title="บทความล่าสุด" limit={6}/>
    </>
  );
}

export default Home