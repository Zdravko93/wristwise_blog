import BrandCard from "../../cards/BrandCard";

export default function PopularBrandsSection({ brands = [] }) {
  if (!brands.length) return null;

  const popular = brands.slice(0, 5);

  return (
    <section className="py-16">
      <div className="container">
        <header className="mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold mb-3 text-orange-200">
            Popular Brands
          </h2>
          <p className="text-zinc-400 text-lg">
            Explore the most iconic watchmakers we cover.
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {popular.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
