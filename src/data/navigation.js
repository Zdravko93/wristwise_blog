const navigation = [
  {
    title: "Reviews",
    href: "/reviews",
  },

  {
    title: "Buying Guides",
    href: "/buying-guides",

    items: [
      // By Budget
      // { title: "Under $200", slug: "under-200" },
      // { title: "Under $300", slug: "under-300" },
      { title: "Under $500", slug: "under-500" },

      // By Style & Purpose
      { title: "First Automatic Watch", slug: "first-automatic-watch" },
      { title: "Dress Watches", slug: "dress-watches" },
      { title: "Dive Watches", slug: "dive-watches" },
      { title: "Field Watches", slug: "field-watches" },
    ],
  },

  {
    title: "Brands",
    href: "/brands",

    items: [
      { title: "Seiko", slug: "seiko" },
      { title: "Casio", slug: "casio" },
      { title: "Citizen", slug: "citizen" },
      { title: "Orient", slug: "orient" },
      { title: "Timex", slug: "timex" },
    ],
  },

  {
    title: "Comparisons",
    href: "/comparisons",

    items: [
      { title: "Seiko vs Citizen", slug: "seiko-vs-citizen" },
      { title: "Quartz vs Automatic", slug: "quartz-vs-automatic" },
      { title: "Orient vs Seiko", slug: "orient-vs-seiko" },
      { title: "Automatic vs Solar", slug: "automatic-vs-solar" },
    ],
  },

  {
    title: "Learn",
    href: "/learn",

    items: [
      { title: "Watch Movements", slug: "watch-movements" },
      { title: "Water Resistance", slug: "water-resistance" },
      { title: "Crystal Types", slug: "crystal-types" },
      { title: "Lug Width Guide", slug: "lug-width-guide" },
      { title: "Watch Sizes", slug: "watch-sizes" },
      { title: "Watch Terminology", slug: "watch-terminology" },
    ],
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export default navigation;
