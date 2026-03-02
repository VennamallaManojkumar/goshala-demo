import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Goshala Hyderabad – Support the Care They Deserve",
  description:
    "Discover and support verified goshalas across Hyderabad. Visit, donate, or contribute essentials with trust.",
  keywords: "goshala, hyderabad, cow shelter, donate, support, gau seva",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body
        className="font-sans antialiased"
        style={{ backgroundColor: "#FAF6EE", color: "#1f2937" }}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
