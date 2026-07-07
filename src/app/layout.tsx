import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GS Professional & Events | Premium Event Production & Infrastructure",
  description: "Led by Manish Kumar, GS Professional & Events engineers unforgettable experiences. We specialize in luxury weddings, live concerts, corporate shows, LED walls, line array sound, and stage fabrication.",
  keywords: "GS Professional, GS Events, Manish Kumar, Event Production India, Luxury Weddings, Stage Truss, LED Wall Rental, Concert Sound System, Corporate Event Organizer, Event Infrastructure",
  authors: [{ name: "Manish Kumar" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans text-foreground bg-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
