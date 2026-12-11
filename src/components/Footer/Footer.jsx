import React from "react"
import styles from "./Footer.module.css"

const year = new Date().toLocaleDateString("en-US", { year: "numeric" })

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copyright}>
          {`Custom site by Don Stevenson ©${year}`}
        </p>
      </div>
    </footer>
  )
}
