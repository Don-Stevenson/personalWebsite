import React from "react"
import styles from "./Hero.module.css"

export default function Hero({ title, subTitle, children }) {
  return (
    <div className={`container ${styles.hero}`}>
      <h1 className={styles.title} data-testid="title">
        {title}
      </h1>
      {subTitle && (
        <p className={styles.subtitle} data-testid="subtitle1">
          {subTitle}
        </p>
      )}
      {children && <div className={styles.extra}>{children}</div>}
    </div>
  )
}
