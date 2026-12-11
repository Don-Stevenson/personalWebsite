import React from "react"

// A saxophone mouthpiece in side view, shaded by material. Decorative.
const tones = {
  rubber: "oklch(27% 0.012 265)",
  brass: "oklch(76% 0.12 85)",
  steel: "oklch(80% 0.012 250)",
}

export default function MouthpieceIcon({ tone = "rubber", className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 20"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 4H26C40 4 52 7 60 11Q63 13 60 15.5L58 16H4Q2 16 2 14V6Q2 4 4 4Z"
        fill={tones[tone]}
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      <path d="M26 4.5V15.5" stroke="currentColor" strokeOpacity="0.25" />
      <path
        d="M6 6.5H26C38 6.5 48 8.5 55 11"
        fill="none"
        stroke="white"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
