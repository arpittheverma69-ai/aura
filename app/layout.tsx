import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default:
      "AURA Innovative Technologies — Scientific Equipment for Indian Researchers",
    template: "%s | AURA Innovative Technologies",
  },
  description:
    "India's trusted distributor of high-technology scientific instrumentation — Semiconductor, Nanotechnology, MEMS & Advanced Materials equipment from world-class OEM partners.",
  keywords: [
    "scientific equipment India",
    "semiconductor equipment",
    "nanotechnology instruments",
    "MEMS equipment",
    "research equipment distributor",
    "AURA Innovative Technologies",
    "lab equipment India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "AURA Innovative Technologies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body
        className="min-h-screen flex flex-col antialiased"
        style={{
          fontFamily: "var(--font-inter), 'Inter', sans-serif",
        }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
