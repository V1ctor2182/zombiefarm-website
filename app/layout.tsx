import type { Metadata } from "next";
import { Crimson_Text, Creepster, Caveat } from "next/font/google";
import "./globals.css";

// Gothic serif body font - elegant and readable
const crimsonText = Crimson_Text({
  variable: "--font-crimson",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

// Display font for titles - spooky/horror
const creepster = Creepster({
  variable: "--font-creepster",
  weight: "400",
  subsets: ["latin"],
});

// Handwritten accent font - for labels and captions
const caveat = Caveat({
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zombie Farm | Grow Your Horde. Conquer the Living.",
  description:
    "A dark farming sim where you cultivate zombies, not crops. Plant seeds, grow your undead army, and siege human settlements.",
  keywords: [
    "zombie game",
    "farming simulator",
    "necromancer",
    "indie game",
    "strategy game",
    "dark humor",
  ],
  authors: [{ name: "Zombie Farm Team" }],
  openGraph: {
    title: "Zombie Farm | Grow Your Horde. Conquer the Living.",
    description:
      "A dark farming sim where you cultivate zombies, not crops. Plant seeds, grow your undead army, and siege human settlements.",
    type: "website",
    locale: "en_US",
    siteName: "Zombie Farm",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zombie Farm | Grow Your Horde. Conquer the Living.",
    description:
      "A dark farming sim where you cultivate zombies, not crops. Plant seeds, grow your undead army, and siege human settlements.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${crimsonText.variable} ${creepster.variable} ${caveat.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
