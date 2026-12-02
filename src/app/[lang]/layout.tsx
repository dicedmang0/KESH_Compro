import type { Metadata } from "next";
import localFont from "next/font/local";
import { content, getLocale, locales, type LocaleParams } from "@/content";
import "../globals.css";

const manrope = localFont({
  src: "../fonts/manrope.woff2",
  weight: "200 800",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const lang = await getLocale(params);
  return {
    ...content[lang].metadata,
    metadataBase: new URL("https://kesh.co.id"),
    alternates: {
      canonical: `/${lang}`,
      languages: { id: "/id", en: "/en", "x-default": "/id" },
    },
    icons: {
      icon: { url: "/brand/kesh-logo-circle.png", type: "image/png", sizes: "400x400" },
      apple: "/brand/kesh-logo-circle.png",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocaleParams;
}) {
  const lang = await getLocale(params);
  return (
    <html lang={lang}>
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
