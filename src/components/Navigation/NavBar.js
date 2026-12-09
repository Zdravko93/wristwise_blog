import Image from "next/image";
import Link from "next/link";

import navigation from "@/data/navigation";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

import classes from "./NavBar.module.css";

export default function NavBar() {
  return (
    <nav aria-label="Main navigation" className={classes.navbar}>
      <div className={`container ${classes.navbarInner}`}>
        <Link href="/" aria-label="Wristwise homepage">
          <Image
            src="/wristwise_logotype.svg"
            alt="Wristwise"
            width={180}
            height={50}
            priority
            className={classes.logo}
          />
        </Link>

        <DesktopNav items={navigation} />
        <MobileNav items={navigation} />
      </div>
    </nav>
  );
}
