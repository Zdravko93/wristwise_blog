import { notFound } from "next/navigation";
import Image from "next/image";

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
      {/* BRAND INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <div className="mt-20 grid gap-10 md:grid-cols-2 items-center">
          {/* BRAND INFORMATION */}
          <header className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
              {brand.name} Watches
            </h1>

            <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
              {brand.summary}
            </p>

            {brand.articles.length === 0 && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />

                <span className="text-sm text-zinc-300">
                  More content coming soon
                </span>
              </div>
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

// import { notFound } from "next/navigation";

// import getArticlesByCollection from "@/lib/articles/getArticlesByCollection";

// import ArticleCategorySection from "@/components/ArticleCategorySection";

// export async function generateMetadata({ params }) {
//   const { slug } = await params;

//   const collection = getArticlesByCollection(slug);

//   if (!collection) {
//     return {};
//   }

//   return {
//     title: collection.seo.title,
//     description: collection.seo.description,
//   };
// }

// export default async function BuyingGuideCollectionPage({ params }) {
//   const { slug } = await params;

//   const collection = getArticlesByCollection(slug);

//   console.log("SLUG:", slug);
//   console.log("COLLECTION:", collection);

//   if (!collection) {
//     notFound();
//   }

//   return (
//     <main>
//       <section className="container pt-20 mb-16">
//         <header className="max-w-3xl mt-20 mb-14">
//           <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
//             {collection.title}
//           </h1>

//           <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
//             {collection.description}
//           </p>
//         </header>
//       </section>

//       <ArticleCategorySection
//         title={`${collection.title} Buying Guides`}
//         description={`Explore my buying guides about ${collection.title.toLowerCase()}.`}
//         articles={collection.articles}
//       />
//     </main>
//   );
// }
