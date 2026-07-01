import slugify from "@/lib/articles/slugify";

export default function getTableOfContents(blocks = []) {
  if (!Array.isArray(blocks)) return [];

  return blocks
    .filter((b) => b.type === "heading")
    .map((b) => ({
      id: slugify(b.text),
      text: b.text,
    }));
}
