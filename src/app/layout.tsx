import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Floater from "@/components/Floater";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vyom · Pharma & Nutra Distribution",
  description:
    "Your trusted partner in pharma and nutra distribution. Vyom connects global ingredient manufacturers with India's pharmaceutical and nutraceutical industry, empowering health through science, scale, and strategic partnerships.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='4' fill='%23303080'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23B0CB1F'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Nav />
        {children}
        <Footer />
        <Floater />
      </body>
    </html>
  );
}
