import navigation from "@/data/navigation";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

import classes from "./NavBar.module.css";

export default function NavBar() {
  return (
    <nav aria-label="Main navigation" className={classes.navbar}>
      <div className="container">
        <DesktopNav items={navigation} />
        <MobileNav items={navigation} />
      </div>
    </nav>
  );
}
