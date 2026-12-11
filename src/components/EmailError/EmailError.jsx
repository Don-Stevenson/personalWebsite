import { LuCircleAlert } from "react-icons/lu"
import styles from "./EmailError.module.css"

// Always rendered so it can act as a polite live region and as the
// aria-describedby target of its field; the message appears inside it.
export function EmailError({ id, errorMsg }) {
  return (
    <div id={id} className={styles.errorContainer} aria-live="polite">
      {errorMsg && (
        <p className={styles.errorText}>
          <LuCircleAlert className={styles.errorIcon} aria-hidden="true" />
          {errorMsg}
        </p>
      )}
    </div>
  )
}
