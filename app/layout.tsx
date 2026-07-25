import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
})

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "El Camino — 2 Años",
  description: "Nuestra historia de amor — Sharik & Cris",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Nav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="/" className="text-lg font-serif font-bold text-white">
          El Camino
        </a>
        <div className="flex gap-6 text-sm font-medium text-white/60">
          <a href="/" className="hover:text-white transition-colors">
            Inicio
          </a>
          <a href="/historia" className="hover:text-white transition-colors">
            Historia
          </a>
          <a href="/carta" className="hover:text-white transition-colors">
            Carta
          </a>
          <a href="/galeria" className="hover:text-white transition-colors">
            Galería
          </a>
        </div>
      </div>
    </nav>
  )
}
