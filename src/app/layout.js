import { Analytics } from "@vercel/analytics/next";
import { Geist } from "next/font/google";
import "./globals.css";

import NavBar from "@/components/Navigation/NavBar";
import Footer from "@/components/Footer/Footer";

import siteConfig from "@/config/site";
import OrganizationStructureData from "@/components/SEO/OrganizationStructureData";

const geistSans = Geist({
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  authors: [
    {
      name: siteConfig.author,
    },
  ],

  creator: siteConfig.author,

  keywords: [
    "watch reviews",
    "automatic watches",
    "luxury watches",
    "Seiko",
    "Citizen",
    "Orient",
    "Tissot",
    "buying guides",
    "watch comparisons",
  ],

  // Favicon
  icons: {
    icon: "/favicon.svg",
  },

  openGraph: {
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.className} min-h-full flex flex-col antialiased`}
      >
        <OrganizationStructureData />

        <NavBar />

        <main>{children}</main>

        <Footer />

        <Analytics debug />
      </body>
    </html>
  );
}
