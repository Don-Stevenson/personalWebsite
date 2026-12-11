import React from "react"
import Figure from "./Figure"
import styles from "./visuals.module.css"

// LS-04 (Git workflow, branch rules, PR templates, CI on every PR) and the
// two-week sprint release cadence.
const stages = [
  { name: "feature", note: "Work in progress" },
  { name: "develop", note: "Integration" },
  { name: "staging", note: "Pre-release" },
  { name: "production", note: "End of each two-week sprint" },
]

const checks = ["Lint", "Tests", "Build"]

export default function ReleasePipeline() {
  return (
    <Figure
      title="Branch and release flow"
      caption="Set up for both repos, with branch rules and PR templates tied to GitHub Projects. GitHub Actions runs lint, tests, and a build on every pull request."
      wide
    >
      <ol className={styles.stages}>
        {stages.map(({ name, note }, i) => (
          <li
            key={name}
            className={`${styles.stage} ${i === stages.length - 1 ? styles.stageAccent : ""}`}
          >
            <code className={styles.stageName}>{name}</code>
            <span className={styles.stageNote}>{note}</span>
          </li>
        ))}
      </ol>
      <div className={styles.checks}>
        <span className={styles.checksLabel}>On every pull request</span>
        <ul className={styles.checkList} role="list">
          {checks.map(check => (
            <li key={check} className={styles.check}>
              <span className={styles.checkDot} aria-hidden="true" />
              {check}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
