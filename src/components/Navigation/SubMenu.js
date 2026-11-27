import ActiveNavLink from "./ActiveNavLink";

export default function SubMenu({
  items,
  basePath,
  className,
  onNavigate,
  id,
  isExpanded,
}) {
  if (!items) return null;

  return (
    <ul id={id} className={className} inert={isExpanded === false}>
      {items.map((item) => {
        const href =
          item.href ??
          (item.slug && basePath ? `${basePath}/${item.slug}` : null);

        if (!href) return null;

        return (
          <li key={item.title}>
            <ActiveNavLink
              href={href}
              onClick={onNavigate}
              className="block rounded-md px-3 py-2 text-sm text-gray-600 
                         transition-colors duration-200 ease-out 
                         hover:bg-amber-50 hover:text-amber-900 hover:shadow-small"
            >
              {item.title}
            </ActiveNavLink>
          </li>
        );
      })}
    </ul>
  );
}
