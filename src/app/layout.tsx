import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sequel = localFont({
  variable: "--font-sequel",
  src: "../fonts/SequelSans.ttf",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stockogen — Simplify Stock Management with Smarter Tools",
  description: "Manage inventory, billing and POS in one simple platform. Stockogen helps growing businesses control stock, send invoices and sell faster.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${sequel.variable}`}>
      <body className="bg-white font-sans text-body antialiased">{children}</body>
    </html>
  );
}
