"use client"
import React, { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useOnClickOutside } from "../../hooks"
import Burger from "./Burger/Burger"
import Menu from "./Menu/Menu"
import styles from "./NavBar.module.css"

const MENU_ID = "primary-navigation"

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const node = useRef(null)
  const toggleRef = useRef(null)

  const close = useCallback(() => setOpen(false), [])
  useOnClickOutside(node, close)

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return
    const onKeyDown = event => {
      if (event.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`} ref={node}>
        <Link href="/" className={styles.brand} onClick={close}>
          <span className={styles.mark} aria-hidden="true">
            DS
          </span>
          <span className="sr-only">Don Stevenson, home</span>
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <Burger
            ref={toggleRef}
            open={open}
            setOpen={setOpen}
            controls={MENU_ID}
          />
          <Menu
            id={MENU_ID}
            open={open}
            pathname={pathname}
            onNavigate={close}
          />
        </nav>
      </div>
    </header>
  )
}

export default Navbar
