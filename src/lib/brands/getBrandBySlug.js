export default function getBrandBySlug(brands, slug) {
  if (!brands?.length) return null;

  return brands.find((brand) => brand.slug === slug);
}
