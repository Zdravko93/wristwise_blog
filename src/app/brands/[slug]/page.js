import { notFound } from "next/navigation";
import Image from "next/image";

import brands from "@/data/brands";
import articles from "@/data/articles";

import getBrandBySlug from "@/lib/brands/getBrandBySlug";
import getArticles from "@/lib/articles/getArticles";
import getFeaturedArticleByBrand from "@/lib/articles/getFeaturedArticleByBrand";
import groupArticlesByCategory from "@/lib/articles/groupArticlesByCategory";

import ArticleCard from "@/components/cards/ArticleCard";

export default async function BrandPage({ params }) {
  const { slug } = await params;

  const brand = getBrandBySlug(brands, slug);

  if (!brand) return notFound();

  const brandArticles = getArticles(articles, {
    type: "brand",
    brand: brand.name,
    limit: 12,
  });

  const featured = getFeaturedArticleByBrand(brandArticles, brand.name);

  const grouped = groupArticlesByCategory(
    brandArticles.filter((a) => a !== featured),
  );

  return (
    <section className="container py-16">
      {/* HEADER */}
      <header className="mb-12">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-lg border border-zinc-800 overflow-hidden bg-zinc-950">
            <Image
              src={brand.logo}
              alt={brand.name}
              fill
              className="object-contain p-2"
            />
          </div>

          <div>
            <h1 className="text-4xl font-semibold">{brand.name}</h1>
            <p className="mt-2 text-zinc-400 max-w-2xl">{brand.description}</p>
          </div>
        </div>
      </header>

      {/* ARTICLES */}
      {brandArticles.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {brandArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-zinc-500">
          No articles available for this brand yet.
        </p>
      )}
    </section>
  );
}
