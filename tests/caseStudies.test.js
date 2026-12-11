import { render, screen } from "@testing-library/react"
import CaseStudyPage from "../src/views/CaseStudyPage"
import {
    caseStudies,
    categories,
    getCaseStudy,
    getNextCaseStudy,
} from "../src/content/caseStudies"
import { proofStats, services } from "../src/content/site"

describe("case study content", () => {
    it("should have unique slugs and known categories", () => {
        const slugs = caseStudies.map(study => study.slug)
        expect(new Set(slugs).size).toBe(slugs.length)
        const categoryIds = categories.map(c => c.id)
        caseStudies.forEach(study => expect(categoryIds).toContain(study.category))
    })

    it("should give every case study the fields its page needs", () => {
        caseStudies.forEach(study => {
            expect(study.title).toBeTruthy()
            expect(study.oneLiner).toBeTruthy()
            expect(study.card.title).toBeTruthy()
            expect(study.challenge.length).toBeGreaterThan(0)
            expect(study.highlights.length).toBeGreaterThan(0)
            expect(study.details.length).toBeGreaterThan(0)
        })
    })

    it("should feature exactly three case studies", () => {
        expect(caseStudies.filter(study => study.featured)).toHaveLength(3)
    })

    it("should point proof figures and services at real case studies", () => {
        proofStats.forEach(({ href }) => {
            const slug = href.split("/")[2]
            expect(getCaseStudy(slug)).toBeDefined()
        })
        services.forEach(({ proof }) => proof.forEach(slug => expect(getCaseStudy(slug)).toBeDefined()))
    })

    it("should never label Landseed as volunteer work", () => {
        expect(JSON.stringify(caseStudies)).not.toMatch(/volunteer/i)
    })

    it("should wrap the next case study back to the first", () => {
        const last = caseStudies[caseStudies.length - 1]
        expect(getNextCaseStudy(last.slug)).toBe(caseStudies[0])
        expect(getNextCaseStudy("missing")).toBeUndefined()
    })
})

describe("CaseStudyPage", () => {
    it("should render the Landseed case study", () => {
        const study = getCaseStudy("landseed-matchland")
        render(<CaseStudyPage study={study} next={getNextCaseStudy(study.slug)} />)

        expect(screen.getByRole("heading", { level: 1, name: study.title })).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Highlights" })).toBeInTheDocument()
        expect(screen.getByText("Tech Lead & Full-Stack Developer")).toBeInTheDocument()
        expect(screen.getByRole("img", { name: /Frontend: 97.7%/ })).toBeInTheDocument()
        expect(screen.getByRole("link", { name: /Next case study/ })).toHaveAttribute(
            "href",
            expect.stringMatching(/^\/work\/ford-fleet-scheduler\/?$/),
        )
    })

    it("should open the client's site in a new tab", () => {
        const study = getCaseStudy("forward-thinking-psychology")
        render(<CaseStudyPage study={study} />)

        const link = screen.getByRole("link", { name: /Visit ftpsych.ca/ })
        expect(link).toHaveAttribute("href", "https://ftpsych.ca/")
        expect(link).toHaveAttribute("rel", "noopener noreferrer")
    })

    it("should describe the Ford scheduler illustration as one image", () => {
        const study = getCaseStudy("ford-fleet-scheduler")
        render(<CaseStudyPage study={study} />)

        expect(screen.getByRole("img", { name: /fleet service scheduler/ })).toHaveAccessibleName(
            expect.stringMatching(/3 vehicles and 6 services/),
        )
        expect(screen.getByText(/not a screenshot of Ford's app/)).toBeInTheDocument()
    })

    it("should describe the Manulife illustration as one image", () => {
        const study = getCaseStudy("manulife-online-banking")
        render(<CaseStudyPage study={study} />)

        expect(screen.getByRole("img", { name: /ordering cheques/ })).toBeInTheDocument()
        expect(screen.getByText(/not a screenshot of Manulife's app/)).toBeInTheDocument()
    })

    it("should show a diagram of the Forward Thinking work instead of the old site", () => {
        const study = getCaseStudy("forward-thinking-psychology")
        render(<CaseStudyPage study={study} />)

        expect(screen.getByText("What the project covered")).toBeInTheDocument()
        expect(screen.getByText("Google Workspace")).toBeInTheDocument()
    })

    it("should show the contractor note and TribalScale work on client pages", () => {
        const study = getCaseStudy("manulife-online-banking")
        render(<CaseStudyPage study={study} />)

        expect(screen.getByText(/contractor through TribalScale/)).toBeInTheDocument()
        expect(screen.getByRole("heading", { name: "Also at TribalScale" })).toBeInTheDocument()
        expect(screen.getByText("Order cheques", { selector: "h3" })).toBeInTheDocument()
    })

    it("should offer a freelance call to action on small-business work", () => {
        const study = getCaseStudy("sebastian-knox-woodwinds")
        render(<CaseStudyPage study={study} />)

        expect(screen.getByRole("link", { name: "Let's talk" })).toHaveAttribute("href", expect.stringMatching(/^\/contact\/?$/))
        expect(screen.getByText("Try the bundle")).toBeInTheDocument()
    })

    it("should not show any old screenshots or GIFs", () => {
        caseStudies.forEach(study => {
            const { container, unmount } = render(<CaseStudyPage study={study} />)
            expect(container.querySelector("img")).toBeNull()
            unmount()
        })
    })
})
