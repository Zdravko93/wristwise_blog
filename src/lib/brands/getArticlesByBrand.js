import articles from "@/data/articles";
import brands from "@/data/brands";

import getBrandBySlug from "./getBrandBySlug";

export default function getArticlesByBrand(slug) {
  const brand = getBrandBySlug(brands, slug);

  if (!brand) return null;

  const brandArticles = articles.filter(
    (article) => article.brand === brand.name,
  );

  return {
    ...brand,
    articles: brandArticles,
  };
}
