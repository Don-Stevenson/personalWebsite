import React from "react"
import Link from "next/link"
import styles from "./Menu.module.css"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

// trailingSlash is on, so "/about/" and "/about" are the same page.
const normalize = path => (path ? path.replace(/\/+$/, "") || "/" : "/")

const Menu = ({ id, open, pathname, onNavigate }) => {
  const current = normalize(pathname)

  return (
    <ul
      id={id}
      role="list"
      className={`${styles.list} ${open ? styles.open : ""}`}
    >
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            className={styles.link}
            href={href}
            aria-current={current === href ? "page" : undefined}
            onClick={onNavigate}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default Menu
