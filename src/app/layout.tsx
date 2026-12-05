import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { brandName } from "@/lib/config";
import "./globals.css";

const display = Inter({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const sans = Open_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: brandName,
    template: `%s · ${brandName}`,
  },
  description:
    "Bitácora de trading de StartupTrader: registra y analiza tus operativas mientras aprendes day trading.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${sans.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full antialiased">
        <div className="shell min-h-full flex flex-col">
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
