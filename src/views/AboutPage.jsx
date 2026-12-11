import React from "react"
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai"
import { LuArrowUpRight } from "react-icons/lu"
import Hero from "../components/Hero/Hero"
const ProfilePic = "/LinkedInProfile.webp"
const Resume = "/Don-Stevenson-FullStack-Resume.pdf"
import styles from "./AboutPage.module.css"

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
          <p className={`${styles.paragraph} ${styles.intro}`}>
            Hi, I'm Don - passionate full-stack software developer, mentor, and
            lifelong learner based in Toronto, Ontario. With expertise spanning
            a wide array of technologies, including React, JavaScript,
            TypeScript, Laravel, PHP, Node.js, GraphQL, and MongoDB, I
            specialize in building scalable, high-performing web applications
            that solve real-world problems.
          </p>
          <p className={styles.paragraph}>
            Over the years, I've worked with notable clients like Ford and
            Manulife, contributing to impactful projects such as fleet repair
            management tools and fintech platforms. My journey has also taken me
            through mentorship roles at Lighthouse Labs, where I helped aspiring
            developers build their skills and launch successful careers in tech.
          </p>
          <p className={styles.paragraph}>
            Beyond coding, I thrive on creativity and craftsmanship. Whether
            it's playing guitar, DIY projects, or roasting coffee, I bring
            curiosity and a multidisciplinary perspective to everything I do. My
            diverse background in music, education, and web development fuels my
            ability to think outside the box, fostering innovative solutions and
            seamless user experiences.
          </p>
          <p className={styles.paragraph}>
            When I'm not writing code, you'll find me practicing guitar, keeping
            aquariums, or engaging in team sports. I'm always eager to connect
            with like-minded individuals and organizations driven to make a
            difference through technology. Let's create something incredible
            together!
          </p>
          <p className={styles.paragraph}>
            Here is my{" "}
            <a
              className={styles.resumeLink}
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              resume
              <span className="sr-only"> (PDF, opens in a new tab)</span>
              <LuArrowUpRight
                className={styles.resumeIcon}
                aria-hidden="true"
              />
            </a>
          </p>
          <div className={styles.socialBlock}>
            <p className={styles.socialLabel}>You can also find me here: </p>
            <ul className={styles.socialLinksRow} role="list">
              <li>
                <a
                  className={styles.iconLink}
                  href="https://github.com/Don-Stevenson"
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
                  href="https://www.linkedin.com/in/don-stevenson-5b31aa128/"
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
