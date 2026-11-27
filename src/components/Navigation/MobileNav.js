"use client";

import { useState, useEffect, useRef } from "react";
import ActiveNavLink from "./ActiveNavLink";

import SubMenu from "./SubMenu";
import classes from "./NavBar.module.css";

export default function MobileNav({ items }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const burgerRef = useRef(null);
  const firstLinkRef = useRef(null);
  const menuRef = useRef(null);

  const toggleSection = (title) => {
    setExpanded((prev) => (prev === title ? null : title));
  };

  const closeMenu = () => {
    setIsOpen(false);
    setExpanded(null);

    burgerRef.current?.focus();
  };

  // Disable background scrolling when menu opens
  // Restore previous scrolling behaviour when it closes
  // Clean up automatically when the component unmounts
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close menu on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Move focus into the menu when it opens
  useEffect(() => {
    if (isOpen) {
      firstLinkRef.current?.focus();
    }
  }, [isOpen]);

  // Focus trap - mobile menu modal
  useEffect(() => {
    if (!isOpen) return;

    const handleTabKey = (event) => {
      if (event.key !== "Tab") return;

      const focusableElements = menuRef.current?.querySelectorAll(
        'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])',
      );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleTabKey);

    return () => {
      document.removeEventListener("keydown", handleTabKey);
    };
  }, [isOpen]);

  return (
    <div className={classes.mobileNav}>
      <button
        ref={burgerRef}
        type="button" // prevent accidental form submission
        className={`${classes.burger} ${isOpen ? classes.open : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        <span className={classes.burgerLine} />
        <span className={classes.burgerLine} />
        <span className={classes.burgerLine} />
      </button>

      {isOpen && (
        <>
          {/* Close mobile menu on backdrop click  */}
          <div className={classes.backdrop} onClick={closeMenu} />

          <ul
            ref={menuRef}
            id="mobile-navigation"
            className={classes.mobileMenu}
          >
            {items.map((item, index) => (
              <li key={item.title} className="">
                <div className={classes.mobileItem}>
                  <ActiveNavLink
                    ref={index === 0 ? firstLinkRef : null}
                    href={item.href}
                    onClick={closeMenu}
                    className="text-sm cursor-pointer rounded-lg text-black p-2 
                             transition-colors duration-200 ease-in-out
                           hover:bg-amber-50
                           hover:text-amber-900
                             hover:shadow-sm"
                  >
                    {item.title}
                  </ActiveNavLink>

                  {item.items && (
                    <button
                      type="button" // prevent accidental form submission
                      className={classes.expandBtn}
                      onClick={() => toggleSection(item.title)}
                      aria-label={`${
                        expanded === item.title ? "Collapse" : "Expand"
                      } ${item.title}`}
                      aria-expanded={expanded === item.title}
                      aria-controls={`submenu-${item.title}`}
                    >
                      {expanded === item.title ? "−" : "+"}
                    </button>
                  )}
                </div>

                {item.items && (
                  <SubMenu
                    id={`submenu-${item.title}`}
                    items={item.items}
                    basePath={item.href}
                    className={`${classes.mobileDropdown} ${
                      expanded === item.title ? classes.open : ""
                    } text-sm`}
                    onNavigate={closeMenu}
                    isExpanded={expanded === item.title}
                  />
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
