import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/Header";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Nyquist-Shannon | GRC & Confiance Numérique en Afrique",
    template: "%s | Nyquist-Shannon",
  },
  description:
    "Cabinet de conseil spécialisé en Gouvernance, Risques et Conformité (GRC), cybersécurité, identité numérique et signature électronique.",
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;

  return (
    <html lang={locale} className={inter.variable}>
      <body
        className="min-h-screen bg-black text-white antialiased"
        style={{ backgroundColor: "#000000", color: "#ffffff" }}
      >
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
