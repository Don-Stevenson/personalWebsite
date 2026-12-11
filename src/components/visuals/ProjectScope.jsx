import React from "react"
import { LuArrowRight } from "react-icons/lu"
import Figure from "./Figure"
import styles from "./visuals.module.css"

// FT-01 to FT-04. A map of the work instead of a screenshot: the clinic's
// site has changed since, so an old capture wouldn't match the live site.
const parts = [
  {
    area: "Website",
    from: "The clinic's Wix site",
    to: "A modern, mobile-friendly redesign in custom HTML, CSS, and JavaScript",
  },
  { area: "Search", from: "SEO audit", to: "Fixed what it found" },
  { area: "Email", from: "Legacy IMAP host", to: "Google Workspace" },
]

export default function ProjectScope() {
  return (
    <Figure
      title="What the project covered"
      caption="Simplified view of the project."
      wide
    >
      <div className={styles.scope}>
        <ul className={styles.scopeRows} role="list">
          {parts.map(part => (
            <li key={part.area} className={styles.scopeRow}>
              <span className={styles.scopeArea}>{part.area}</span>
              <span className={styles.scopeFrom}>{part.from}</span>
              <LuArrowRight className={styles.scopeArrow} aria-hidden="true" />
              <span className="sr-only">to</span>
              <span className={styles.scopeTo}>{part.to}</span>
            </li>
          ))}
        </ul>
        <p className={styles.scopeFooter}>
          Priorities set with the clinic's owner, plus ongoing support
        </p>
      </div>
    </Figure>
  )
}
