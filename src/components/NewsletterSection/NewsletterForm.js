"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");

  return (
    <form className="mx-auto flex max-w-2xl flex-col gap-4 md:flex-row">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="
          flex-1
          rounded-xl
          border
          border-zinc-700
          bg-zinc-900
          px-5
          py-4
          text-white
          placeholder:text-zinc-500
          outline-none
          transition
          focus:border-orange-200
        "
      />

      <button
        type="submit"
        className="
          rounded-xl
          bg-orange-200
          px-8
          py-4
          font-medium
          cursor-pointer
          text-black
          transition
          hover:bg-orange-300
        "
      >
        Subscribe
      </button>
    </form>
  );
}
