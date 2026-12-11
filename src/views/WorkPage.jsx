import React from "react"
import Hero from "../components/Hero/Hero"
import CaseStudyCard from "../components/CaseStudyCard/CaseStudyCard"
import { caseStudies, categories } from "../content/caseStudies"
import styles from "./WorkPage.module.css"

export default function WorkPage() {
  return (
    <>
      <Hero title="Case studies.">
        <p className={styles.intro}>
          Leading a development team, building for enterprise clients through
          TribalScale, and shipping sites and apps for small businesses.
        </p>
      </Hero>
      <div className="container">
        {categories.map(({ id, label }) => {
          const studies = caseStudies.filter(study => study.category === id)
          if (studies.length === 0) return null
          return (
            <section
              key={id}
              className={styles.group}
              aria-labelledby={`group-${id}`}
            >
              <h2 id={`group-${id}`} className={styles.groupTitle}>
                {label}
              </h2>
              <ul className={styles.grid} role="list">
                {studies.map(study => (
                  <li key={study.slug} className={styles.item}>
                    <CaseStudyCard study={study} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </>
  )
}
