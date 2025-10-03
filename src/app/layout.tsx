import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "E-Commerce Store",
  description: "A stylish e-commerce website using Next.js 15 + Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Header */}
        <header className="bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">E-Store</h1>
            <ul className="flex gap-6 font-medium">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {/* Main */}
        <main className="max-w-6xl mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-10">
          <p>© {new Date().getFullYear()} E-Store | All Rights Reserved</p>
        </footer>
      </body>
    </html>
  );
}
