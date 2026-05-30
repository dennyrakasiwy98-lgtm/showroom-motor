import type { Metadata } from "next";
import "./globals.css";
import DbInitializer from "@/components/DbInitializer";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Showroom Motor Abadi | Menjual Sepeda Motor dengan Surat Lengkap dan Terpercaya",
  description: "Beli motor bekas berkualitas sekelas motor baru. Transparansi surat-surat, hasil inspeksi fisik 360° terverifikasi, dan kunjungan test ride langsung.",
  keywords: "motor bekas, showroom motor, beli motor, ninja zx25r, vespa bekas, adv 160 bekas, xmax bekas",
  authors: [{ name: "Showroom Motor Abadi Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full scroll-smooth dark">
      <body className="bg-dark-bg text-slate-100 font-sans antialiased min-h-full flex flex-col selection:bg-brand selection:text-dark-bg">
        <DbInitializer />
        {children}
      </body>
    </html>
  );
}
