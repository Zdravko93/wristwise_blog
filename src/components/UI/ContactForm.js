"use client";

import { useState, useRef } from "react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const submissionLock = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();

    // Prevent duplicate submissions
    if (submissionLock.current) return;

    submissionLock.current = true;
    setIsSubmitting(true);
    setFeedback(null);

    const form = event.currentTarget;

    // Collect form values
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      // Send data to our backend
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Safely parse the response
      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error("Something went wrong. Please try again later.");
      }

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      // Successful submission
      setFeedback({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      form.reset();
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.message || "Could not send your message. Please try again.",
      });
    } finally {
      // Release submission lock
      submissionLock.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      {/* HONEYPOT - spam protection */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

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
          maxLength={100}
          required
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200 focus-visible:ring-2 focus-visible:ring-orange-200/30"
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
          maxLength={254}
          required
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200 focus-visible:ring-2 focus-visible:ring-orange-200/30"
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
          maxLength={150}
          required
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200 focus-visible:ring-2 focus-visible:ring-orange-200/30"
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
          maxLength={5000}
          required
          className="w-full resize-y rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-200 focus-visible:ring-2 focus-visible:ring-orange-200/30"
          placeholder="Write your message..."
        />
      </div>

      {/* FEEDBACK */}
      {feedback && (
        <p
          role={feedback.type === "error" ? "alert" : "status"}
          aria-live={feedback.type === "error" ? "assertive" : "polite"}
          className={
            feedback.type === "success"
              ? "text-sm text-green-400"
              : "text-sm text-red-400"
          }
        >
          {feedback.message}
        </p>
      )}

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-full bg-orange-200 px-6 py-3 font-medium text-black transition hover:bg-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
