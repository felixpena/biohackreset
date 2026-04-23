import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kit de Recuperación Post-Colonoscopia | Salud Digestiva LATAM",
  description:
    "Nutrición diseñada específicamente para restaurar tu bienestar intestinal después del procedimiento. Sin complicaciones, directo a tu puerta en Latinoamérica.",
  keywords: [
    "colonoscopia",
    "recuperación digestiva",
    "kit salud intestinal",
    "Latinoamérica",
    "nutrición post-procedimiento",
  ],
  openGraph: {
    title: "Kit de Recuperación Post-Colonoscopia",
    description:
      "Nutrición diseñada para restaurar tu bienestar intestinal. Envíos a toda Latinoamérica.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
