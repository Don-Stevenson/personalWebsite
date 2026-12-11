import React from "react"
import { LuTruck } from "react-icons/lu"
import MouthpieceIcon from "../visuals/MouthpieceIcon"
import styles from "./CaseStudyCover.module.css"

// Decorative card artwork: a small drawing of each project instead of a
// logo or screenshot.
// The card's title link carries the name, so the cover is hidden from
// assistive tech.

function PipelineArt() {
  const stages = ["feature", "develop", "staging", "production"]
  return (
    <ol className={styles.pipeline}>
      {stages.map((stage, i) => (
        <li
          key={stage}
          className={`${styles.chip} ${i === stages.length - 1 ? styles.chipAccent : ""}`}
        >
          <span className={styles.dot} />
          {stage}
        </li>
      ))}
    </ol>
  )
}

// A vehicle list with services picked for each: the Ford scheduler.
function ScheduleArt() {
  const rows = [
    { on: ["Oil change", "Rotation"], off: ["Wipers"] },
    { on: ["New tires"], off: ["Timing belt"] },
  ]
  return (
    <div className={`${styles.phone} ${styles.schedule}`}>
      <span className={styles.phoneTitle}>Schedule service</span>
      {rows.map((row, i) => (
        <span key={i} className={styles.scheduleRow}>
          <span className={styles.scheduleVehicle}>
            <LuTruck />
            <span
              className={`${styles.skeleton} ${i > 0 ? styles.skeletonShort : ""}`}
            />
          </span>
          <span className={styles.scheduleChips}>
            {row.on.map(service => (
              <span
                key={service}
                className={`${styles.scheduleChip} ${styles.scheduleChipOn}`}
              >
                {service}
              </span>
            ))}
            {row.off.map(service => (
              <span key={service} className={styles.scheduleChip}>
                {service}
              </span>
            ))}
          </span>
        </span>
      ))}
    </div>
  )
}

function BankingArt() {
  return (
    <div className={styles.phone}>
      <span className={styles.phoneTitle}>Order cheques</span>
      <span className={styles.skeleton} />
      <span className={`${styles.skeleton} ${styles.skeletonShort}`} />
      <span className={styles.skeleton} />
      <span className={styles.phoneButton} />
    </div>
  )
}

// A mouthpiece plus a refacing at 20% off: the Sebastian Knox bundle.
function BundleArt() {
  return (
    <div className={styles.bundle}>
      <span className={`${styles.node} ${styles.bundleItem}`}>
        <MouthpieceIcon className={styles.bundleIcon} />
        Mouthpiece
      </span>
      <span className={styles.bundlePlus}>+</span>
      <span className={`${styles.node} ${styles.nodeMain} ${styles.bundleItem}`}>
        Refacing
        <span className={styles.bundleTag}>20% off</span>
      </span>
    </div>
  )
}

// A desktop window and a phone showing the same layout: the redesign was
// about working well on both.
function ResponsiveArt() {
  return (
    <div className={styles.devices}>
      <div className={styles.desktop}>
        <span className={styles.desktopBar} />
        <span className={styles.wireHero} />
        <span className={styles.skeleton} />
        <span className={`${styles.skeleton} ${styles.skeletonShort}`} />
        <span className={styles.wireCols}>
          <span />
          <span />
          <span />
        </span>
      </div>
      <div className={styles.mobile}>
        <span className={styles.wireHero} />
        <span className={styles.skeleton} />
        <span className={`${styles.skeleton} ${styles.skeletonShort}`} />
        <span className={styles.phoneButton} />
      </div>
    </div>
  )
}

// Two drafted teams with equal totals: the Team Balancer.
function TeamsArt() {
  return (
    <div className={styles.teamsArt}>
      {[1, 2].map(team => (
        <span key={team} className={styles.teamCard}>
          <span className={styles.teamHead}>
            Team {team}
            <span className={styles.teamTotal}>49</span>
          </span>
          <span className={styles.skeleton} />
          <span className={`${styles.skeleton} ${styles.skeletonShort}`} />
          <span className={styles.skeleton} />
          <span className={`${styles.skeleton} ${styles.skeletonShort}`} />
        </span>
      ))}
    </div>
  )
}

export default function CaseStudyCover({ cover, size = "compact" }) {
  let art = null
  if (cover.type === "pipeline") {
    art = <PipelineArt />
  } else if (cover.type === "schedule") {
    art = <ScheduleArt />
  } else if (cover.type === "banking") {
    art = <BankingArt />
  } else if (cover.type === "responsive") {
    art = <ResponsiveArt />
  } else if (cover.type === "bundle") {
    art = <BundleArt />
  } else if (cover.type === "teams") {
    art = <TeamsArt />
  }

  return (
    <div
      className={`${styles.cover} ${styles[size]}`}
      aria-hidden="true"
    >
      {art}
    </div>
  )
}
