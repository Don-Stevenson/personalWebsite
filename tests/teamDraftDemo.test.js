import { fireEvent, render, screen, within } from "@testing-library/react"
import TeamDraftDemo, { demoPlayers, draftTeams } from "../src/components/visuals/TeamDraftDemo"

const totals = teams => teams.map(team => team.reduce((sum, p) => sum + p.rating, 0))

describe("draftTeams", () => {
    it.each([2, 3, 4])("should place every player once across %i teams", count => {
        const teams = draftTeams(demoPlayers, count)
        const names = teams.flat().map(p => p.name).sort()
        expect(names).toEqual(demoPlayers.map(p => p.name).sort())
        const sizes = teams.map(team => team.length)
        expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThanOrEqual(1)
    })

    it("should spread each group evenly", () => {
        const teams = draftTeams(demoPlayers, 3)
        const women = teams.map(team => team.filter(p => p.group === "W").length)
        expect(Math.max(...women) - Math.min(...women)).toBeLessThanOrEqual(1)
    })

    it.each([[2, 2], [3, 4], [4, 3]])("should keep %i team totals within %i points", (count, spread) => {
        const teamTotals = totals(draftTeams(demoPlayers, count))
        expect(Math.max(...teamTotals) - Math.min(...teamTotals)).toBeLessThanOrEqual(spread)
    })

    it("should be deterministic without a random factor", () => {
        expect(draftTeams(demoPlayers, 3)).toEqual(draftTeams(demoPlayers, 3))
    })
})

describe("TeamDraftDemo", () => {
    it("should start with two teams and switch to four", () => {
        render(<TeamDraftDemo />)

        expect(screen.getAllByRole("heading", { level: 3, name: /^Team \d/ })).toHaveLength(2)
        const group = screen.getByRole("group", { name: "Teams" })
        fireEvent.click(within(group).getByRole("button", { name: "4" }))
        expect(screen.getAllByRole("heading", { level: 3, name: /^Team \d/ })).toHaveLength(4)
        expect(within(group).getByRole("button", { name: "4" })).toHaveAttribute("aria-pressed", "true")
    })

    it("should announce a redraft", () => {
        render(<TeamDraftDemo />)

        fireEvent.click(screen.getByRole("button", { name: "Redraft" }))
        expect(screen.getByRole("status")).toHaveTextContent(/Drafted 2 teams/)
    })
})
