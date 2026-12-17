import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MobileBar from "../components/MobileBar";

export const metadata: Metadata = {
  title: { default: "Tora's Lounge", template: "%s | Tora's Lounge" },
  description:
    "A calm, smoke-free and alcohol-free lounge in Jabi, Abuja. Deep sofas, warm light and room for your whole table. Open every day, 8am to midnight.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Figtree:wght@400;500;700&display=swap"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBar />
      </body>
      <GoogleTagManager gtmId="GTM-T5XRR53N" />
    </html>
  );
}
