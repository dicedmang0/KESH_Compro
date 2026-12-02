import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KESH Company Profile",
  description: "Empowering digital payments through technology and trust.",
  icons: {
    icon: { url: "/brand/kesh-logo-circle.png", type: "image/png", sizes: "400x400" },
    apple: "/brand/kesh-logo-circle.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
