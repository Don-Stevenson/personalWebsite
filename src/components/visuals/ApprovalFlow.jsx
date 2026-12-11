import React from "react"
import { LuLock, LuMail, LuShieldCheck, LuUserRound } from "react-icons/lu"
import Figure from "./Figure"
import styles from "./visuals.module.css"

// LS-07: contact details reach a landowner only after approval, by
// templated email; an anti-spam terms gate comes first. The master file
// does not say who approves, so the diagram doesn't either.
const steps = [
  {
    icon: LuShieldCheck,
    title: "Terms first",
    body: "A home seeker accepts the terms before sending interest. This is the anti-spam gate.",
  },
  {
    icon: LuUserRound,
    title: "Interest sent",
    body: "The seeker expresses interest in a listing.",
  },
  {
    icon: LuLock,
    title: "Held for approval",
    body: "Contact details stay private while the interest waits for approval.",
  },
  {
    icon: LuMail,
    title: "Connected",
    body: "Once approved, a templated email puts the seeker in touch with the landowner.",
  },
]

export default function ApprovalFlow() {
  return (
    <Figure
      title="The Express Interest flow"
      caption="Simplified. Contact details move only after approval."
      wide
    >
      <ol className={styles.flow}>
        {steps.map(({ icon: Icon, title, body }, i) => (
          <li
            key={title}
            className={`${styles.step} ${i === steps.length - 1 ? styles.stepAccent : ""}`}
          >
            <span className={styles.stepIcon} aria-hidden="true">
              <Icon />
            </span>
            <span className={styles.stepNumber}>Step {i + 1}</span>
            <span className={styles.stepTitle}>{title}</span>
            <span className={styles.stepBody}>{body}</span>
          </li>
        ))}
      </ol>
    </Figure>
  )
}
