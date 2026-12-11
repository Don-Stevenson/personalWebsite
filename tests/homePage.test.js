import { render, screen } from "@testing-library/react"
import HomePage from "../src/views/HomePage"

describe("HomePage", () => {
    it("should render the home page", () => {
        render(
            <HomePage
                title="Engineering Solutions."
                subTitle="Continuously Improving."
                text="Checkout my work below"
            />,
        )

        const title = screen.getByTestId("title")
        const subTitle = screen.getByTestId("subtitle1")
        const text = screen.getByTestId("subtitle2")
        expect(title).toBeInTheDocument()
        expect(subTitle).toBeInTheDocument()
        expect(text).toBeInTheDocument()
    })

    it("should render the page title as the only h1", () => {
        render(<HomePage title="Engineering Solutions." />)

        // jsdom treats the accent <span> as a block and inserts a space in the
        // computed name; browsers do not, so assert on text content instead.
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            "Engineering Solutions.",
        )
    })

    it("should expose project previews as toggle buttons", () => {
        render(<HomePage title="Engineering Solutions." />)

        const previews = screen.getAllByRole("button", { name: /Play animated preview of/ })
        expect(previews.length).toBeGreaterThan(0)
        previews.forEach(button => expect(button).toHaveAttribute("aria-pressed", "false"))
    })
})
