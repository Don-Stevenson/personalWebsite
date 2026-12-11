import React from "react"
import styles from "./visuals.module.css"

// Shared frame for case study visuals: a panel plus a caption.
export default function Figure({ title, caption, children, wide = false }) {
  return (
    <figure className={`${styles.figure} ${wide ? styles.wide : ""}`}>
      {title && <p className={styles.figureTitle}>{title}</p>}
      <div className={styles.canvas}>{children}</div>
      {caption && (
        <figcaption className={styles.caption}>{caption}</figcaption>
      )}
    </figure>
  )
}
