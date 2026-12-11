import React from "react"
import Link from "next/link"
import { LuArrowRight } from "react-icons/lu"
import CaseStudyCover from "../CaseStudyCover/CaseStudyCover"
import { categories, workPath } from "../../content/caseStudies"
import styles from "./CaseStudyCard.module.css"

const categoryLabel = id => categories.find(c => c.id === id)?.label

// One case study as a card. The title link stretches over the whole card,
// so there is a single, well-named link per card.
export default function CaseStudyCard({
  study,
  variant = "compact",
  headingLevel = 3,
}) {
  const Heading = `h${headingLevel}`
  const titleId = `card-${study.slug}`

  return (
    <article
      className={`${styles.card} ${styles[variant]}`}
      aria-labelledby={titleId}
    >
      <div className={styles.media}>
        <CaseStudyCover cover={study.cover} size={variant} />
      </div>
      <div className={styles.body}>
        <p className={styles.eyebrow}>{categoryLabel(study.category)}</p>
        <Heading id={titleId} className={styles.title}>
          <Link className={styles.link} href={workPath(study.slug)}>
            {study.card.title}
          </Link>
        </Heading>
        <p className={styles.line}>{study.card.line}</p>
        <ul className={styles.tags} role="list" aria-label="Topics">
          {study.card.tags.map(tag => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
        <span className={styles.more} aria-hidden="true">
          Read case study
          <LuArrowRight className={styles.moreIcon} />
        </span>
      </div>
    </article>
  )
}
