import { notFound } from "next/navigation";

import getArticlesByLearn from "@/lib/articles/getArticlesByLearn";
import getArticlesByLearnTopic from "@/lib/articles/getArticlesByLearnTopic";

import ArticleCategorySection from "@/components/ArticleCategorySection";
import ComingSoonNotice from "@/components/UI/ComingSoonNotice";

async function getLearnPageData(slug) {
  // First, check whether the slug belongs to a collection.
  const collection = getArticlesByLearn(slug);

  if (collection) {
    return {
      data: collection,
      type: "collection",
    };
  }

  // If not, check whether it belongs to an individual topic.
  const topic = getArticlesByLearnTopic(slug);

  if (topic) {
    return {
      data: topic,
      type: "topic",
    };
  }

  return null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const result = await getLearnPageData(slug);

  if (!result) {
    return {};
  }

  const { data } = result;

  return {
    title: data.seo?.title ?? data.title,
    description: data.seo?.description ?? data.description,
  };
}

export default async function LearnPage({ params }) {
  const { slug } = await params;

  const result = await getLearnPageData(slug);

  if (!result) {
    notFound();
  }

  const { data, type } = result;

  const sectionTitle =
    type === "collection" ? `${data.title} Guides` : `${data.title} Articles`;

  const sectionDescription =
    type === "collection"
      ? `Explore our educational guides about ${data.title.toLowerCase()}.`
      : `Explore our articles about ${data.title.toLowerCase()}.`;

  return (
    <main>
      {/* LEARN INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            {data.title}
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            {data.description}
          </p>
        </header>
      </section>

      {/* LEARN ARTICLES */}
      {data.articles.length > 0 ? (
        <ArticleCategorySection
          title={sectionTitle}
          articles={data.articles}
          description={sectionDescription}
        />
      ) : (
        <ComingSoonNotice text="content" />
      )}
    </main>
  );
}
