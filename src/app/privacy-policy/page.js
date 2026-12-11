export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how I handle personal information and protect your privacy when visiting my blog.",
};

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <article>
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>

          <p className="mt-3 text-sm">Last updated: December 11, 2026</p>
        </header>

        <div className="space-y-10 leading-7">
          {/* 1. Introduction */}
          <section aria-labelledby="introduction">
            <h2 id="introduction" className="mb-4 text-2xl font-semibold">
              1. Introduction
            </h2>

            <p>Welcome to Wristwise!</p>

            <p className="mt-3">
              Your privacy matters to me. This Privacy Policy explains how I
              handle personal information when you visit my website or contact
              me through the contact form.
            </p>

            <p className="mt-3">
              I aim to collect as little personal information as possible and
              use it only when necessary for the functionality of my website and
              communication with visitors.
            </p>
          </section>

          {/* 2. Information I Collect */}
          <section aria-labelledby="information-collected">
            <h2
              id="information-collected"
              className="mb-4 text-2xl font-semibold"
            >
              2. Information I Collect
            </h2>

            <p>
              You can browse my website without creating an account or providing
              any personal information.
            </p>

            <p className="mt-3">
              If you choose to contact me through the contact form, you may
              provide personal information such as:
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Your name.</li>
              <li>Your email address.</li>
              <li>The contents of your message.</li>
            </ul>

            <p className="mt-3">
              I do not operate a personal database to store contact form
              submissions. However, submitted information is processed through
              the services described below and may be stored in my email inbox.
            </p>
          </section>

          {/* 3. Contact Form and Third-Party Services */}
          <section aria-labelledby="third-party-services">
            <h2
              id="third-party-services"
              className="mb-4 text-2xl font-semibold"
            >
              3. Contact Form and Third-Party Services
            </h2>

            <p>
              My contact form uses{" "}
              <a
                href="https://resend.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Resend
              </a>{" "}
              to process and deliver messages directly to my email inbox.
            </p>

            <p className="mt-3">
              When you submit a message, the information you provide is sent
              through my website's backend/API route and processed by Resend for
              the purpose of delivering that message.
            </p>

            <p className="mt-3">
              Resend may process and retain certain information in accordance
              with its own privacy policy and data retention practices.
            </p>

            <p className="mt-3">You can review Resend's Privacy Policy here:</p>

            <p className="mt-2">
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Resend Privacy Policy
              </a>
            </p>

            <p className="mt-5">
              My website is intended to be hosted on{" "}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Vercel
              </a>
              , which provides the hosting and deployment infrastructure. Vercel
              may process certain technical information, such as IP addresses
              and server request data, as part of providing its services.
            </p>

            <p className="mt-3">You can review Vercel's Privacy Policy here:</p>

            <p className="mt-2">
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Vercel Privacy Policy
              </a>
            </p>
          </section>

          {/* 4. Cookies and Tracking */}
          <section aria-labelledby="cookies">
            <h2 id="cookies" className="mb-4 text-2xl font-semibold">
              4. Cookies and Tracking
            </h2>

            <p>
              I do not intentionally use cookies for advertising, behavioral
              tracking, or analytics purposes.
            </p>

            <p className="mt-3">
              However, certain technical services used to operate my website may
              process technical information necessary for website functionality,
              hosting, and security.
            </p>
          </section>

          {/* 5. Data Sharing */}
          <section aria-labelledby="data-sharing">
            <h2 id="data-sharing" className="mb-4 text-2xl font-semibold">
              5. Data Sharing
            </h2>

            <p>I do not sell, rent, or trade personal information.</p>

            <p className="mt-3">
              Information submitted through my contact form is shared with
              Resend solely for the purpose of delivering your message.
            </p>

            <p className="mt-3">
              My hosting provider and other technical service providers may also
              process information as necessary to provide their services.
            </p>
          </section>

          {/* 6. Data Retention */}
          <section aria-labelledby="data-retention">
            <h2 id="data-retention" className="mb-4 text-2xl font-semibold">
              6. Data Retention
            </h2>

            <p>
              Messages delivered to my email inbox may remain stored for as long
              as necessary to respond to inquiries and maintain relevant
              correspondence.
            </p>

            <p className="mt-3">
              Resend and Vercel may also retain certain information according to
              their respective privacy policies and retention practices.
            </p>
          </section>

          {/* 7. Your Privacy Rights */}
          <section aria-labelledby="privacy-rights">
            <h2 id="privacy-rights" className="mb-4 text-2xl font-semibold">
              7. Your Privacy Rights
            </h2>

            <p>
              Depending on applicable data protection laws, you may have the
              right to:
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Request access to your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of your personal information.</li>
              <li>Object to certain types of data processing.</li>
              <li>Withdraw consent where processing is based on consent.</li>
            </ul>

            <p className="mt-3">
              If you have questions or wish to exercise your privacy rights, you
              can contact me using the email address below.
            </p>
          </section>

          {/* 8. External Links */}
          <section aria-labelledby="external-links">
            <h2 id="external-links" className="mb-4 text-2xl font-semibold">
              8. External Links
            </h2>

            <p>
              My website may contain links to external websites. I am not
              responsible for their content or privacy practices.
            </p>

            <p className="mt-3">
              I recommend reviewing the privacy policies of external websites
              you visit.
            </p>
          </section>

          {/* 9. Changes to This Privacy Policy */}
          <section aria-labelledby="policy-changes">
            <h2 id="policy-changes" className="mb-4 text-2xl font-semibold">
              9. Changes to This Privacy Policy
            </h2>

            <p>
              I may update this Privacy Policy from time to time to reflect
              changes to my website, services, or applicable legal requirements.
            </p>

            <p className="mt-3">
              Any updates will be published on this page, together with the
              revised date.
            </p>
          </section>

          {/* 10. Contact */}
          <section aria-labelledby="contact">
            <h2 id="contact" className="mb-4 text-2xl font-semibold">
              10. Contact
            </h2>

            <p>
              If you have any questions about this Privacy Policy or how your
              personal information is handled, feel free to contact me at:
            </p>

            <address className="mt-4 space-y-2 not-italic">
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:your-email@example.com"
                  className="underline underline-offset-4"
                >
                  your-email@example.com
                </a>
              </p>

              <p>
                <strong>Website:</strong>{" "}
                <a
                  href="https://yourwebsite.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  yourwebsite.com
                </a>
              </p>
            </address>
          </section>
        </div>
      </article>
    </main>
  );
}
