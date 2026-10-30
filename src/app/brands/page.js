import brands from "@/data/brands";

import BrandCard from "@/components/cards/BrandCard";

export default function BrandsPage() {
  return (
    <section className="container py-16">
      <header className="mt-20 mb-10">
        <h1 className="text-4xl font-semibold text-orange-200">Watch Brands</h1>

        <p className="mt-3 text-zinc-400 max-w-2xl">
          Browse the manufacturers we cover, from affordable everyday watches to
          respected mechanical watchmakers.
        </p>
      </header>

      <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {brands.map((brand) => (
          <BrandCard key={brand.slug} brand={brand} />
        ))}
      </div>
    </section>
  );
}
