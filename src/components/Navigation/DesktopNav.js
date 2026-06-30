import Link from "next/link";
import SubMenu from "./SubMenu";
import classes from "./NavBar.module.css";

export default function DesktopNav({ items }) {
  return (
    <ul className={`${classes.navList} ${classes.desktopNav}`}>
      {items.map((item) => (
        <li key={item.title} className={classes.navItem}>
          <Link href={item.href}>{item.title}</Link>

          {item.items && (
            <SubMenu
              items={item.items}
              basePath={item.href}
              className={classes.dropdown}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
