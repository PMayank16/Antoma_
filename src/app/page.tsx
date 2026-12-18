import { AttractionMarquee } from "@/components/AttractionMarquee";
import { BrandStorySection } from "@/components/BrandStorySection";
import { CatalogSection } from "@/components/CatalogSection";
import { CollectorLoveSection } from "@/components/CollectorLoveSection";
import { FollowSection } from "@/components/FollowSection";
import { Footer } from "@/components/Footer";
import { FounderSection } from "@/components/FounderSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PillarsBar } from "@/components/PillarsBar";
import { PublicAttractionsSection } from "@/components/PublicAttractionsSection";
import { ShineLabSection } from "@/components/ShineLabSection";
import { StorePoliciesSection } from "@/components/StorePoliciesSection";
import { catalogRepository } from "@/lib/repositories/catalog";

export default async function HomePage() {
  const products = await catalogRepository.getAllProducts();

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <Navbar products={products} />
      <main className="flex-1">
        <HeroSection />
        <AttractionMarquee />
        <PillarsBar />
        <PublicAttractionsSection products={products} />
        <CatalogSection products={products} />
        <ShineLabSection />
        <BrandStorySection />
        <FounderSection />
        <CollectorLoveSection products={products} />
        <StorePoliciesSection />
        <FollowSection />
      </main>
      <Footer />
    </div>
  );
}
