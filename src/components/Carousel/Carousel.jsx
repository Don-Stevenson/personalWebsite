"use client"
import React, { useState } from "react"
import { LuArrowUpRight, LuPause, LuPlay } from "react-icons/lu"
import styles from "./Carousel.module.css"

const FTPPyschStatic = "/FTPsychStatic.webp"
const FTPPyschGif = "/FTPsychGif.gif"
const SebastianKnoxStatic = "/SebastianKnoxStatic.webp"
const SebastianKnoxGif = "/SebastianKnoxGif.gif"
const schedulerStatic = "/SchedulerStatic.webp"
const schedulerGif = "/SchedulerGIF.gif"
const TeamCreatorStatic = "/TeamCreatorStatic.webp"
const TeamCreatorGif = "/TeamCreatorGif.gif"
const nagMeStatic = "/NagMe-static.webp"
const nagMeGif = "/NagMe.gif"
const weatherAppStatic = "/WeatherAppStatic.webp"
const weatherAppGif = "/WeatherAppGif.gif"

const carouselItems = [
  {
    id: 0,
    title: "Soccer Team Creator",
    subTitle: "An app that creates balanced teams for soccer",
    imgSrc: TeamCreatorStatic,
    gifSrc: TeamCreatorGif,
    width: 276,
    height: 425,
    link: "https://create-teams.vercel.app/login",
  },
  {
    id: 1,
    title: "Forward Thinking Psychology",
    subTitle: "I worked as a Front-End Dev for this site",
    imgSrc: FTPPyschStatic,
    gifSrc: FTPPyschGif,
    width: 513,
    height: 793,
    link: "https://www.ftpsych.ca/",
  },
  {
    id: 2,
    title: "Sebastian Knox Woodwinds Services",
    subTitle: `I worked Front-End Dev for this \n Saxophone
       Service & E-commerce Site.`,
    imgSrc: SebastianKnoxStatic,
    gifSrc: SebastianKnoxGif,
    width: 501,
    height: 790,
    link: "https://www.sebastianknox.com/",
  },
  {
    id: 3,
    title: "Scheduler",
    subTitle: "An app for managing work appointments ",
    imgSrc: schedulerStatic,
    gifSrc: schedulerGif,
    width: 679,
    height: 1006,
    link: "https://github.com/Don-Stevenson/scheduler",
  },

  {
    id: 4,
    title: "Nag-me",
    subTitle: "A nudge-theory goal attainment app",
    imgSrc: nagMeStatic,
    gifSrc: nagMeGif,
    width: 834,
    height: 1294,
    link: "https://github.com/Don-Stevenson/nag-me",
  },
  {
    id: 5,
    title: "The Weather App",
    subTitle: "An app that returns weather results.",
    imgSrc: weatherAppStatic,
    gifSrc: weatherAppGif,
    width: 693,
    height: 970,
    link: "https://github.com/Don-Stevenson/weather-app",
  },
]

// One preview plays at a time; pressing the active one again stops it.
function useCarousel() {
  const [activeId, setActiveId] = useState(null)
  const togglePreview = id =>
    setActiveId(current => (current === id ? null : id))
  return { activeId, togglePreview }
}

export default function Carousel() {
  const { activeId, togglePreview } = useCarousel()

  return (
    <section
      className={`container ${styles.section}`}
      aria-labelledby="projects-heading"
    >
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      <ul className={styles.grid} role="list">
        {carouselItems.map(
          ({ id, title, subTitle, imgSrc, gifSrc, width, height, link }) => {
            const playing = activeId === id
            const titleId = `project-${id}-title`
            return (
              <li key={id} className={styles.item}>
                <article className={styles.card} aria-labelledby={titleId}>
                  <button
                    type="button"
                    className={styles.media}
                    aria-pressed={playing}
                    aria-label={`Play animated preview of ${title}`}
                    onClick={() => togglePreview(id)}
                  >
                    <img
                      className={styles.image}
                      src={playing ? gifSrc : imgSrc}
                      alt=""
                      width={width}
                      height={height}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={styles.badge} aria-hidden="true">
                      {playing ? <LuPause /> : <LuPlay />}
                    </span>
                  </button>
                  <div className={styles.body}>
                    <h3 id={titleId} className={styles.title}>
                      {title}
                    </h3>
                    <p className={styles.description}>{subTitle}</p>
                    <a
                      className={styles.link}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Site / Source Code
                      <span className="sr-only">
                        {`: ${title} (opens in a new tab)`}
                      </span>
                      <LuArrowUpRight
                        className={styles.linkIcon}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </li>
            )
          },
        )}
      </ul>
    </section>
  )
}
