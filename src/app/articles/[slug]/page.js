import { notFound } from "next/navigation";
import Image from "next/image";

import articles from "@/data/articles";

import siteConfig from "@/config/site";

import getArticleBySlug from "@/lib/articles/getArticleBySlug";
import getArticles from "@/lib/articles/getArticles";
import getArticleMetadata from "@/lib/articles/getArticleMetadata";
import getReadingTime from "@/lib/articles/getReadingTime";
import getTableOfContents from "@/lib/articles/getTableOfContents";

import ArticleCard from "@/components/cards/ArticleCard";
import ArticleContent from "@/components/Articles/ArticleContent";
import ArticleHeader from "@/components/Articles/ArticleHeader";
import RelatedArticles from "@/components/Articles/RelatedArticles/RelatedArticles";
import TableOfContents from "@/components/Articles/TableOfContents";
import ReadingProgressBar from "@/components/Articles/ReadingProgressBar";
import ArticleStructuredData from "@/components/SEO/ArticleStructureData";

import BreadcrumbStructuredData from "@/components/SEO/BreadcrumbStructuredData";

export async function generateMetadata({ params }) {
  const article = getArticleBySlug(articles, params.slug);
  return getArticleMetadata(article);
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(articles, slug);
  const toc = getTableOfContents(article.blocks);

  if (!article) return notFound();

  const relatedArticles = getArticles(articles, {
    type: "related",
    brand: article.brand,
    category: article.category,
    currentSlug: article.slug,
    limit: 6,
  });

  const brandArticles = getArticles(articles, {
    type: "brand",
    brand: article.brand,
    currentSlug: article.slug,
    limit: 3,
  });

  const categoryArticles = getArticles(articles, {
    type: "category",
    category: article.category,
    brand: article.brand,
    currentSlug: article.slug,
    limit: 3,
  });

  return (
    <>
      <ArticleStructuredData article={article} siteConfig={siteConfig} />

      <BreadcrumbStructuredData article={article} />

      <ReadingProgressBar />

      <article className="container mx-auto max-w-3xl px-4 py-14">
        <ArticleHeader
          title={article.title}
          category={article.category}
          excerpt={article.excerpt}
          author={article.author}
          publishedAt={article.publishedAt}
          readTime={getReadingTime(article.blocks)}
        />

        <div className="sticky top-18">
          <TableOfContents items={toc} />
        </div>

        <Image
          src={article.image}
          alt={article.title}
          width={1200}
          height={600}
          className="mt-10 rounded-lg object-cover"
        />

        <ArticleContent blocks={article.blocks} />

        {/* RELATED */}
        <RelatedArticles articles={relatedArticles} />

        {/* BRAND */}
        {brandArticles.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-semibold mb-6">
              More from {article.brand}
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {brandArticles.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        )}

        {/* CATEGORY */}
        {categoryArticles.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-semibold mb-6">
              More in {article.category}
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {categoryArticles.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
