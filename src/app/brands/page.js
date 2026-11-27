import articles from "@/data/articles";
import brands from "@/data/brands";

import BrandsSection from "@/components/UI/BrandsSection";
import LatestArticlesSection from "@/components/Articles/LatestArticlesSection/LatestArticlesSection";

export const metadata = {
  title: "Watch Brands: Reviews, Guides & Articles",
  description:
    "Explore watch brands including Seiko, Casio, Citizen, Orient, and Timex. Discover watch reviews, movements, and expert insights.",
};

export default function BrandsPage() {
  const brandArticles = articles.filter((article) => article.brand);

  return (
    <main>
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            Watch Brands
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            Explore some of the most popular watch brands, discover their
            collections, and learn more through our reviews, buying guides, and
            in-depth articles.
          </p>
        </header>
      </section>

      <div className="flex flex-col gap-12">
        <BrandsSection brands={brands} />

        <LatestArticlesSection
          articles={brandArticles}
          title="Latest Brand Articles"
          description="Explore our latest watch reviews, brand insights, and articles covering some of the most popular watch manufacturers."
        />
      </div>
    </main>
  );
}
