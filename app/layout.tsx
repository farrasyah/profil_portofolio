import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio Website",
  description: "Portfolio Farras & Ghaisan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-green-950 via-emerald-900 to-black">

        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full z-50 bg-green-950/80 backdrop-blur-xl border-b border-green-700/40 shadow-lg">
          <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-8">

            {/* Logo */}
            <Link
              href="/"
              className="text-2xl font-bold text-green-300 tracking-wide hover:text-white transition"
            >
              Portfolio
            </Link>

            {/* Menu */}
            <div className="flex items-center gap-2">

              <Link
                href="/"
                className="px-4 py-2 rounded-lg text-green-100 hover:bg-green-700/40 hover:text-white transition-all duration-300"
              >
                Home
              </Link>

              <Link
                href="/farras"
                className="px-4 py-2 rounded-lg text-green-100 hover:bg-green-700/40 hover:text-white transition-all duration-300"
              >
                Farras
              </Link>

              <Link
                href="/ghaisan"
                className="px-4 py-2 rounded-lg text-green-100 hover:bg-green-700/40 hover:text-white transition-all duration-300"
              >
                Ghaisan
              </Link>

            </div>

          </div>
        </nav>

        {/* Content */}
        <main className="pt-16">
          {children}
        </main>

      </body>
    </html>
  );
}