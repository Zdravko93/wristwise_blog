import Hero from "@/components/Hero/Hero";
import SectionSpacer from "@/components/UI/SectionSpacer";

import articles from "@/data/articles";
import brands from "@/data/brands";

import FeaturedArticlesSection from "@/components/Articles/FeaturedArticlesSection/FeaturedArticlesSection";
import PopularBrandsSection from "@/components/Articles/PopularBrandsSection/PopularBrandsSection";
import LatestArticlesSection from "@/components/Articles/LatestArticlesSection/LatestArticlesSection";
import NewsletterSection from "@/components/NewsletterSection/NewsletterSection";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <SectionSpacer size="lg" />
      <FeaturedArticlesSection articles={articles} />
      <SectionSpacer />
      <PopularBrandsSection brands={brands} />
      <SectionSpacer />
      <LatestArticlesSection articles={articles} />
      <SectionSpacer size="lg" />
      <NewsletterSection />
      <Footer />
    </>
  );
}
