"use client"
import React, { useId, useRef, useState } from "react"
import { LuCornerDownRight, LuShoppingBag, LuX } from "react-icons/lu"
import Figure from "./Figure"
import MouthpieceIcon from "./MouthpieceIcon"
import styles from "./visuals.module.css"

// SK-02, Don 12/11. A mouthpiece bought together with a refacing gets the
// refacing at 20% off, at the price for that mouthpiece's material. In the
// store, the discounted refacing is its own product in Shopify's
// inventory, and it leaves the cart when its mouthpiece does. Products and
// prices here are examples.
export const BUNDLE_DISCOUNT = 0.2

export const demoMouthpieces = [
  {
    id: "rubber",
    name: "Vintage hard rubber alto",
    material: "Hard rubber",
    price: 450,
    refacing: 395,
  },
  {
    id: "brass",
    name: "Vintage brass tenor",
    material: "Brass or silver",
    price: 620,
    refacing: 503,
  },
  {
    id: "steel",
    name: "Stainless steel tenor",
    material: "Steel or bronze",
    price: 540,
    refacing: 575,
  },
]

const productById = Object.fromEntries(demoMouthpieces.map(p => [p.id, p]))

const money = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  currencyDisplay: "narrowSymbol",
})

export const bundlePrice = price =>
  Math.round(price * (1 - BUNDLE_DISCOUNT) * 100) / 100

const refacingId = productId => `${productId}-refacing`

// A mouthpiece is one of a kind, so it can only be in the cart once.
export function addToCart(cart, productId, withRefacing) {
  if (cart.some(line => line.id === productId)) return cart
  const next = [...cart, { id: productId, kind: "mouthpiece", productId }]
  if (withRefacing) {
    next.push({
      id: refacingId(productId),
      kind: "refacing",
      productId,
      parentId: productId,
    })
  }
  return next
}

// Removing a mouthpiece also removes the discounted refacing tied to it.
export function removeFromCart(cart, id) {
  return cart.filter(line => line.id !== id && line.parentId !== id)
}

export function cartTotals(cart) {
  return cart.reduce(
    (totals, line) => {
      const product = productById[line.productId]
      if (line.kind === "mouthpiece") {
        totals.subtotal += product.price
      } else {
        const price = bundlePrice(product.refacing)
        totals.subtotal += price
        totals.savings += product.refacing - price
      }
      return totals
    },
    { subtotal: 0, savings: 0 },
  )
}

export default function BundleDemo() {
  const [selectedId, setSelectedId] = useState("rubber")
  const [withRefacing, setWithRefacing] = useState(true)
  const [cart, setCart] = useState(() => addToCart([], "rubber", true))
  const [announcement, setAnnouncement] = useState("")
  const cartHeading = useRef(null)
  const optionsLabel = useId()
  const offerId = useId()

  const product = productById[selectedId]
  const inCart = cart.some(line => line.id === selectedId)
  const mouthpieces = cart.filter(line => line.kind === "mouthpiece")
  const { subtotal, savings } = cartTotals(cart)

  const add = () => {
    setCart(current => addToCart(current, selectedId, withRefacing))
    setAnnouncement(
      withRefacing
        ? `Added ${product.name} and a refacing at 20% off.`
        : `Added ${product.name}.`,
    )
  }

  const remove = line => {
    const item = productById[line.productId]
    const hadRefacing = cart.some(other => other.parentId === line.id)
    setCart(current => removeFromCart(current, line.id))
    if (line.kind === "refacing") {
      setAnnouncement(`Removed the refacing. ${item.name} stays in your cart.`)
    } else if (hadRefacing) {
      setAnnouncement(
        `Removed ${item.name}. Its 20%-off refacing was removed too.`,
      )
    } else {
      setAnnouncement(`Removed ${item.name}.`)
    }
    // The button that had focus is gone, so move focus to the cart.
    cartHeading.current?.focus()
  }

  return (
    <Figure
      title="Try the bundle"
      caption="A simplified demo with example products and prices. On the store, refacing costs more for metal mouthpieces than for hard rubber."
      wide
    >
      <div className={styles.shop}>
        <div className={styles.shopLayout}>
          <div className={styles.shopPanel}>
            <span className={styles.shopEyebrow}>Product page</span>
            <div className={styles.product}>
              <span className={styles.productArt}>
                <MouthpieceIcon tone={product.id} />
              </span>
              <span className={styles.productText}>
                <span className={styles.productName}>{product.name}</span>
                <span className={styles.productPrice}>
                  {money.format(product.price)}
                </span>
              </span>
            </div>

            <div className={styles.optionGroup}>
              <span id={optionsLabel} className={styles.optionLabel}>
                Mouthpiece material
              </span>
              <div
                className={styles.options}
                role="group"
                aria-labelledby={optionsLabel}
              >
                {demoMouthpieces.map(option => (
                  <button
                    key={option.id}
                    type="button"
                    className={styles.option}
                    aria-pressed={option.id === selectedId}
                    onClick={() => setSelectedId(option.id)}
                  >
                    <MouthpieceIcon
                      tone={option.id}
                      className={styles.optionIcon}
                    />
                    {option.material}
                  </button>
                ))}
              </div>
            </div>

            <label className={styles.offer} htmlFor={offerId}>
              <input
                id={offerId}
                type="checkbox"
                checked={withRefacing}
                disabled={inCart}
                onChange={event => setWithRefacing(event.target.checked)}
              />
              <span className={styles.offerText}>
                <span className={styles.offerTitle}>
                  Add a refacing for this mouthpiece
                </span>
                <span className={styles.offerPrice}>
                  <s>
                    <span className="sr-only">Regular price </span>
                    {money.format(product.refacing)}
                  </s>{" "}
                  <strong>
                    <span className="sr-only">Bundle price </span>
                    {money.format(bundlePrice(product.refacing))}
                  </strong>{" "}
                  · 20% off with this mouthpiece
                </span>
              </span>
            </label>

            <button
              type="button"
              className={styles.addButton}
              onClick={add}
              disabled={inCart}
            >
              <LuShoppingBag aria-hidden="true" />
              {inCart ? "In your cart" : "Add to cart"}
            </button>
          </div>

          <div className={styles.cart}>
            <h3 className={styles.cartTitle} ref={cartHeading} tabIndex={-1}>
              Your cart
              <span className={styles.cartCount}>
                {cart.length} {cart.length === 1 ? "item" : "items"}
              </span>
            </h3>

            {mouthpieces.length === 0 ? (
              <p className={styles.cartEmpty}>Your cart is empty.</p>
            ) : (
              <ul className={styles.cartLines} role="list">
                {mouthpieces.map(line => {
                  const item = productById[line.productId]
                  const child = cart.find(other => other.parentId === line.id)
                  return (
                    <li key={line.id} className={styles.cartGroup}>
                      <div className={styles.cartLine}>
                        <span className={styles.cartThumb}>
                          <MouthpieceIcon tone={item.id} />
                        </span>
                        <span className={styles.cartItem}>
                          <span className={styles.cartName}>{item.name}</span>
                          <span className={styles.cartMeta}>
                            {item.material}
                          </span>
                        </span>
                        <span className={styles.cartPrice}>
                          {money.format(item.price)}
                        </span>
                        <button
                          type="button"
                          className={styles.cartRemove}
                          onClick={() => remove(line)}
                        >
                          <LuX aria-hidden="true" />
                          <span className="sr-only">Remove {item.name}</span>
                        </button>
                      </div>
                      {child && (
                        <div
                          className={`${styles.cartLine} ${styles.cartChild}`}
                        >
                          <LuCornerDownRight
                            className={styles.cartConnector}
                            aria-hidden="true"
                          />
                          <span className={styles.cartItem}>
                            <span className={styles.cartName}>
                              Refacing, {item.material.toLowerCase()}
                            </span>
                            <span className={styles.cartTag}>
                              Bundle · 20% off
                            </span>
                          </span>
                          <span className={styles.cartPrice}>
                            <s>
                              <span className="sr-only">Regular price </span>
                              {money.format(item.refacing)}
                            </s>
                            <span>
                              <span className="sr-only">Bundle price </span>
                              {money.format(bundlePrice(item.refacing))}
                            </span>
                          </span>
                          <button
                            type="button"
                            className={styles.cartRemove}
                            onClick={() => remove(child)}
                          >
                            <LuX aria-hidden="true" />
                            <span className="sr-only">
                              Remove the refacing for {item.name}
                            </span>
                          </button>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}

            {cart.length > 0 && (
              <dl className={styles.cartTotals}>
                <div>
                  <dt>Bundle savings</dt>
                  <dd className={styles.cartSavings}>
                    {savings > 0
                      ? `−${money.format(savings)}`
                      : money.format(0)}
                  </dd>
                </div>
                <div className={styles.cartSubtotal}>
                  <dt>Subtotal</dt>
                  <dd>{money.format(subtotal)}</dd>
                </div>
              </dl>
            )}

            <p className={styles.cartNotice} role="status">
              {announcement}
            </p>
            {!announcement && (
              <p className={styles.cartHint}>
                Try removing the mouthpiece. Its discounted refacing goes with
                it.
              </p>
            )}
          </div>
        </div>
      </div>
    </Figure>
  )
}
