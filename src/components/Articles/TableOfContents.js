"use client";

import { useEffect, useState } from "react";

export default function TableOfContents({ items = [] }) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const elements = items
      .map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }))
      .filter((x) => x.el);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = elements.length - 1; i >= 0; i--) {
        const { id, el } = elements[i];

        if (el.offsetTop <= scrollPosition) {
          setActiveId(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  if (!items.length) return null;

  return (
    <aside className="mb-12 p-5 border rounded-xl bg-gray-50">
      <h3 className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-4">
        Contents
      </h3>

      <ul className="space-y-2 text-sm text-gray-600">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() =>
                document
                  .getElementById(item.id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={`text-left transition-colors ${
                activeId === item.id
                  ? "font-semibold text-black"
                  : "text-gray-600 hover:text-black"
              } cursor-pointer`}
            >
              {item.text}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
