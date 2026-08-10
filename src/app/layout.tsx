import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bravus Games",
    template: "%s · Bravus Games",
  },
  icons: {
    icon: [{ url: "/logo-icon-blue.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
    shortcut: ["/logo-icon-blue.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={sora.variable} suppressHydrationWarning>
      <body className={`${sora.className} antialiased`}>{children}</body>
    </html>
  );
}
