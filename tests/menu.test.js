import { render, screen } from "@testing-library/react"
import Menu from "../src/components/NavBar/Menu/Menu"

describe("Menu", () => {
    it("should list Work, About and Contact", () => {
        render(<Menu id="menu" open={false} pathname="/" onNavigate={() => {}} />)

        expect(screen.getAllByRole("link").map(link => link.textContent)).toEqual(["Work", "About", "Contact"])
    })

    it("should mark Work as current on a case study page", () => {
        render(<Menu id="menu" open={false} pathname="/work/landseed-matchland/" onNavigate={() => {}} />)

        expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page")
        expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current")
    })
})
