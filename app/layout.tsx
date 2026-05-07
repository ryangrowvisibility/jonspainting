import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jonspainting — Stoney Creek & Hamilton Painter | 5-Star Results",
  description:
    "Jon and his team deliver professional interior and exterior painting across Stoney Creek and Hamilton. 5.0 stars across 33 Google reviews. Colour consultation, ceiling repair, deck painting.",
  openGraph: {
    title: "Jonspainting — Stoney Creek Painter",
    description:
      "Jon's painting team serves Stoney Creek and Hamilton. 5.0★/33 reviews. Interior, exterior, ceilings, decks, wallpaper removal.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEukWvmvj8PzFW6BHqxC8jD3smNP9IQCqKvIcN9QidnjSQsFbi0ox0q0iaQQMGdNLQc7msI5BNwlrMIsa97pabeyJIg07P0E5a-9iXb1oMCqnsxgsQWtNYqCcVZ-Zt41fjFhcqFbQ=w800-h600-k-no",
        width: 800,
        height: 600,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
