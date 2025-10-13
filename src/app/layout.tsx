import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Kesh | Payment Technology Partner",
  description: "Empowering digital payments through technology and trust.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-light text-dark"}>
        {children}
      </body>
    </html>
  );
}
