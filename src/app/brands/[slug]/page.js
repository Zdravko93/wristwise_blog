import { notFound } from "next/navigation";
import Image from "next/image";

import getArticlesByBrand from "@/lib/brands/getArticlesByBrand";

import ArticleCategorySection from "@/components/ArticleCategorySection";
import ComingSoonNotice from "@/components/UI/ComingSoonNotice";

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
      {/* BRAND INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <div className="mt-20 grid gap-10 md:grid-cols-2 items-center">
          {/* BRAND INFORMATION */}
          <header className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
              {brand.name} Watches
            </h1>

            <p className="mt-5 mb-16 text-zinc-400 md:text-lg leading-relaxed">
              {brand.summary}
            </p>

            {brand.articles.length === 0 && (
              <ComingSoonNotice text="content" container={false} />
            )}
          </header>

          {/* BRAND IMAGE */}
          <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-800">
            <Image
              src={brand.image}
              alt={`${brand.name} watches`}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* BRAND ARTICLES */}
      <ArticleCategorySection
        title={`${brand.name} Articles`}
        description={`Explore our ${brand.name} watch reviews, guides, and in-depth articles.`}
        articles={brand.articles}
      />
    </main>
  );
}
