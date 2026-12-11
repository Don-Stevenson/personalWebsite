import React from "react"
import Link from "next/link"
import styles from "./ProofStrip.module.css"

// A row of headline numbers, each linking to the case study behind it.
export default function ProofStrip({ stats }) {
  return (
    <section className="container" aria-labelledby="proof-heading">
      <h2 id="proof-heading" className="sr-only">
        Highlights
      </h2>
      <ul className={styles.list} role="list">
        {stats.map(({ value, label, href }) => (
          <li key={label} className={styles.item}>
            <Link className={styles.tile} href={href}>
              <span className={styles.value}>{value}</span>
              <span className={styles.label}>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
