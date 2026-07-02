import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import NavBar from "@/components/Navigation/NavBar";
import Footer from "@/components/Footer/Footer";

import siteConfig from "@/config/site";
import OrganizationStructuredData from "@/components/SEO/OrganizationStructuredData";

const geistSans = Geist({
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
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
        <OrganizationStructuredData />

        <NavBar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
