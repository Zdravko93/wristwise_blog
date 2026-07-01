const articles = [
  {
    id: 1,
    featured: true,
    title: "Best Automatic Watches Under $500",
    slug: "best-automatic-watches-under-500",
    excerpt:
      "Our favorite automatic watches under $500 for beginners and enthusiasts.",
    image: "/articles/seiko-presage.webp",
    category: "Buying Guides",
    brand: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-06-20",
    readTime: "8 min read",
    blocks: [
      {
        type: "heading",
        text: "Introduction",
      },
      {
        type: "paragraph",
        text: "Automatic watches remain one of the most rewarding ways to enter the world of mechanical timepieces. Unlike quartz watches, they are powered by the movement of your wrist, combining engineering, craftsmanship, and tradition into something you can wear every day. The good news is that you don't need to spend thousands of dollars to experience that feeling.",
      },
      {
        type: "paragraph",
        text: "Today, brands such as Seiko, Orient, Citizen, and Tissot offer excellent automatic watches at approachable prices. Whether you're buying your first mechanical watch or expanding an existing collection, there are outstanding options available for well under the $500 mark.",
      },
      {
        type: "image",
        src: "/articles/seiko-5.webp",
        alt: "Seiko 5 Sports watch",
        caption: "Seiko 5 Sports – a classic entry-level automatic",
      },
      {
        type: "paragraph",
        text: "Seiko has built a reputation...",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Buying Tip",
        text: "Buy from an authorized dealer.",
      },
      {
        type: "quote",
        text: "The best watch is the one you'll actually wear.",
        author: "Unknown",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Reliable automatic movement",
          "Excellent value for money",
          "Huge variety of styles",
          "Easy to service",
        ],
      },
      {
        type: "table",
        headers: ["Model", "Movement", "Price"],
        rows: [
          ["Seiko 5", "4R36", "$300"],
          ["Orient Kamasu", "F6922", "$330"],
          ["Citizen Tsuyosa", "8210", "$450"],
          ["Tissot PRX", "Powermatic 80", "$650"],
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Seiko 5 Review",
    slug: "seiko-5-review",
    image: "/articles/seiko-5.webp",
    category: "Reviews",
    brand: "Seiko",
    author: {
      name: "Wristwise Editorial",
    },
    publishedAt: "2026-06-27",
    readTime: "5 min read",
    blocks: [],
  },
  {
    id: 3,

    title: "Quartz vs Automatic",
    slug: "quartz-vs-automatic",
    image: "/articles/quartz-vs-automatic.webp",
    category: "Comparisons",
    brand: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-06-26",
    readTime: "6 min read",
    blocks: [],
  },
];

export default articles;
