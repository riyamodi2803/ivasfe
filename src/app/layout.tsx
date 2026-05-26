import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutClient from "./layout-client";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IVAS | We Shape Spaces for Tomorrow",
  description: "High-fidelity premium architecture and interior design portfolio.",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "IVAS | We Shape Spaces for Tomorrow",
    description: "High-fidelity premium architecture and interior design portfolio.",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "IVAS Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
