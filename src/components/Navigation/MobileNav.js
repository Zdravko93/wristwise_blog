"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import SubMenu from "./SubMenu";
import classes from "./NavBar.module.css";

export default function MobileNav({ items }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const toggleSection = (title) => {
    setExpanded((prev) => (prev === title ? null : title));
  };

  const closeMenu = () => {
    setIsOpen(false);
    setExpanded(null);
  };

  useEffect(() => {
    console.log("expanded status is:", expanded);
  }, [expanded]);

  return (
    <div className={classes.mobileNav}>
      <button
        className={`${classes.burger} ${isOpen ? classes.open : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        <span className={classes.burgerLine} />
        <span className={classes.burgerLine} />
        <span className={classes.burgerLine} />
      </button>

      {isOpen && (
        <ul className={classes.mobileMenu}>
          {items.map((item) => (
            <li key={item.title}>
              <div className={classes.mobileItem}>
                <Link href={item.href} onClick={closeMenu}>
                  {item.title}
                </Link>

                {item.items && (
                  <button
                    className={classes.expandBtn}
                    onClick={() => toggleSection(item.title)}
                  >
                    {expanded === item.title ? "−" : "+"}
                  </button>
                )}
              </div>

              {item.items && (
                <SubMenu
                  items={item.items}
                  basePath={item.href}
                  className={`${classes.mobileDropdown} ${
                    expanded === item.title ? classes.open : ""
                  }`}
                  onNavigate={closeMenu}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
