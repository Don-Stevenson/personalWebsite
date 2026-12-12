import styles from "./CaseStudyCover.module.css"

// How wide each card's cover shows, so the browser picks the 800px file on
// most screens and the 1600px one only where it's needed.
const imageSizes = {
  featured: "(width >= 48rem) min(45vw, 33rem), 100vw",
  compact: "(width >= 64rem) 23rem, (width >= 40rem) 50vw, 100vw",
}

// `cover.src` is the base path: the files are `${src}-800.webp` and
// `${src}-1600.webp`, both 4:3.
export default function CaseStudyCover({ cover, size = "compact" }) {
  const { src } = cover
  return (
    <div className={styles.cover} aria-hidden="true">
      <img
        src={`${src}-800.webp`}
        srcSet={`${src}-800.webp 800w, ${src}-1600.webp 1600w`}
        sizes={imageSizes[size]}
        width={1600}
        height={1200}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}
