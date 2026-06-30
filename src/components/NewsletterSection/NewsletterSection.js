import NewsletterForm from "./NewsletterForm";

export default function NewsletterSection() {
  return (
    <section>
      <div className="container">
        <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-800 bg-zinc-950 px-8 py-16 text-center">
          <header>
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
              Stay in the loop
            </h2>

            <p className="mt-5 mx-auto max-w-2xl text-zinc-400 md:text-lg">
              Get honest watch reviews, buying guides, comparisons and new
              articles delivered straight to your inbox.
            </p>
          </header>

          <ul className="mt-10 flex flex-col gap-3 text-zinc-300 md:flex-row md:justify-center md:gap-8">
            <li>✓ Honest reviews</li>
            <li>✓ Buying guides</li>
            <li>✓ No spam</li>
          </ul>

          <div className="mt-10">
            <NewsletterForm />
          </div>

          <p className="mt-6 text-sm text-zinc-500">
            Unsubscribe anytime. We respect your inbox.
          </p>
        </div>
      </div>
    </section>
  );
}
