export default function getTableOfContents(blocks = []) {
  if (!Array.isArray(blocks)) return [];

  return blocks
    .filter((block) => block.type === "heading")
    .map((block) => {
      const id = block.text
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "");

      return {
        id,
        text: block.text,
      };
    });
}
