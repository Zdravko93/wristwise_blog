// import NewsletterForm from "./NewsletterForm";

export default function NewsletterSection() {
  return (
    <section>
      <div className="container">
        <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-800 bg-zinc-950 px-8 py-16 text-center">
          <header>
            <p className="mb-4 text-sm uppercase tracking-[0.25em] text-orange-200">
              The Wristwise Newsletter
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
              A little more watch knowledge.
            </h2>
            <p className="mt-5 mx-auto max-w-2xl text-zinc-400 md:text-lg">
              Thoughtful watch reviews, practical buying advice and interesting
              discoveries. Delivered occasionally, straight to your inbox.
            </p>
          </header>
          <ul className="mt-10 flex flex-col gap-3 text-zinc-300 md:flex-row md:justify-center md:gap-8">
            <li>
              <span className="mr-2 text-orange-200" aria-hidden="true">
                ✓
              </span>
              Independent insights
            </li>
            <li>
              <span className="mr-2 text-orange-200" aria-hidden="true">
                ✓
              </span>
              Useful buying advice
            </li>
            <li>
              <span className="mr-2 text-orange-200" aria-hidden="true">
                ✓
              </span>
              No unnecessary noise
            </li>
          </ul>
          <div className="mt-10">
            {/* <NewsletterForm /> */}
            <p className="text-sm text-zinc-400">
              My newsletter is coming soon. Stay tuned!
            </p>
          </div>
          {/* <p className="mt-6 text-sm text-zinc-500">
            Occasional emails. Unsubscribe anytime.
          </p> */}
          <p className="mt-6 text-sm text-zinc-500">
            More watch knowledge, useful insights, and updates from Wristwise -
            coming soon
          </p>
        </div>
      </div>
    </section>
  );
}
