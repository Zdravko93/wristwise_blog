"use client";

export default function TableOfContents({ items = [] }) {
  if (!items.length) return null;

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <aside className="mb-12 p-4 border rounded-lg bg-gray-50">
      <h3 className="text-sm font-semibold mb-3">Contents</h3>

      <ul className="space-y-2 text-sm text-gray-600">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleClick(item.id)}
              className="hover:text-black transition-colors text-left"
            >
              {item.text}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
