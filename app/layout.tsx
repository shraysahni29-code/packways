import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import FloatingContact from "@/components/layout/FloatingContact";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Packways Logistics | Global Supply Chain Solutions",
  description:
    "Fast, secure, and reliable transportation across air, sea, road, and warehousing networks worldwide. Packways Logistics moves your business forward.",
  keywords: [
    "logistics",
    "supply chain",
    "freight",
    "shipping",
    "warehousing",
    "customs clearance",
    "global transportation",
  ],
  openGraph: {
    title: "Packways Logistics | Global Supply Chain Solutions",
    description:
      "Fast, secure, and reliable transportation across air, sea, road, and warehousing networks worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white font-sans text-navy-950 antialiased">
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
