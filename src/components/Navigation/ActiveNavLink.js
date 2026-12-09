"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ActiveNavLink = forwardRef(function ActiveNavLink(
  { href, children, className = "", onClick, ...props },
  ref,
) {
  const pathname = usePathname();

  const normalizePath = (path) =>
    path === "/" ? "/" : path.replace(/\/+$/, "");

  const currentPath = normalizePath(pathname);
  const targetPath = normalizePath(href);

  const isExactMatch = currentPath === targetPath;

  const isActive =
    isExactMatch ||
    (targetPath !== "/" && currentPath.startsWith(`${targetPath}/`));

  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      data-active={isActive ? "true" : "false"}
      aria-current={isExactMatch ? "page" : undefined}
      {...props}
      onClick={(event) => {
        onClick?.(event);

        if (event.detail > 0) {
          event.currentTarget.blur();
        }
      }}
    >
      {children}
    </Link>
  );
});

export default ActiveNavLink;
