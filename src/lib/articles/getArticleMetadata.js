import siteConfig from "@/config/site";

export default function getArticleMetadata(article) {
  if (!article) return {};

  const articleUrl = `${siteConfig.url}/articles/${article.slug}`;

  return {
    title: article.title,

    description: article.excerpt || siteConfig.description,

    alternates: {
      canonical: articleUrl,
    },

    openGraph: {
      title: article.title,
      description: article.excerpt || siteConfig.description,

      url: articleUrl,

      siteName: siteConfig.name,

      type: "article",

      images: [
        {
          url: article.image || siteConfig.defaultOgImage,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: article.title,

      description: article.excerpt || siteConfig.description,

      images: [article.image || siteConfig.defaultOgImage],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}
