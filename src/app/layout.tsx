import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Serif_TC, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoSerif = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-noto-serif",
  display: "swap",
});

const notoSans = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "嚮語療癒 Inner Voice Healing｜在很吵的世界裡，保留一段空白",
    template: "%s｜嚮語療癒 Inner Voice Healing",
  },
  description:
    "嚮語療癒提供「空白時間」——不是課程、不是諮詢，只是替自己保留一段安靜的時間。一小時、半日、或兩日，讓生活慢一點。",
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "嚮語療癒 Inner Voice Healing",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-TW"
      className={`${cormorant.variable} ${notoSerif.variable} ${notoSans.variable}`}
    >
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
