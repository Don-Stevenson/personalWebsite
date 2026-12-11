import React from "react"
import Link from "next/link"
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai"
import { LuArrowUpRight } from "react-icons/lu"
import Hero from "../components/Hero/Hero"
import { workPath } from "../content/caseStudies"
import { about, links } from "../content/site"
import styles from "./AboutPage.module.css"

const ProfilePic = "/LinkedInProfile.webp"

export default function AboutPage({ title }) {
  return (
    <div className={styles.pageContainer}>
      <Hero title={title} />
      <div className={`container ${styles.contentWrapper}`}>
        <div className={styles.imageSection}>
          <img
            className={styles.profileImage}
            src={ProfilePic}
            alt="Portrait of Don Stevenson"
            width={1076}
            height={1600}
            decoding="async"
          />
        </div>
        <div className={styles.contentSection}>
          <p className={`${styles.paragraph} ${styles.intro}`}>{about.intro}</p>
          {about.paragraphs.map(paragraph => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}

          <section className={styles.block} aria-labelledby="experience">
            <h2 id="experience" className={styles.blockTitle}>
              Experience
            </h2>
            <ol className={styles.timeline}>
              {about.experience.map(({ dates, role, org, slug }) => (
                <li key={`${org}-${role}`} className={styles.timelineItem}>
                  <span className={styles.timelineDates}>{dates}</span>
                  <span className={styles.timelineRole}>
                    {role}
                    <span className={styles.timelineOrg}>
                      {slug ? (
                        <Link href={workPath(slug)}>{org}</Link>
                      ) : (
                        org
                      )}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.block} aria-labelledby="tools">
            <h2 id="tools" className={styles.blockTitle}>
              Tools I use most
            </h2>
            <ul className={styles.tools} role="list">
              {about.tools.map(tool => (
                <li key={tool} className={styles.tool}>
                  {tool}
                </li>
              ))}
            </ul>
          </section>

          <div className={styles.socialBlock}>
            <a
              className={styles.resumeLink}
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé
              <span className="sr-only"> (PDF, opens in a new tab)</span>
              <LuArrowUpRight
                className={styles.resumeIcon}
                aria-hidden="true"
              />
            </a>
            <ul className={styles.socialLinksRow} role="list">
              <li>
                <a
                  className={styles.iconLink}
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                >
                  <AiFillGithub aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  className={styles.iconLink}
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                >
                  <AiFillLinkedin aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
