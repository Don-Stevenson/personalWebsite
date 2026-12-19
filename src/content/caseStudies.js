// Case study content for the homepage, /work and /work/[slug].
// Every claim comes from Don's master résumé (bullet IDs in comments) or
// from his answers on Dec 10, 2026 ("Don 12/10"). The copy draft that this
// mirrors lives in docs/site-copy-draft.md.

export const categories = [
  { id: "leadership", label: "Leadership" },
  { id: "enterprise", label: "Enterprise client work" },
  { id: "small-business", label: "Small-business sites" },
  { id: "product", label: "Products I built" },
]

// Order here is the homepage order. The first three are featured.
export const caseStudies = [
  {
    slug: "landseed-matchland",
    client: "Landseed",
    category: "leadership",
    featured: true,
    card: {
      title: "Landseed · MatchLand",
      line: "Leading a team of about 14 software engineers, 2 QA engineers, with no project manager, on a non-profit housing platform.",
      tags: ["Tech leadership", "Full-stack", "CI/CD"],
    },
    cover: { src: "/covers/landseed-matchland" },
    title: "Leading a 14-developer team from roadmap to release",
    // LS-03, LS-11
    oneLiner:
      "I lead the team building MatchLand, now in beta. Along the way I led the team from just over 40% to 97.7% frontend test coverage, and cut hosting costs by about half.",
    details: [
      { label: "Role", value: "Tech Lead & Full-Stack Developer" },
      { label: "Dates", value: "Oct 2025 – present" },
      {
        label: "Team",
        value:
          "14 software engineers, 2 QA engineers, and no project manager. I report to the CEO and director.",
      },
      {
        label: "Stack",
        value:
          "Next.js, React, TypeScript, Node.js, Express, MongoDB, Socket.IO, AWS S3, Jest, Playwright, GitHub Actions, Docker, Railway",
      },
    ],
    link: { href: "https://matchland.org/en", label: "Visit matchland.org" },
    challenge: [
      "Landseed is a Canadian non-profit building MatchLand, a platform that matches landowners with people looking for land to live on or build small homes on.",
      "With about 14 software engineers, 2 QA engineer's and no project manager, someone had to turn leadership's goals into a plan, keep two-week sprints moving, and keep quality up as the team grew.",
    ],
    // LS-23, LS-24, LS-01, LS-02, LS-04
    role: "I plan the roadmap with the CEO and director, hire the team, write and estimate the tickets, review pull requests, and own CI/CD and releases. I still build features myself.",
    highlights: [
      {
        title: "Running the team",
        items: [
          "Wrote 241 tickets with acceptance criteria and hour estimates in 11 months.", // LS-01
          "Run planning and a release every two weeks: feature → develop → staging → production.", // LS-01
          "Interviewed 15 candidates and hired 9 developers.", // LS-24
          "Present progress to leadership every 6 weeks, and to the whole organization at AGMs.", // LS-20
        ],
      },
      {
        title: "Quality as a team habit",
        items: [
          "Reviewed 118 pull requests from 14 contributors, using reviews to coach on test design, TypeScript types, and API contracts.", // LS-02
          "Led coverage from just over 40% to 97.7% on the frontend and 92.3% on the backend by splitting untested code into 40+ testing tickets across the team.", // LS-03
          "Brought Playwright end-to-end tests into CI.", // LS-19
        ],
      },
      {
        title: "Privacy by design: the Express Interest flow",
        // LS-07, LS-12, LS-26
        body: "A home seeker's contact details reach a landowner only after approval. I designed the flow and split it into 28 tickets, then built its data model, its REST endpoint, its anti-spam gate, and the frontend interest service, using a client generated from our OpenAPI spec.",
      },
      {
        title: "A cheaper, simpler platform",
        items: [
          "Moved hosting from Vercel to Railway, cutting costs by about 50% with a similar developer experience, and moved the database to MongoDB Atlas.", // LS-11
          "Switched email from AWS SES to Resend, which helped get the MVP into beta sooner.", // LS-10, LS-18
          "Set up the Git workflow, branch rules, PR templates, and GitHub Actions for both repos.", // LS-04
        ],
      },
      {
        title: "AI with guardrails",
        // LS-16
        body: "I brought AI into ticket writing, code drafting, and first-pass reviews. Team rules keep secrets and user data out of AI tools, and hold the line on tests and code standards.",
      },
    ],
    // LS-14
    also: "I also drove bilingual English and Canadian French support, and specified a cookie banner that meets Canadian and Québec rules.",
    results: [
      { value: "97.7%", label: "Frontend test coverage" },
      { value: "92.3%", label: "Backend test coverage" },
      { value: "241", label: "Tickets written in 11 months" },
      { value: "118", label: "Pull requests reviewed" },
      { value: "9", label: "Developers hired" },
      { value: "~50%", label: "Lower hosting costs" },
    ],
    visuals: ["approvalFlow", "coverage", "pipeline"],
  },
  {
    slug: "ford-fleet-scheduler",
    client: "Ford",
    category: "enterprise",
    featured: true,
    card: {
      title: "Ford · Fleet maintenance scheduler",
      line: "Building UI and improving tests for the scheduler Ford fleet customers use in the US and Europe.",
      tags: ["Enterprise", "React", "Testing"],
    },
    // Don 12/11: the cover is Ford's public Ford Pro Service page. The case
    // study's own figure stays an unbranded illustration.
    cover: { src: "/covers/ford-fleet-scheduler" },
    title: "A fleet maintenance scheduler for Ford",
    // TS-FORD-01, Don 12/10
    oneLiner:
      "Through TribalScale, I built React features and improved testing on the tool Ford's fleet customers use to schedule vehicle maintenance in the US and Europe.",
    details: [
      { label: "Client", value: "Ford Motor Company, through TribalScale" },
      {
        label: "Role",
        value: "Full Stack Agile Software Engineer (TribalScale)",
      },
      { label: "Dates", value: "Jul 2023 – Apr 2024" },
      { label: "Team", value: "5" }, // Don 12/10
      {
        label: "Stack",
        value:
          "React, Redux, Ford's Bootstrap-based component library, Azure DevOps Pipelines",
      },
    ],
    link: {
      href: "https://www.fordpro.ca/en-ca/service/",
      label: "Ford Pro fleet service",
    },
    // TS-FORD-01, TS-FORD-04, Don 12/11
    challenge: [
      "Fleet operators need their vehicles serviced with as little downtime as possible. In Ford's scheduler, a fleet customer picks a local dealer, chooses vehicles from their fleet, and adds the services each one needs, like an oil change, tire rotation, new tires, wiper blades, or a timing belt. Behind the scenes, it draws on systems owned by several Ford teams.",
    ],
    highlights: [
      {
        title: "UI built on Ford's design system",
        // TS-FORD-01, Don 12/10
        body: "I built React and Redux features with Ford's Bootstrap-based component library, keeping new screens consistent with Ford's UI.",
      },
      {
        title: "Better testing",
        // Don 12/10, TS-PRAC-01
        body: "I improved testing on the scheduler, working test-first in pairs.",
      },
      {
        title: "Connected to Ford's systems",
        // TS-FORD-04
        body: "I built features that worked with Ford's vehicle data services, its dealer and service systems, and APIs owned by other Ford teams.",
      },
      {
        title: "Enterprise delivery",
        // TS-FORD-03
        body: "I shipped through Azure DevOps Pipelines.",
      },
    ],
    shows: [
      "Working inside a large company's design system",
      "Integrating with other teams' services",
      "Test-first habits",
    ],
    visuals: ["fleetScheduler"],
    footnote:
      "Work done as a contractor through TribalScale. Details are kept general out of respect for the client.",
    showTribalScale: true,
  },
  {
    slug: "sebastian-knox-woodwinds",
    client: "Sebastian Knox Woodwinds",
    category: "small-business",
    featured: true,
    card: {
      title: "Sebastian Knox Woodwinds · Shopify store",
      line: "Moving a woodwind workshop's store from Wix to Shopify, and growing online sales 20%.",
      tags: ["E-commerce", "Shopify", "Client work"],
    },
    // The store's look has changed since the old capture, so show the
    // bundle instead of a screenshot.
    cover: { src: "/covers/sebastian-knox-woodwinds" },
    title: "From Wix to Shopify: +20% online sales for a woodwind workshop",
    // SK, SK-01, SK-02
    oneLiner:
      "I've been the web developer for a Toronto mouthpiece workshop since 2020. I moved its store to Shopify and built features that grew its sales.",
    details: [
      { label: "Client", value: "Sebastian Knox Woodwind Services" },
      { label: "Role", value: "Frontend Web Developer (contract)" },
      { label: "Dates", value: "Apr 2020 – present" },
      { label: "Team", value: "Me, working directly with the owner" },
      {
        label: "Stack",
        value:
          "Shopify, Liquid, JavaScript, HTML, CSS, GitHub Actions, Playwright",
      },
    ],
    link: {
      href: "https://www.sebastianknox.com/",
      label: "Visit sebastianknox.com",
    },
    // SK blurb, SK-01, SK-02
    challenge: [
      "Sebastian Knox is a Toronto woodwind workshop that does custom mouthpiece work, refacing, and repairs, and sells online. The store was on Wix, and customers buying a mouthpiece weren't easily finding the workshop's custom services.",
    ],
    highlights: [
      {
        title: "Wix to Shopify",
        // SK-01
        body: "I migrated the store to Shopify, and online sales grew 20% in 2021.",
      },
      {
        title: "A product-and-service bundle",
        // SK-02, Don 12/11
        body: "Customers who buy a mouthpiece with a refacing get the refacing at 20% off, at the price for that mouthpiece's material. I set the discounted refacing up as its own product in Shopify's inventory and built the bundle in Liquid and JavaScript. If a customer removes the mouthpiece from the cart, the discounted refacing goes with it. The bundle raised sales 10% in 2021 and made the services easier to find.",
      },
      {
        title: "An updated theme",
        // SK-03
        body: "I replaced legacy Liquid (img_url → image_url, include → render), and built custom navigation and cart designs that work on every screen size.",
      },
      {
        title: "Safe to change",
        // SK-06
        body: "I set up GitHub CI/CD with automated unit tests and Playwright end-to-end tests, so other developers can contribute and deploy safely.",
      },
      {
        title: "An ongoing partnership",
        // SK-07, SK-05
        body: "I work directly with the owner to turn business needs into features, and handle SEO, fixes, and support.",
      },
    ],
    results: [
      { value: "+20%", label: "Online sales after the move to Shopify (2021)" },
      { value: "+10%", label: "Sales from the bundle (2021)" },
      { value: "2020", label: "Their web developer since" },
    ],
    visuals: ["bundleDemo"],
    cta: true,
  },
  {
    slug: "manulife-online-banking",
    client: "Manulife",
    category: "enterprise",
    card: {
      title: "Manulife · Online banking",
      line: "Building order cheques and new UX features for Manulife Bank's online banking app.",
      tags: ["Fintech", "React", "TypeScript", "Testing"],
    },
    // Don 12/11: the cover is Manulife's public homepage. The case study's
    // own figure stays an unbranded illustration.
    cover: { src: "/covers/manulife-online-banking" },
    title: "New features for Manulife Bank's online banking",
    // TS-MANU-01, TS-MANU-02
    oneLiner:
      "Through TribalScale, I built the order cheques feature and worked on the rollout of a new UX in Manulife Bank's online banking app, on a 15-person team.",
    details: [
      { label: "Client", value: "Manulife Bank (Canada), through TribalScale" },
      {
        label: "Role",
        value: "Full Stack Agile Software Engineer (TribalScale)",
      },
      { label: "Dates", value: "Apr 2024 – Aug 2024" },
      { label: "Team", value: "15" },
      {
        label: "Stack",
        value:
          "React, TypeScript, Redux, React Query, React Testing Library, Cucumber",
      },
    ],
    link: {
      href: "https://www.manulife.com/ca/en/personal",
      label: "Visit manulife.com",
    },
    // TS-MANU-01, TS-MANU-02
    challenge: [
      "Manulife was rolling out a new user experience in its online banking app, and adding self-serve features for signed-in customers, like ordering cheques.",
    ],
    highlights: [
      {
        title: "Order cheques",
        // TS-MANU-02: never say "migrated"
        body: "I built the feature that lets signed-in customers order cheques online. The codebase was TypeScript and Redux, and was moving to React Query.",
      },
      {
        title: "The new UX rollout",
        // TS-MANU-01
        body: "I built features for the rollout of the app's new user experience.",
      },
      {
        title: "Tested at two levels",
        // TS-MANU-01
        body: "React Testing Library unit tests, plus Cucumber end-to-end scenarios.",
      },
      {
        title: "Working with the client",
        // TS-PRAC-02
        body: "I worked with Manulife stakeholders in daily standups, weekly demos, and story acceptance.",
      },
    ],
    visuals: ["banking"],
    footnote:
      "Work done as a contractor through TribalScale. Details are kept general out of respect for the client.",
    showTribalScale: true,
  },
  {
    slug: "loons-team-balancer",
    client: "Loons Team Balancer",
    category: "product",
    card: {
      title: "Loons Team Balancer · Product",
      line: "A web app I designed, built, and run on my own that balances weekly soccer teams for 200+ players.",
      tags: ["Product", "Next.js", "Algorithms"],
    },
    // The old GIF showed a login and real players, so no screenshot until
    // there's a fresh recording with made-up players.
    cover: { src: "/covers/loons-team-balancer" },
    title: "Fair teams every week, for 200+ players",
    // TEAMS-01, TEAMS-02, Don 12/10
    oneLiner:
      "I built and maintain a full-stack app that splits a weekly soccer group into balanced teams, using only the players who have confirmed.",
    details: [
      { label: "Role", value: "Creator and sole developer" },
      { label: "Dates", value: "Sep 2024 – present" },
      { label: "Users", value: "200+ players" }, // Don 12/10
      {
        label: "Stack",
        value:
          "Next.js, React, TanStack Query, Tailwind CSS, Node.js, MongoDB, Mongoose, JWT, bcrypt, Pragmatic Drag and Drop, Heja API, Jest, React Testing Library, GitHub Actions, Vercel",
      },
    ],
    link: {
      href: "https://create-teams.vercel.app/login",
      label: "Open the app (login required)",
    },
    challenge: [
      "Picking fair teams by hand for a large weekly group is hard to do well. The organizer also needs to pick only from players who have confirmed.",
    ],
    highlights: [
      {
        title: "The balancing algorithm",
        // TEAMS-01
        body: "A modified serpentine draft across six skill ratings, balanced by gender, with a small random factor so teams change from week to week.",
      },
      {
        title: "Real RSVPs",
        // TEAMS-02
        body: "The app pulls upcoming games and RSVPs from the Heja team app API, so the organizer picks only from confirmed players. A CLI script renews the yearly API token.",
      },
      {
        title: "Tools for the organizer",
        // TEAMS-03
        items: [
          "Drag-and-drop editing with live score updates",
          "Custom team colours and game dates",
          "Up to 20 teams",
          "A print-friendly layout",
        ],
      },
      {
        title: "Fast and light on the API",
        // TEAMS-06
        items: [
          "Tuned the TanStack Query cache: 5-minute stale time, 10-minute garbage collection, no refetch on window focus.",
          "Edits are written straight into the cache instead of refetching the player list.",
          "The Heja games list is cached on the server, to cut repeat API calls.",
        ],
      },
      {
        title: "Built to last",
        // TEAMS-04, TEAMS-05, stats
        items: [
          "About 86% statement coverage with Jest and React Testing Library",
          "GitHub Actions CI and Vercel deploys",
          "JWT authentication with bcrypt, request validation, and XSS sanitization",
          "386 commits",
        ],
      },
    ],
    results: [
      { value: "200+", label: "Players" },
      { value: "386", label: "Commits" },
      { value: "~86%", label: "Test coverage" },
      { value: "20", label: "The most teams per game" },
    ],
    visuals: ["draftDemo"],
  },
  {
    slug: "forward-thinking-psychology",
    client: "Forward Thinking Psychology",
    category: "small-business",
    card: {
      title: "Forward Thinking Psychology · Website",
      line: "Redesigning a therapy clinic's website for a cleaner, mobile-friendly experience.",
      tags: ["Client work", "Web design", "SEO"],
    },
    // Don 12/11: the cover shows the clinic's current site, which has changed
    // since 2021. The copy still doesn't claim the current version.
    cover: { src: "/covers/forward-thinking-psychology" },
    title: "A cleaner, mobile-friendly site for a therapy clinic",
    // FT-01, FT-03, FT-04
    oneLiner:
      "I worked with the clinic's owner to redesign its website and tidy up the tech behind it.",
    details: [
      { label: "Client", value: "Forward Thinking Psychological Services" },
      { label: "Role", value: "Frontend Web Developer (contract)" },
      { label: "Dates", value: "Oct 2020 – Apr 2021" },
      { label: "Stack", value: "Wix, HTML, CSS, JavaScript, Google Workspace" },
    ],
    // Don 12/10: link to the clinic, but don't claim the current version.
    link: { href: "https://ftpsych.ca/", label: "Visit ftpsych.ca" },
    // FT blurb, FT-01
    challenge: [
      "An Ontario clinic offering in-person and online therapy wanted its site to feel more modern and to work well on phones.",
    ],
    highlights: [
      {
        title: "Redesign",
        // FT-01
        body: "I used custom HTML, CSS, and JavaScript for a more modern, mobile-friendly experience.",
      },
      {
        title: "Search",
        // FT-02
        body: "I ran an SEO audit and fixed what it found.",
      },
      {
        title: "Behind the scenes",
        // FT-03
        body: "I moved staff email from a legacy IMAP host to Google Workspace.",
      },
      {
        title: "Partnership",
        // FT-04
        body: "I worked with the owner to prioritize improvements, and gave ongoing support.",
      },
    ],
    visuals: ["scope"],
  },
]

export const workPath = slug => `/work/${slug}/`

export function getCaseStudy(slug) {
  return caseStudies.find(study => study.slug === slug)
}

// The case study after this one, wrapping to the first.
export function getNextCaseStudy(slug) {
  const index = caseStudies.findIndex(study => study.slug === slug)
  if (index === -1) return undefined
  return caseStudies[(index + 1) % caseStudies.length]
}
