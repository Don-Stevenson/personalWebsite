import ContactPage from "../../views/ContactPage"
import Services from "../../components/Services/Services"

export const metadata = {
  title: "Contact",
  description:
    "Get in touch about a senior developer or tech lead role, or a freelance website, Shopify store, or web app.",
  alternates: { canonical: "/contact/" },
}

export default function Contact() {
  return (
    <ContactPage title="Talk to Me.">
      <Services />
    </ContactPage>
  )
}
