import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import NavBar from "@/components/Navigation/NavBar";

const geistSans = Geist({
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
});

export const metadata = {
  title: "Wristwise",
  description: "Honest watch reviews and guides",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.className} min-h-full flex flex-col antialiased`}
      >
        <NavBar />

        <main>{children}</main>
      </body>
    </html>
  );
}
