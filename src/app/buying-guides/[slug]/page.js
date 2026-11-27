import { notFound } from "next/navigation";

import getArticlesByBrand from "@/lib/brands/getArticlesByBrand";

import ArticleCategorySection from "@/components/ArticleCategorySection";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const brand = getArticlesByBrand(slug);

  if (!brand) {
    return {};
  }

  return {
    title: `${brand.name} Watches: Reviews & Articles`,
    description: brand.summary,
  };
}

export default async function BrandPage({ params }) {
  const { slug } = await params;

  const brand = getArticlesByBrand(slug);

  if (!brand) {
    notFound();
  }

  return (
    <main>
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            {brand.name} Watches
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            {brand.summary}
          </p>
        </header>
      </section>

      <ArticleCategorySection
        title={`${brand.name} Articles`}
        description={`Explore our ${brand.name} watch reviews, guides, and in-depth articles.`}
        articles={brand.articles}
      />
    </main>
  );
}
