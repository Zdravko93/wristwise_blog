import Link from "next/link";

export default function ClosingCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,120,0.08),transparent_60%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 text-center md:py-32">
        <p className="mx-auto max-w-2xl text-2xl font-medium leading-relaxed text-white md:text-3xl">
          Good watches.
          <br />
          Honest advice.
          <br />
          Less nonsense.
        </p>

        <Link
          href="/buying-guides"
          className="mt-8 inline-flex rounded-full bg-orange-200 px-6 py-3 font-medium text-black transition hover:bg-orange-300"
        >
          Explore Buying Guides
        </Link>
      </div>
    </section>
  );
}
