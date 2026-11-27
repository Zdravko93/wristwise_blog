export default function ListBlock({ block }) {
  const items = block?.items;
  const ordered = block?.ordered;

  if (!items || !Array.isArray(items)) return null;

  const List = ordered ? "ol" : "ul";

  return (
    <List
      className={`my-6 pl-6 text-lg leading-8 text-neutral-300 marker:text-orange-400 ${
        ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {items.map((item, index) => (
        <li key={index} className="mb-2">
          {item}
        </li>
      ))}
    </List>
  );
}
