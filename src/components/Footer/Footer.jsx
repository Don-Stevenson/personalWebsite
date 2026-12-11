import React from "react"
import { links } from "../../content/site"
import styles from "./Footer.module.css"

const year = new Date().toLocaleDateString("en-US", { year: "numeric" })

const footerLinks = [
  { href: links.github, label: "GitHub", hint: "(opens in a new tab)" },
  { href: links.linkedin, label: "LinkedIn", hint: "(opens in a new tab)" },
  { href: links.resume, label: "Résumé", hint: "(PDF, opens in a new tab)" },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copyright}>
          {`Designed and built by Don Stevenson ©${year}`}
        </p>
        <ul className={styles.links} role="list">
          {footerLinks.map(({ href, label, hint }) => (
            <li key={label}>
              <a
                className={styles.link}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
                <span className="sr-only">{` ${hint}`}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
