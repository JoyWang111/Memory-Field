import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Inter,
} from "next/font/google";
import { AdminProvider } from "@/components/admin/AdminContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joy Wang — Photography Archive",
  description: "个人摄影创作档案 — Photobook × Notebook × Personal Archive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${cormorant.variable} ${ebGaramond.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased">
        <AdminProvider>
          <Navbar />
          <main className="animate-fade-in pt-16 md:pt-20">{children}</main>
          <Footer />
        </AdminProvider>
      </body>
    </html>
  );
}
