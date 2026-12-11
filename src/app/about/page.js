import AboutPage from "../../views/AboutPage"

export const metadata = {
  title: "About",
  description:
    "Don Stevenson is a full-stack developer and tech lead in Toronto: Tech Lead at Landseed, formerly at TribalScale, and a former teacher.",
  alternates: { canonical: "/about/" },
}

export default function About() {
  return <AboutPage title="About Me." />
}
