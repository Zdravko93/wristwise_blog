export default function ParagraphBlock({ block }) {
  const { text, links = [] } = block;

  if (!links.length) {
    return (
      <p className="mt-6 text-lg leading-8 text-neutral-300">{block.text}</p>
    );
  }

  // Sort links by their position in the text (data file)
  const sortedLinks = [...links]
    .map((link) => ({
      ...link,
      index: text.indexOf(link.text),
    }))
    .filter((link) => link.index !== -1)
    .sort((a, b) => a.index - b.index);

  const parts = [];
  let lastIndex = 0;

  sortedLinks.forEach((link, index) => {
    // Skip overlapping links
    if (link.index < lastIndex) return;

    parts.push(text.slice(lastIndex, link.index));

    parts.push(
      <a
        key={`${link.href}-${index}`}
        href={link.href}
        className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
      >
        {link.text}
      </a>,
    );

    lastIndex = link.index + link.text.length;
  });

  parts.push(text.slice(lastIndex));

  return <p className="mt-6 text-lg leading-8 text-neutral-300">{parts}</p>;
}
