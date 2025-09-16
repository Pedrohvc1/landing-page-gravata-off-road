

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import FooterClient from "./FooterClient";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning={true}>
      <body>
        <header className="header">
          <nav className="nav">
            <Link href="/">Início</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/servicos">Serviços</Link>
            <Link href="/precos">Preços</Link>
            <Link href="/contatos">Contato</Link>
          </nav>
        </header>
        <main className="main">{children}</main>
        <footer className="footer">© <FooterClient /></footer>
      </body>
    </html>
  );
}
