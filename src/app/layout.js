import { Hanken_Grotesk, Newsreader } from "next/font/google"
import "../../styles/globals.css"
import Navbar from "../components/NavBar/NavBar"
import Footer from "../components/Footer/Footer"
import { siteDescription, siteTitle, siteUrl } from "../content/site"

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
})

// Headings. The optical-size axis keeps large titles crisp and small ones sturdy.
const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal"],
  axes: ["opsz"],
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
    { media: "(prefers-color-scheme: light)", color: "#faf7f3" },
    { media: "(prefers-color-scheme: dark)", color: "#13100d" },
  ],
  colorScheme: "light dark",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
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
