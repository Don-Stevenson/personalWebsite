import React from "react"
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu"
import Hero from "../components/Hero/Hero"
import ProofStrip from "../components/ProofStrip/ProofStrip"
import CaseStudyCard from "../components/CaseStudyCard/CaseStudyCard"
import ButtonLink from "../components/ButtonLink/ButtonLink"
import { caseStudies } from "../content/caseStudies"
import { hero, howIWork, links, proofStats } from "../content/site"
import styles from "./HomePage.module.css"

const featured = caseStudies.filter(study => study.featured)
const more = caseStudies.filter(study => !study.featured)

export default function HomePage() {
  return (
    <>
      <Hero title={hero.title} subTitle={hero.subTitle}>
        <p className={styles.intro}>{hero.lead}</p>
        <div className={styles.actions}>
          <ButtonLink href="/work/" icon={LuArrowRight}>
            View case studies
          </ButtonLink>
          <ButtonLink
            href={links.resume}
            variant="secondary"
            newTab
            srHint="(PDF, opens in a new tab)"
          >
            Download résumé
          </ButtonLink>
          <ButtonLink href="/contact/" variant="ghost">
            Work with me
          </ButtonLink>
        </div>
      </Hero>

      <ProofStrip stats={proofStats} />

      <section
        className={`container section ${styles.work}`}
        aria-labelledby="selected-work"
      >
        <div className="section-header">
          <p className="eyebrow">Case studies</p>
          <h2 id="selected-work" className="section-title">
            Selected work
          </h2>
        </div>
        <ul className={styles.featuredList} role="list">
          {featured.map(study => (
            <li key={study.slug} className={styles.item}>
              <CaseStudyCard study={study} variant="featured" />
            </li>
          ))}
        </ul>

        <h3 className={styles.subheading}>More work</h3>
        <ul className={styles.grid} role="list">
          {more.map(study => (
            <li key={study.slug} className={styles.item}>
              <CaseStudyCard study={study} headingLevel={4} />
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="how-i-work">
        <div className="section-header">
          <p className="eyebrow">Approach</p>
          <h2 id="how-i-work" className="section-title">
            How I work
          </h2>
        </div>
        <ul className={styles.pillars} role="list">
          {howIWork.map(({ title, body }, i) => (
            <li key={title} className={styles.pillar}>
              <span className={styles.pillarNumber} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.pillarTitle}>{title}</h3>
              <p className={styles.pillarBody}>{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="work-with-me">
        <div className="section-header">
          <p className="eyebrow">Get in touch</p>
          <h2 id="work-with-me" className="section-title">
            Work with me
          </h2>
        </div>
        <div className={styles.paths}>
          <div className={styles.path}>
            <h3 className={styles.pathTitle}>Hiring?</h3>
            <p className={styles.pathBody}>
              I'm looking for senior developer and tech lead roles: remote,
              hybrid, or on-site in Toronto.
            </p>
            <div className={styles.pathActions}>
              <ButtonLink
                href={links.resume}
                newTab
                srHint="(PDF, opens in a new tab)"
              >
                Résumé
              </ButtonLink>
              <ButtonLink
                href={links.linkedin}
                variant="secondary"
                newTab
                srHint="(opens in a new tab)"
                icon={LuArrowUpRight}
              >
                LinkedIn
              </ButtonLink>
            </div>
          </div>
          <div className={styles.path}>
            <h3 className={styles.pathTitle}>Need a site, store, or web app?</h3>
            <p className={styles.pathBody}>
              I take on freelance projects for small businesses and teams.
            </p>
            <div className={styles.pathActions}>
              <ButtonLink href="/contact/" icon={LuArrowRight}>
                What I can help with
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
