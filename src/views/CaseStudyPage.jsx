import React from "react"
import Link from "next/link"
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from "react-icons/lu"
import ButtonLink from "../components/ButtonLink/ButtonLink"
import ApprovalFlow from "../components/visuals/ApprovalFlow"
import ReleasePipeline from "../components/visuals/ReleasePipeline"
import CoverageMeters from "../components/visuals/CoverageMeters"
import FleetSchedulerMock from "../components/visuals/FleetSchedulerMock"
import BankingMock from "../components/visuals/BankingMock"
import ProjectScope from "../components/visuals/ProjectScope"
import BundleDemo from "../components/visuals/BundleDemo"
import TeamDraftDemo from "../components/visuals/TeamDraftDemo"
import { categories, workPath } from "../content/caseStudies"
import { tribalScaleWork } from "../content/site"
import styles from "./CaseStudyPage.module.css"

function Visual({ type, study }) {
  switch (type) {
    case "approvalFlow":
      return <ApprovalFlow />
    case "pipeline":
      return <ReleasePipeline />
    case "coverage":
      return <CoverageMeters />
    case "fleetScheduler":
      return <FleetSchedulerMock />
    case "banking":
      return <BankingMock />
    case "scope":
      return <ProjectScope />
    case "bundleDemo":
      return <BundleDemo />
    case "draftDemo":
      return <TeamDraftDemo />
    default:
      return null
  }
}

function Highlight({ title, body, items }) {
  return (
    <li className={styles.highlight}>
      <h3 className={styles.highlightTitle}>{title}</h3>
      {body && <p className={styles.highlightBody}>{body}</p>}
      {items && (
        <ul className={styles.highlightItems}>
          {items.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function CaseStudyPage({ study, next }) {
  const category = categories.find(c => c.id === study.category)?.label

  return (
    <article className={styles.page}>
      <header className={`container ${styles.header}`}>
        <Link className={styles.back} href="/work/">
          <LuArrowLeft aria-hidden="true" />
          All work
        </Link>
        <p className="eyebrow">
          {study.client} · {category}
        </p>
        <h1 className={styles.title}>{study.title}</h1>
        <p className={styles.oneLiner}>{study.oneLiner}</p>
        {study.link && (
          <div className={styles.headerActions}>
            <ButtonLink
              href={study.link.href}
              variant="secondary"
              newTab
              srHint="(opens in a new tab)"
              icon={LuArrowUpRight}
            >
              {study.link.label}
            </ButtonLink>
          </div>
        )}
      </header>

      <div className="container">
        <dl className={styles.details}>
          {study.details.map(({ label, value }) => (
            <div
              key={label}
              className={`${styles.detail} ${label === "Stack" ? styles.detailWide : ""}`}
            >
              <dt className={styles.detailLabel}>{label}</dt>
              <dd className={styles.detailValue}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`container ${styles.body}`}>
        <section className={styles.prose} aria-labelledby="challenge">
          <h2 id="challenge" className={styles.sectionTitle}>
            The challenge
          </h2>
          {study.challenge.map(paragraph => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </section>

        {study.role && (
          <section className={styles.prose} aria-labelledby="role">
            <h2 id="role" className={styles.sectionTitle}>
              My role
            </h2>
            <p className={styles.paragraph}>{study.role}</p>
          </section>
        )}

        <section aria-labelledby="highlights">
          <h2 id="highlights" className={styles.sectionTitle}>
            Highlights
          </h2>
          <ol className={styles.highlights}>
            {study.highlights.map(highlight => (
              <Highlight key={highlight.title} {...highlight} />
            ))}
          </ol>
          {study.also && <p className={styles.also}>{study.also}</p>}
        </section>

        {study.results && (
          <section aria-labelledby="results">
            <h2 id="results" className={styles.sectionTitle}>
              Results
            </h2>
            <dl
              className={styles.results}
              // Up to four results sit in one row; more wrap in rows of three.
              style={{
                "--cols": study.results.length <= 4 ? study.results.length : 3,
              }}
            >
              {study.results.map(({ value, label }) => (
                <div key={label} className={styles.result}>
                  <dt className={styles.resultLabel}>{label}</dt>
                  <dd className={styles.resultValue}>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {study.shows && (
          <section aria-labelledby="shows">
            <h2 id="shows" className={styles.sectionTitle}>
              What this shows
            </h2>
            <ul className={styles.shows}>
              {study.shows.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {study.visuals?.length > 0 && (
          <section aria-labelledby="closer-look">
            <h2 id="closer-look" className={styles.sectionTitle}>
              A closer look
            </h2>
            <div className={styles.visuals}>
              {study.visuals.map(type => (
                <Visual key={type} type={type} study={study} />
              ))}
            </div>
          </section>
        )}

        {study.showTribalScale && (
          <section aria-labelledby="tribalscale">
            <h2 id="tribalscale" className={styles.sectionTitle}>
              Also at TribalScale
            </h2>
            <ul className={styles.alsoList} role="list">
              {tribalScaleWork.map(({ name, body }) => (
                <li key={name} className={styles.alsoItem}>
                  <span className={styles.alsoName}>{name}</span>
                  <span className={styles.alsoBody}>{body}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {study.footnote && <p className={styles.footnote}>{study.footnote}</p>}

        {study.cta && (
          <aside className={styles.cta} aria-labelledby="cta-title">
            <h2 id="cta-title" className={styles.ctaTitle}>
              Need something similar?
            </h2>
            <p className={styles.ctaBody}>
              I take on freelance projects for small businesses and teams.
            </p>
            <ButtonLink href="/contact/" icon={LuArrowRight}>
              Let's talk
            </ButtonLink>
          </aside>
        )}
      </div>

      {next && (
        <nav className="container" aria-label="Next case study">
          <Link className={styles.next} href={workPath(next.slug)}>
            <span className={styles.nextLabel}>Next case study</span>
            <span className={styles.nextTitle}>
              {next.title}
              <LuArrowRight className={styles.nextIcon} aria-hidden="true" />
            </span>
          </Link>
        </nav>
      )}
    </article>
  )
}
