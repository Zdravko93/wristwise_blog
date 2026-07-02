import articles from "@/data/articles";
import siteConfig from "@/config/site";

export default function sitemap() {
  const articlePages = articles.map((article) => ({
    url: `${siteConfig.url}/articles/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },

    ...articlePages,
  ];
}
