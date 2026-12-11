import React from "react"
import Link from "next/link"
import styles from "./ButtonLink.module.css"

// A link styled as a button. Internal routes use next/link; files and other
// sites use a plain anchor that opens in a new tab.
export default function ButtonLink({
  href,
  variant = "primary",
  newTab = false,
  srHint,
  icon: Icon,
  children,
}) {
  const className = `${styles.button} ${styles[variant]}`
  const content = (
    <>
      {children}
      {srHint && <span className="sr-only">{` ${srHint}`}</span>}
      {Icon && <Icon className={styles.icon} aria-hidden="true" />}
    </>
  )

  if (newTab) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    )
  }

  return (
    <Link className={className} href={href}>
      {content}
    </Link>
  )
}
