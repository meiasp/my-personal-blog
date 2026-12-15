import ArticleSection from "@/components/ArticleSection"
import HeroSection from "@/components/HeroSection"

function Home() {
  
  return (
    <>
    <HeroSection/>
    <ArticleSection title="Latest Articles" limit={6}/>
    </>
  );
}

export default Home