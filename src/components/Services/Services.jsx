import React from "react"
import Link from "next/link"
import { getCaseStudy, workPath } from "../../content/caseStudies"
import { services } from "../../content/site"
import styles from "./Services.module.css"

// Freelance services, each with links to the case studies that back it up.
export default function Services() {
  return (
    <section className={styles.services} aria-labelledby="services-title">
      <h2 id="services-title" className={styles.title}>
        What I can help with
      </h2>
      <p className={styles.lead}>
        Hiring for a senior developer or tech lead role? Send me a note. I also
        take on freelance projects for small businesses and teams. You work
        with me directly, from the first call through launch and the support
        after.
      </p>
      <ul className={styles.list} role="list">
        {services.map(({ title, body, proof }) => (
          <li key={title} className={styles.item}>
            <h3 className={styles.itemTitle}>{title}</h3>
            <p className={styles.itemBody}>{body}</p>
            <p className={styles.proof}>
              <span className={styles.proofLabel}>See: </span>
              {proof.map((slug, i) => (
                <React.Fragment key={slug}>
                  {i > 0 && ", "}
                  <Link href={workPath(slug)}>{getCaseStudy(slug).client}</Link>
                </React.Fragment>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
