import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PageTurner Bookstore",
    template: "%s | PageTurner Bookstore",
  },
  description: "Discover, browse, and buy books across genres.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <Providers>
          <header className="border-b border-black/10 dark:border-white/10 sticky top-0 z-40 bg-background/80 backdrop-blur">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
              <Link href="/" className="text-xl font-semibold tracking-tight">
                PageTurner
              </Link>
              <nav className="flex items-center gap-6 text-sm">
                <Link href="/" className="hover:underline">Home</Link>
                <Link href="/books" className="hover:underline">Catalog</Link>
                <Link href="/cart" className="hover:underline">Cart</Link>
              </nav>
            </div>
          </header>
          <main className="max-w-6xl mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="border-t border-black/10 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-black/60 dark:text-white/60">
              © {new Date().getFullYear()} PageTurner Bookstore
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
