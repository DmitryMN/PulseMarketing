import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lemonymarketing.ru";

const title = "Lemony Marketing — маркетинговое агентство полного цикла";
const description =
  "Lemony Marketing — маркетинговое агентство полного цикла: SEO, контекстная и таргетированная реклама, сквозная аналитика. Свежий взгляд на маркетинг и рост продаж.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Lemony Marketing",
  },
  description,
  keywords: [
    "маркетинговое агентство",
    "SEO-продвижение",
    "контекстная реклама",
    "таргетированная реклама",
    "сквозная аналитика",
    "Lemony Marketing",
  ],
  applicationName: "Lemony Marketing",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: "Lemony Marketing",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFD60A",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${unbounded.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
