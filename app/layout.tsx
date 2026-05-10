import type { Metadata } from "next";
import { Inter, Manrope, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rkplus174.ru"),
  title: "РК-Плюс 174 | Кровля, монтаж и строительные работы под ключ",
  description:
    "РК-Плюс 174 выполняет монтаж и ремонт кровли, демонтаж, промышленное строительство и комплексные работы под ключ для объектов любой сложности.",
  keywords: [
    "РК-Плюс 174",
    "кровля",
    "ремонт кровли",
    "монтаж зданий",
    "демонтаж зданий",
    "строительные работы",
    "промышленные работы"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "РК-Плюс 174 | Premium industrial construction",
    description:
      "Монтаж и ремонт кровли, промышленные работы и строительные проекты под ключ.",
    url: "https://rkplus174.ru",
    siteName: "РК-Плюс 174",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Промышленное строительство и монтаж"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
