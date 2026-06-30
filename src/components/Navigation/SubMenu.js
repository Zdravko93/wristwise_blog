import Link from "next/link";

export default function SubMenu({ items, basePath, className, onNavigate }) {
  if (!items) return null;

  return (
    <ul className={className}>
      {items.map((item) => {
        const href =
          item.href ??
          (item.slug && basePath ? `${basePath}/${item.slug}` : null);

        if (!href) return null;

        return (
          <li key={item.title}>
            <Link href={href} onClick={onNavigate}>
              {item.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
