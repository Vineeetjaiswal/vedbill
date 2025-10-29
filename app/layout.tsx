import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
import { siteConfig } from "@/lib/data";
import { Toaster } from 'sonner'
import DownloadButton from "@/components/DownloadButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Providers from "./providers";
import Script from "next/script";


const { name, shortDes } = siteConfig

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${name} - ${shortDes}`,
    template: `%s | ${name}`,
  },
  description: shortDes,
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <DownloadButton className='fixed-download-btn download-trigger'>
            Download VedBill Now
          </DownloadButton>

          <Toaster position="bottom-right" expand={false} richColors />
        </Providers>

        <Script src="/scripts/script.js" strategy="afterInteractive" />
        {/* <Script src="/scripts/booking-modal.js" strategy="afterInteractive" /> */}
        <Script src="/scripts/image-carousel.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
