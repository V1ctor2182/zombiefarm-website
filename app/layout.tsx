import type { Metadata } from "next";
import { Inter, Creepster } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const creepster = Creepster({
  variable: "--font-creepster",
  weight: "400",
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
      <body className={`${inter.variable} ${creepster.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
