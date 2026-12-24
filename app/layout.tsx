import type { Metadata } from "next";
import { Funnel_Display, Geist } from "next/font/google";
import { introModeScript } from "@/components/intro/mode";
import "./globals.css";

const funnel = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "HaulnHaul | Freight dispatch for carriers",
  description: "HaulnHaul is freight dispatch for carriers. You run the truck, we line up the loads.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The mode script adds data-intro to <html> before React starts.
    <html lang="en" className={`${funnel.variable} ${geist.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introModeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
