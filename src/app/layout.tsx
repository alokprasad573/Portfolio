import type { Viewport } from "next";
import { Anton, Inter, Orbitron, Space_Mono } from "next/font/google";
import { buildPersonJsonLd, buildPortfolioMetadata } from "@/services/seo";
import "./globals.css";

export const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
  display: "swap",
});

export const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080B09",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata = buildPortfolioMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = buildPersonJsonLd();

  return (
    <html
      lang="en"
      className={`${anton.variable} ${orbitron.variable} ${inter.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-void text-ink antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personSchema }}
        />
        {children}
      </body>
    </html>
  );
}
