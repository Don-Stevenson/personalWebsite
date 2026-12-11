import React from "react"
import styles from "./Burger.module.css"

const Burger = ({ open, setOpen, controls, ref }) => {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.burger}
      aria-expanded={open}
      aria-controls={controls}
      aria-label="Menu"
      onClick={() => setOpen(!open)}
    >
      <span className={styles.bars} aria-hidden="true">
        <span className={styles.bar} />
        <span className={styles.bar} />
      </span>
    </button>
  )
}

export default Burger
