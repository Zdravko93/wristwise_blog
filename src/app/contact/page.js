import Link from "next/link";

import ClosingCTA from "../../components/UI/ClosingCTA";

export const metadata = {
  title: "Contact | Wristwise",
  description:
    "Have a question, found something that needs correcting, or just want to talk watches? Get in touch with Wristwise.",
};

export default function ContactPage() {
  return (
    <main className="bg-zinc-950 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.10),transparent_60%)]" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-200">
              Get in touch
            </p>

            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Have something to say?
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
              Have a question, spotted something that doesn&apos;t look right,
              or just want to talk watches? I&apos;d like to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="border-t border-zinc-900">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT SIDE */}
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
                Before you write
              </p>

              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                What can you contact me about?
              </h2>

              <div className="mt-8 space-y-8 text-zinc-300">
                <div>
                  <h3 className="text-lg font-medium text-white">
                    Something on the site
                  </h3>

                  <p className="mt-2 leading-relaxed">
                    Found an error, outdated information, or something that
                    could be explained better? Let me know.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-white">
                    A watch or buying question
                  </h3>

                  <p className="mt-2 leading-relaxed">
                    Stuck between a few options or simply don&apos;t know where
                    to start? Feel free to ask. A good question might even
                    become a future article.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-white">Feedback</h3>

                  <p className="mt-2 leading-relaxed">
                    Something you like? Something you don&apos;t? I&apos;d
                    rather hear about it than guess.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-white">
                    Just want to say hello?
                  </h3>

                  <p className="mt-2 leading-relaxed">
                    That&apos;s fine too. Wristwise is being built from scratch,
                    and I&apos;d like to know the people reading it.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - FORM */}
            <div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:p-8">
                <h2 className="text-2xl font-semibold">Send me a message</h2>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  I&apos;ll do my best to read and respond when I can.
                </p>

                <form className="mt-8 space-y-6">
                  {/* NAME */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-zinc-200"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200"
                      placeholder="Your name"
                    />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-zinc-200"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200"
                      placeholder="you@example.com"
                    />
                  </div>

                  {/* SUBJECT */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-medium text-zinc-200"
                    >
                      Subject
                    </label>

                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200"
                      placeholder="What would you like to talk about?"
                    />
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-zinc-200"
                    >
                      Message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={7}
                      required
                      className="w-full resize-y rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200"
                      placeholder="Write your message..."
                    />
                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-orange-200 px-6 py-3 font-medium text-black transition hover:bg-orange-300 cursor-pointer"
                  >
                    Send message
                  </button>
                </form>

                <p className="mt-6 text-xs leading-relaxed text-zinc-500">
                  Your message will only be used to respond to your enquiry. It
                  won&apos;t automatically add you to the Wristwise newsletter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT EMAIL */}
      <section className="bg-zinc-900/40">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              Prefer email?
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              You can reach me directly.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-zinc-400">
              If you&apos;d rather use your own email client, that works too.
            </p>

            <a
              href="mailto:hello@wristwise.com"
              className="mt-8 inline-flex rounded-full border border-zinc-700 px-6 py-3 font-medium text-white transition hover:border-orange-200 hover:text-orange-200"
            >
              hello@wristwise.com
            </a>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <ClosingCTA />
    </main>
  );
}
