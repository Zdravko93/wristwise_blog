import Image from "next/image";
import Link from "next/link";
import navigation from "@/data/navigation";

import classes from "../Navigation/NavBar.module.css";

export default function Footer() {
  return (
    <footer className="mt-24 border-t py-12">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:grid-cols-2 md:grid-cols-4">
        {/* Brand */}
        <div>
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
          <p className="mt-2 max-w-xs text-sm text-gray-500">
            Honest watch reviews, guides, and advice - without the hype.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-sm font-semibold">Explore</h4>

          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            {navigation
              .filter((item) =>
                [
                  "Reviews",
                  "Buying Guides",
                  "Brands",
                  "Comparisons",
                  "Learn",
                ].includes(item.title),
              )
              .map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-sm font-semibold">Resources</h4>

          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            {/* <li>
              <Link
                href="/learn/watch-movements"
                className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
              >
                Watch Movements
              </Link>
            </li>

            <li>
              <Link
                href="/learn/water-resistance"
                className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
              >
                Water Resistance
              </Link>
            </li>

            <li>
              <Link
                href="/learn/watch-terminology"
                className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
              >
                Watch Terminology
              </Link>
            </li> */}

            <li>
              <Link
                href="/learn"
                className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
              >
                View All Learn Articles →
              </Link>
            </li>
          </ul>
        </div>

        {/* More */}
        <div>
          <h4 className="text-sm font-semibold">About</h4>

          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li>
              <Link
                href="/about"
                className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
              >
                About Wristwise
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                href="/privacy-policy"
                className="text-gray-600 transition-colors duration-200 hover:text-orange-200"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 border-t pt-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Wristwise. All rights reserved.
      </div>
    </footer>
  );
}
