// Articles
import seiko5SportsSNZG15K1 from "./articleContents/seiko-5-sports-snzg15k1";
import seiko5Sports from "./articleContents/seiko-5-sports";
import whyAutomaticWatchesStillMatterIn2026 from "./articleContents/why-automatic-watches-still-matter-2026";
import seiko7S36Movement from "./articleContents/seiko7S36Movement";
import bestAutomaticWatches from "./articleContents/best-automatic-watches-under-$500";
import howAutomaticWatcheWork from "./articleContents/how-automatic-watches-work";
import quartzVsAutomaticWatches from "./articleContents/quartz-vs-automatic-watches";
import automaticWatchAccuracyGuide from "./articleContents/automatic-watch-accuracy-guide";
import firstAutomaticWatchBuyingGuide from "./articleContents/first-automatic-watch-buying-guide";
import waterResistanceExplained from "./articleContents/100m-water-resistance-explained";
import bestFieldWatchStraps from "./articleContents/best-field-watch-straps";

// Articles metadata
const articles = [
  // MY SEIKO 5 SPORTS SNZG15K1 REVIEW
  {
    featured: true,
    id: 1,
    title: "Seiko 5 Sports SNZG15K1: My First Automatic Watch",
    slug: "seiko-5-sports-snzg15k1-my-first-automatic-watch",
    excerpt:
      "My experience with the Seiko 5 Sports SNZG15K1, my first automatic watch, and the reasons I’m still wearing it 18 months later.",
    image: "/articles/seiko-5-sports-snzg15k1.webp",
    alt: "A close-up of the Seiko 5 Sports SNZG15K1 with a black dial and nylon strap",
    category: "Reviews",
    brand: "Seiko",
    watchSlug: "seiko-5-sports-snzg15k1",
    author: {
      name: "Wristwise Editorial",
    },
    publishedAt: "2026-12-14",
    readTime: "13 min read",
    blocks: seiko5SportsSNZG15K1,
  },

  // BEST AUTOMATIC WATCHES UNDER $500
  {
    id: 2,
    title: "Best Automatic Watches Under $500",
    slug: "best-automatic-watches-under-500",
    excerpt:
      "My favorite automatic watches under $500, featuring stylish, reliable, and affordable picks for beginners and watch enthusiasts.",
    image: "/articles/best-automatic-watches-under-500.webp",
    alt: "A Seiko automatic wristwatch with a blue dial and brown leather strap",
    category: "Buying Guides",
    brand: null,
    watchSlug: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "14 min read",
    blocks: bestAutomaticWatches,
  },

  // WHY AUTOMATIC WATCHES STILL MATTER IN 2026
  {
    id: 3,
    featured: true,
    title: "Why Automatic Watches Still Matter in 2026",
    slug: "why-automatic-watches-still-matter-2026",
    excerpt:
      "Discover why automatic watches still matter in 2026, from mechanical craftsmanship and personal appeal to accuracy, maintenance, and everyday practicality.",
    image: "/articles/automatic-watch-on-the-wrist.webp",
    alt: "A man wearing an automatic wristwatch",
    category: "Reviews",
    brand: null,
    watchSlug: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "10 min read",
    blocks: whyAutomaticWatchesStillMatterIn2026,
  },

  // SEIKO 5 SPORTS REVIEW
  {
    id: 4,
    title: "Seiko 5 Sports Review",
    slug: "seiko-5-sports-review",
    image: "/articles/seiko-5-sports-5KX.webp",
    alt: "Seiko 5 Sports SRPD51 close up",
    excerpt:
      "A closer look at the Seiko 5 Sports collection, from its everyday wearability and automatic movements to the designs and models that make it a favorite among watch enthusiasts.",
    category: "Reviews",
    brand: "Seiko",
    watchSlug: "seiko-5-sports",
    author: {
      name: "Wristwise Editorial",
    },
    publishedAt: "2026-12-14",
    readTime: "5 min read",
    blocks: seiko5Sports,
  },

  // QUARTZ VS AUTOMATIC
  {
    id: 5,
    title: "Quartz vs Automatic Watches: What's the Difference",
    slug: "quartz-vs-automatic",
    image: "/articles/quartz-vs-automatic.webp",
    alt: "Automatic mechanical wristwatch and quartz wristwatch displayed side by side",
    excerpt:
      "Discover the key differences between quartz and automatic watches, comparing accuracy, maintenance, reliability, and everyday performance to find out which watch movement is right for you.",
    category: "Comparisons",
    brand: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "6 min read",
    blocks: quartzVsAutomaticWatches,
  },

  // HOW DOES AN AUTOMATIC WATCH ACTUALLY WORK
  {
    id: 6,
    title: "How Does an Automatic Watch Actually Work?",
    slug: "how-automatic-watches-work",
    excerpt:
      "Discover how automatic watches turn the movement of your wrist into stored energy, and learn what happens inside a mechanical watch.",
    image: "/articles/how-automatic-watches-work.webp",
    alt: "Close-up of an automatic mechanical watch movement showing the rotor through an exhibition caseback",
    category: "Learn",
    brand: null,
    watchSlug: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "8 min read",
    blocks: howAutomaticWatcheWork,
  },

  // AUTOMATIC WATCH ACURACY
  {
    id: 7,
    title: "Automatic Watch Accuracy: What's Normal and What's Not?",
    slug: "automatic-watch-accuracy-guide",
    excerpt:
      "Learn how accurate automatic watches really are, what affects their timekeeping, and when a watch might need adjustment or servicing.",
    image: "/articles/automatic-watch-accuracy-guide.webp",
    alt: "Close-up of automatic watch movement gear train components responsible for mechanical timekeeping accuracy",
    category: "Learn",
    brand: null,
    watchSlug: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "7 min read",
    blocks: automaticWatchAccuracyGuide,
  },

  // WATER RESISTANCE
  {
    id: 8,
    title: "What Does 100 Metres of Water Resistance Actually Mean?",
    slug: "100m-water-resistance-explained",
    excerpt:
      "Understand watch water-resistance ratings, what 100 metres actually means, and how to protect your watch around water.",
    image: "/articles/watch-water-resistance.webp",
    alt: "Seiko 5 Sports wristwatch exposed to water droplets to illustrate its water resistance",
    category: "Learn",
    brand: null,
    watchSlug: "seiko-5-sports-snzg15k1",
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "6 min read",
    blocks: waterResistanceExplained,
  },

  // BEST FIELD WATCH STRAPS
  {
    id: 9,
    title:
      "The Best Straps for Field Watches: Materials, Styles and How to Choose",
    slug: "best-straps-for-field-watches",
    excerpt:
      "From durable nylon straps to leather and stainless steel bracelets, discover which field watch strap suits your style and everyday needs.",
    image: "/articles/best-field-watch-straps.webp",
    alt: "Seiko field watch fitted with a durable nylon NATO strap",
    category: "Buying Guides",
    brand: null,
    watchSlug: "seiko-5-sports-snzg15k1",
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "6 min read",
    blocks: bestFieldWatchStraps,
  },

  // SEIKO 7S36 MOVEMENT
  {
    id: 10,
    title: "The Seiko 7S36 Movement",
    slug: "seiko-7s36-movement-guide",
    excerpt:
      "A closer look at the Seiko 7S36 automatic movement, its specifications, everyday performance, and the practical limitations of its missing manual-winding and hacking features.",
    image: "/articles/seiko-7s36-movement.webp",
    alt: "Seiko 7S36 automatic watch movement visible through an exhibition caseback",
    category: "Reviews",
    brand: "Seiko",
    watchSlug: "seiko-5-sports-snzg15k1",
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "7 min read",
    blocks: seiko7S36Movement,
  },

  // FIRST AUTOMATIC WATCH BUYING GUIDE
  {
    id: 11,
    title: "Your First Automatic Watch: What You Should Know Before Buying",
    slug: "first-automatic-watch-buying-guide",
    excerpt:
      "Everything beginners should consider before buying their first automatic watch, from movement types and accuracy to maintenance, sizing, and budget.",
    image: "/articles/first-automatic-watch-buying-guide.webp",
    alt: "Automatic wristwatch presented in a watch box, suitable as a first mechanical watch",
    category: "Buying Guides",
    brand: null,
    watchSlug: null,
    author: "Wristwise Editorial",
    publishedAt: "2026-12-14",
    readTime: "9 min read",
    blocks: firstAutomaticWatchBuyingGuide,
  },
];

export default articles;
