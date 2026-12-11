import { fireEvent, render, screen, within } from "@testing-library/react"
import BundleDemo, {
    addToCart,
    bundlePrice,
    cartTotals,
    removeFromCart,
} from "../src/components/visuals/BundleDemo"

describe("bundle demo logic", () => {
    it("should take 20% off the refacing", () => {
        expect(bundlePrice(395)).toBe(316)
        expect(bundlePrice(503)).toBe(402.4)
    })

    it("should remove the discounted refacing with its mouthpiece", () => {
        const cart = addToCart(addToCart([], "rubber", true), "brass", true)
        const next = removeFromCart(cart, "rubber")
        expect(next.map(line => line.id)).toEqual(["brass", "brass-refacing"])
    })

    it("should keep the mouthpiece when only the refacing is removed", () => {
        const cart = addToCart([], "rubber", true)
        expect(removeFromCart(cart, "rubber-refacing").map(line => line.id)).toEqual(["rubber"])
    })

    it("should add each one-of-a-kind mouthpiece only once", () => {
        const cart = addToCart([], "rubber", false)
        expect(addToCart(cart, "rubber", true)).toBe(cart)
    })

    it("should total the cart and the bundle savings", () => {
        expect(cartTotals(addToCart([], "rubber", true))).toEqual({ subtotal: 766, savings: 79 })
    })
})

describe("BundleDemo", () => {
    it("should start with a mouthpiece and its discounted refacing in the cart", () => {
        render(<BundleDemo />)
        const cart = screen.getByRole("list")

        expect(within(cart).getByText("Vintage hard rubber alto")).toBeInTheDocument()
        expect(within(cart).getByText("Refacing, hard rubber")).toBeInTheDocument()
        expect(screen.getByRole("button", { name: /In your cart/ })).toBeDisabled()
    })

    it("should drop the refacing when the mouthpiece is removed", () => {
        render(<BundleDemo />)
        fireEvent.click(screen.getByRole("button", { name: "Remove Vintage hard rubber alto" }))

        expect(screen.queryByText("Refacing, hard rubber")).not.toBeInTheDocument()
        expect(screen.getByText("Your cart is empty.")).toBeInTheDocument()
        expect(screen.getByRole("status")).toHaveTextContent("Its 20%-off refacing was removed too.")
        expect(screen.getByRole("heading", { name: /Your cart/ })).toHaveFocus()
    })

    it("should price the refacing by material", () => {
        render(<BundleDemo />)
        fireEvent.click(screen.getByRole("button", { name: "Brass or silver" }))
        fireEvent.click(screen.getByRole("button", { name: "Add to cart" }))

        const cart = screen.getByRole("list")
        expect(within(cart).getByText("Refacing, brass or silver")).toBeInTheDocument()
        expect(within(cart).getByText("$402.40")).toBeInTheDocument()
        expect(screen.getByRole("button", { name: "Brass or silver" })).toHaveAttribute("aria-pressed", "true")
    })
})
