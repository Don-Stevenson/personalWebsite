// Site-wide copy and links. Sources are in docs/site-copy-draft.md.
import { workPath } from "./caseStudies"

export const links = {
  github: "https://github.com/Don-Stevenson",
  linkedin: "https://www.linkedin.com/in/don-stevenson416/",
  // Don is supplying the updated PDF; drop it in public/ under this name.
  resume: "/Don-Stevenson-FullStack-Resume.pdf",
}

export const siteUrl = "https://donstevenson.dev"

export const siteTitle = "Don Stevenson | Full-Stack Developer & Tech Lead"

export const siteDescription =
  "Toronto full-stack developer and tech lead (React, TypeScript, Node.js). Case studies from Landseed, Ford, Manulife, and small-business clients."

// SUM-LEAD, SUM-SENIOR, LS team
export const hero = {
  title: "Full-stack developer and tech lead.",
  subTitle: "I build reliable web products, and the teams that ship them.",
  lead: "6+ years in React, TypeScript, and Node.js. I lead a team of 14 software engineers and 2 QA engineers at Landseed, and before that I shipped for Ford and Manulife at TribalScale.",
}

export const proofStats = [
  {
    value: "9",
    label: "Developers hired",
    href: workPath("landseed-matchland"),
  }, // LS-24
  {
    value: "97.7%",
    label:
      "Landseed's frontend application test coverage, up from just over 40%",
    href: workPath("landseed-matchland"),
  }, // LS-03
  {
    value: "~50%",
    label: "Lowering Landseed's hosting costs",
    href: workPath("landseed-matchland"),
  }, // LS-11
  {
    value: "+20%",
    label: "Online sales for a Shopify client",
    href: workPath("sebastian-knox-woodwinds"),
  }, // SK-01
]

export const howIWork = [
  {
    title: "Lead",
    body: "I plan with leadership, write the tickets, review the code, and own the release.", // LS-01, LS-23, LS-02
  },
  {
    title: "Build",
    body: "Full-stack TypeScript from the data model to the deploy pipeline, with tests from the start.", // LS-04, LS-07, TS-PRAC-01
  },
  {
    title: "Teach",
    body: "Former teacher and department head. I've mentored 100+ bootcamp students and 8 co-op students.", // LHL-01, TS-OPS-03, YAM-03
  },
]

// Freelance services. Each one points at the case studies that prove it.
export const services = [
  {
    title: "Shopify stores",
    body: "Migrations, custom features, and theme updates.",
    proof: ["sebastian-knox-woodwinds"],
  },
  {
    title: "Websites and redesigns",
    body: "Modern, mobile-friendly, and easy to find in search.",
    proof: ["forward-thinking-psychology", "sebastian-knox-woodwinds"],
  },
  {
    title: "Custom web apps",
    body: "Full-stack Next.js and Node.js, built to be maintained.",
    proof: ["loons-team-balancer"],
  },
  {
    title: "Testing and CI/CD for an existing codebase",
    body: "So your team can ship safely.",
    proof: ["landseed-matchland", "sebastian-knox-woodwinds"],
  },
]

// Shown at the bottom of the Ford and Manulife case studies.
export const tribalScaleWork = [
  {
    name: "Ebux",
    body: "Built a sign-up multiplier flow that brought in about 8% more sign-ups and purchases.",
  }, // TS-EBUX-02
  {
    name: "tribalscale.com",
    body: "Moved the site from Gatsby to Next.js with Contentful, for about 30% faster page loads.",
  }, // TS-WEB-01
  {
    name: "ScriptRunner",
    body: "Built React Native and React screens for a prescription delivery app.",
  }, // TS-SR-01
  {
    name: "DayaMed",
    body: "Built a Java Spring Boot API on GoodRx for comparing prescription prices.",
  }, // TS-DAYA-01
  {
    name: "The team",
    body: "Hosted the weekly company-wide demo for a year, for 40–50 people, and mentored 8 co-op students.",
  }, // TS-OPS-02, TS-OPS-03
]

export const about = {
  // kit, LS, TS, SK, YAM-01, YAM-03, LHL-01, TS-OPS-03
  intro:
    "I'm Don, a full-stack developer and tech lead in Toronto. I like building software people can rely on, and teams that enjoy building it.",
  paragraphs: [
    "Right now I'm Tech Lead at Landseed, a Canadian non-profit building MatchLand, a platform that connects landowners with people looking for land to live on. I plan the roadmap with our CEO and director, hire developers, write the tickets, review the pull requests, and own CI/CD for a team of about 14.",
    "Before that, I spent 3.5 years at TribalScale, a Toronto consultancy. I paired and wrote tests first on client teams of 5 to 15, for Ford, Manulife, ScriptRunner, DayaMed, and Ebux. Since 2020 I've also built and looked after websites for small businesses, including a Shopify store I still support.",
    "I came to software from teaching. As a music educator and department head, I led the team that wrote Yamaha Canada's national guitar curriculum, and I trained new teachers across Canada. That still shapes how I work: explaining things clearly, giving useful feedback, and helping newer developers grow. I've mentored 100+ students at Lighthouse Labs and 8 co-op students at TribalScale.",
    "Outside of work I play guitar, arrange music, roast coffee, keep aquariums, take on DIY projects, and play team sports.",
  ],
  // Age-neutral: nothing before 2012.
  experience: [
    {
      dates: "2025 – now",
      role: "Tech Lead & Full-Stack Developer",
      org: "Landseed",
      slug: "landseed-matchland",
    },
    {
      dates: "2021 – 2025",
      role: "Full Stack Agile Software Engineer",
      org: "TribalScale",
    },
    {
      dates: "2020 – now",
      role: "Frontend Web Developer (contract)",
      org: "Sebastian Knox Woodwind Services",
      slug: "sebastian-knox-woodwinds",
    },
    {
      dates: "2021",
      role: "Full-Stack Developer (contract)",
      org: "Harbourfront Centre",
    },
    {
      dates: "2021",
      role: "Full-Stack Developer Mentor & Project Evaluator",
      org: "Lighthouse Labs",
    },
    {
      dates: "2020 – 2021",
      role: "Frontend Web Developer (contract)",
      org: "Forward Thinking Psychological Services",
      slug: "forward-thinking-psychology",
    },
    {
      dates: "2012 – 2019",
      role: "Educator & Course Area Department Head",
      org: "Yamaha Canada Music",
    },
  ],
  // kit
  tools: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express",
    "MongoDB",
    "Redux",
    "TanStack Query",
    "Tailwind CSS",
    "Jest",
    "React Testing Library",
    "Playwright",
    "GitHub Actions",
    "Docker",
    "AWS S3",
    "Railway",
    "Vercel",
  ],
}
