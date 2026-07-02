export default function ArticleStructuredData({ article, siteConfig }) {
  const articleUrl = `${siteConfig.url}/articles/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",

    headline: article.title,

    description: article.excerpt,

    image: [`${siteConfig.url}${article.image}`],

    datePublished: article.publishedAt,

    author: {
      "@type": "Organization",
      name: article.author,
    },

    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },

    mainEntityOfPage: articleUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}
