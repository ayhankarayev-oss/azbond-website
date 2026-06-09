import type { Metadata } from "next"
import { Montserrat, Inter } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/LanguageContext"

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "AzBond — Bonded Warehouse Solutions in Azerbaijan",
  description: "Azerbaijan's premier bonded warehouse — secure storage, fast customs clearance, and real-time inventory management on the Silk Road corridor.",
  keywords: ["bonded warehouse", "Azerbaijan", "customs clearance", "logistics", "Baku", "Silk Road"],
  openGraph: {
    title: "AzBond — Bonded Warehouse Solutions in Azerbaijan",
    description: "Secure storage, fast customs clearance, real-time inventory. Trade without borders.",
    siteName: "AzBond",
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="az" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased" style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
