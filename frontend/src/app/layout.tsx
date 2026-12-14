import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BgCleaner — Remove Image Backgrounds in Seconds",
  description: "Remove image backgrounds instantly with AI. Upload your image and download a clean transparent PNG.",
  verification: {
    google: "PpTUj5PNJwRNIznOcxf7mlk-LzYcc9Wa1j-oRJqEsRY",
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (

    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
    
      <body className="flex min-h-full flex-col font-sans">
        
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
