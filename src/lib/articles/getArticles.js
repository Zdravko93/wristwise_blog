export default function getArticles(articles, options = {}) {
  if (!Array.isArray(articles) || !articles.length) return [];

  const { type = "latest", category, brand, currentSlug, limit = 6 } = options;

  let result = [...articles];

  // remove current article if needed
  if (currentSlug) {
    result = result.filter((a) => a.slug !== currentSlug);
  }

  // TYPE: latest
  if (type === "latest") {
    result = result.sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt),
    );
  }

  // TYPE: category
  if (type === "category" && category) {
    result = result.filter((a) => a.category === category);
  }

  // TYPE: brand
  if (type === "brand" && brand) {
    result = result.filter((a) => a.brand === brand);
  }

  // TYPE: related
  if (type === "related") {
    result = result.filter((a) => {
      if (brand && category) {
        return a.brand === brand || a.category === category;
      }

      if (brand) return a.brand === brand;
      if (category) return a.category === category;

      return true;
    });
  }

  return result.slice(0, limit);
}
