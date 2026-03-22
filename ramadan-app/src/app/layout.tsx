import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Amiri } from "next/font/google";
import "./globals.css";
import { InstallPrompt } from "@/components/install-prompt";
import { SidebarNav } from "@/components/sidebar-nav";
import { OfflineBanner } from "@/components/offline-banner";
import { ErrorBoundary } from "@/components/error-boundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Bohra Prayer Guide — Husainali Barodawala Curated",
    template: "%s | Bohra Prayer Guide",
  },
  description:
    "Year-round guided aamals for Bohras — Ramzan, Laylatul Qadr, Eid ul Fitr, Eid ul Adha, Milad, Shabe Baaraat with audio duas and namaaz guidance. Curated by Husainali Barodawala.",
  manifest: "/manifest.json",
  icons: {
    apple: "/icons/apple-touch-icon.jpg",
  },
  openGraph: {
    images: [{ url: "/icons/icon-512.jpg", width: 512, height: 512 }],
    title: "Bohra Prayer Guide — Husainali Barodawala Curated",
    description:
      "Year-round guided aamals for Bohras with audio duas and namaaz guidance.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f9fc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen bg-background antialiased">
        <OfflineBanner />
        <SidebarNav />
        <main className="mx-auto max-w-lg px-4 pt-16 pb-24 sm:px-6">
          <ErrorBoundary>{children}</ErrorBoundary>
        </main>
        <InstallPrompt />
      </body>
    </html>
  );
}
