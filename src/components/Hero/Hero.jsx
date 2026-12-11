import React from "react"
import { LuArrowDown } from "react-icons/lu"
import styles from "./Hero.module.css"

// Renders a trailing period in the accent color; the text itself is unchanged.
function Accented({ children }) {
  if (typeof children !== "string" || !children.endsWith(".")) return children
  return (
    <>
      {children.slice(0, -1)}
      <span className={styles.accent}>.</span>
    </>
  )
}

export default function Hero({ title, subTitle, text, children }) {
  return (
    <div className={`container ${styles.hero}`}>
      <h1 className={styles.title} data-testid="title">
        <Accented>{title}</Accented>
      </h1>
      {subTitle && (
        <p className={styles.subtitle} data-testid="subtitle1">
          {subTitle}
        </p>
      )}
      {text && (
        <p className={styles.lead} data-testid="subtitle2">
          {text}
          <LuArrowDown className={styles.leadIcon} aria-hidden="true" />
        </p>
      )}
      {children && <div className={styles.extra}>{children}</div>}
    </div>
  )
}
