import HomePage from "../views/HomePage"
import { siteTitle } from "../content/site"

export const metadata = {
  title: { absolute: siteTitle },
  alternates: { canonical: "/" },
}

export default function Home() {
  return <HomePage />
}
