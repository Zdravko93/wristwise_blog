export default function getReadingTime(blocks = []) {
  if (!Array.isArray(blocks)) return "1 min read";

  const WORDS_PER_MINUTE = 200;

  let wordCount = 0;

  blocks.forEach((block) => {
    if (block.type === "paragraph" || block.type === "heading") {
      wordCount += (block.text || "").trim().split(/\s+/).length;
    }
  });

  const minutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));

  return `${minutes} min read`;
}
