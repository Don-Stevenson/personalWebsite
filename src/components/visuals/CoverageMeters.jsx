import React from "react"
import Figure from "./Figure"
import styles from "./visuals.module.css"

// LS-03: both repos started just over 40%. The start marker is an
// approximate position, so it is labelled as such.
const rows = [
  { name: "Frontend", value: 97.7 },
  { name: "Backend", value: 92.3 },
]
const START = 40

export default function CoverageMeters() {
  return (
    <Figure
      title="Test coverage (statements)"
      caption="Both repos started just over 40%. I split the untested code into 40+ testing tickets shared across the team."
    >
      <ul className={styles.meters} role="list">
        {rows.map(({ name, value }) => (
          <li key={name} className={styles.meterRow}>
            <span className={styles.meterName}>{name}</span>
            <span
              className={styles.meterTrack}
              role="img"
              aria-label={`${name}: ${value}%, up from just over ${START}%`}
            >
              <span
                className={styles.meterFill}
                style={{ width: `${value}%` }}
              />
              <span
                className={styles.meterStart}
                style={{ left: `${START}%` }}
              />
            </span>
            <span className={styles.meterValue} aria-hidden="true">
              {value}%
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.meterKey} aria-hidden="true">
        <span className={styles.meterKeyTick} />
        Starting point, just over {START}%
      </p>
    </Figure>
  )
}
