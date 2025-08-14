import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Gemora",
  description: "Luxury Marketplace",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <nav>
            <Link href="/">Home</Link>
            <Link href="/admin/login">Admin Login</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
