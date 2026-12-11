import { Geist, Geist_Mono } from "next/font/google"
import "../../styles/globals.css"
import Navbar from "../components/NavBar/NavBar"
import Footer from "../components/Footer/Footer"
import { siteDescription, siteTitle, siteUrl } from "../content/site"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | Don Stevenson",
    default: siteTitle,
  },
  description: siteDescription,
  openGraph: {
    siteName: "Don Stevenson",
    title: siteTitle,
    description: siteDescription,
    url: "/",
    type: "website",
    locale: "en_CA",
  },
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafd" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0c11" },
  ],
  colorScheme: "light dark",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body suppressHydrationWarning={true}>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <noscript>You need to enable JavaScript to run this app.</noscript>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
