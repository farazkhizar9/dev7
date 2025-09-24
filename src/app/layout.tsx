import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Bedroom Store",
  description: "Simple Bedroom Store with Next.js 15 + Tailwind",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-purple-600 text-white p-4 shadow">
          <nav className="container mx-auto flex gap-6">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center py-4 mt-10">
          © {new Date().getFullYear()} Bedroom Store
        </footer>
      </body>
    </html>
  );
}
