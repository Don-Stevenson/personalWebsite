import { render, screen } from "@testing-library/react"
import AboutPage from "../src/views/AboutPage"
import { about } from "../src/content/site"

describe("AboutPage", () => {
    it("should render the about page", () => {
        render(<AboutPage title="About Me." />)

        expect(screen.getByText(about.intro)).toBeInTheDocument()
        expect(screen.getByText(/Tech Lead at Landseed/)).toBeInTheDocument()
    })

    it("should render the social links", () => {
        render(<AboutPage title="About Me." />)

        expect(screen.getByRole("link", { name: "GitHub (opens in a new tab)" })).toHaveAttribute(
            "href",
            "https://github.com/Don-Stevenson",
        )
        expect(screen.getByRole("link", { name: "LinkedIn (opens in a new tab)" })).toHaveAttribute(
            "href",
            "https://www.linkedin.com/in/don-stevenson416/",
        )
    })

    it("should keep the experience timeline age-neutral", () => {
        render(<AboutPage title="About Me." />)

        // Nothing dated before 2012 appears on the site.
        const years = about.experience.flatMap(({ dates }) => dates.match(/\d{4}/g) ?? []).map(Number)
        expect(Math.min(...years)).toBeGreaterThanOrEqual(2012)
        expect(screen.getByText("2012 – 2019")).toBeInTheDocument()
    })

    it("should link experience to its case studies", () => {
        render(<AboutPage title="About Me." />)

        expect(screen.getByRole("link", { name: "Landseed" })).toHaveAttribute("href", expect.stringMatching(/^\/work\/landseed-matchland\/?$/))
    })
})
