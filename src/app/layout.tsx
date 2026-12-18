import type { Metadata } from "next";
import {
  DM_Sans,
  Figtree,
  Geist,
  Inter,
  Urbanist,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Creators.app — Creator Login & 1:1 Call Bookings",
  description:
    "Creator registration, website customization, and 1:1 fan & brand call bookings on Creators.app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} ${figtree.variable} ${dmSans.variable} ${urbanist.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#18171D]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
