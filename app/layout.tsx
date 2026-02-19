import type { Metadata } from "next";
import { Playfair_Display, Mulish } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish"
});

export const metadata: Metadata = {
  title: "Sadhguru AI - Spiritual Dialogue",
  description: "Experience a spiritual conversation with Sadhguru's AI voice clone.",
};

import { NoiseOverlay } from "@/components/noise-overlay";
// ... imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(mulish.variable, playfair.variable, "antialiased font-sans bg-background text-foreground")}>
        <NoiseOverlay />
        {children}
      </body>
    </html>
  );
}
