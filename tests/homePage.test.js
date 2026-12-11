import { render, screen, within } from "@testing-library/react"
import HomePage from "../src/views/HomePage"
import { caseStudies } from "../src/content/caseStudies"
import { links } from "../src/content/site"

describe("HomePage", () => {
    it("should render the new headline as the only h1", () => {
        render(<HomePage />)

        // jsdom treats the accent <span> as a block and inserts a space in the
        // computed name; browsers do not, so assert on text content instead.
        const headings = screen.getAllByRole("heading", { level: 1 })
        expect(headings).toHaveLength(1)
        expect(headings[0]).toHaveTextContent("Full-stack developer and tech lead.")
    })

    it("should link the hero actions to case studies, the résumé and contact", () => {
        render(<HomePage />)

        expect(screen.getByRole("link", { name: "View case studies" })).toHaveAttribute("href", expect.stringMatching(/^\/work\/?$/))
        const resume = screen.getByRole("link", { name: /Download résumé/ })
        expect(resume).toHaveAttribute("href", links.resume)
        expect(resume).toHaveAttribute("target", "_blank")
        expect(screen.getByRole("link", { name: "Work with me" })).toHaveAttribute("href", expect.stringMatching(/^\/contact\/?$/))
    })

    it("should show the proof strip figures", () => {
        render(<HomePage />)

        const strip = screen.getByRole("region", { name: "Highlights" })
        expect(within(strip).getByText("97.7%")).toBeInTheDocument()
        expect(within(strip).getByText("+20%")).toBeInTheDocument()
    })

    it("should link every case study once", () => {
        render(<HomePage />)

        caseStudies.forEach(study => {
            const link = screen.getByRole("link", { name: study.card.title })
            // next/link adds the trailing slash only when trailingSlash is on (the real build).
            expect(link).toHaveAttribute("href", expect.stringMatching(new RegExp(`^/work/${study.slug}/?$`)))
        })
    })

    it("should no longer show the retired bootcamp projects", () => {
        render(<HomePage />)

        ;["The Weather App", "Nag-me", "Scheduler"].forEach(name => {
            expect(screen.queryByRole("heading", { name })).not.toBeInTheDocument()
        })
    })

    it("should offer paths for employers and freelance clients", () => {
        render(<HomePage />)

        expect(screen.getByRole("heading", { name: "Hiring?" })).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Need a site, store, or web app?" })).toBeInTheDocument()
        expect(screen.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", links.linkedin)
    })
})
