import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Los Hijos de Topes - Tacticas",
  description: "App de estrategia para futbol 7",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={geistSans.variable}>
        <nav className="nav">
          <Link href="/" className="nav-brand">Los Hijos de Topes</Link>
          <div className="nav-links">
            <Link href="/">Cancha</Link>
            <Link href="/encuesta">Encuesta</Link>
            <Link href="/resultados">Resultados</Link>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
