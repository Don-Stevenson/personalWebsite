import React from "react"
import { LuChevronDown, LuLock, LuArrowRight } from "react-icons/lu"
import Figure from "./Figure"
import styles from "./visuals.module.css"

// TS-MANU-02. An unbranded illustration of an order-cheques screen. The
// layout, names, and numbers are made up: nothing is copied from
// Manulife's app, and there is no logo or brand colour.
const quantities = [50, 100, 200]
const chequeStyles = [
  { name: "Classic", className: "swatchClassic" },
  { name: "Slate", className: "swatchSlate" },
  { name: "Sage", className: "swatchSage" },
]

const description =
  "Illustration of an online banking page for ordering cheques. The customer picks an account, how many cheques, a cheque style, and a starting number, checks the delivery address, and sees a preview of the cheque before reviewing the order."

export default function BankingMock() {
  return (
    <Figure
      title="Ordering cheques online"
      caption="An illustration, not a screenshot of Manulife's app."
      wide
    >
      <div className={styles.app} role="img" aria-label={description}>
        <div className={styles.appWindow}>
          <div className={styles.appChrome}>
            <span className={styles.appDots}>
              <span />
              <span />
              <span />
            </span>
            <span className={styles.appUrl}>
              <LuLock aria-hidden="true" />
              Online banking
            </span>
          </div>

          <div className={styles.appHeader}>
            <span className={styles.appBrand}>
              <span className={styles.appLogo} />
              Online banking
            </span>
            <span className={styles.appNav}>
              <span>Accounts</span>
              <span>Pay and transfer</span>
              <span className={styles.appNavActive}>Services</span>
            </span>
            <span className={styles.appAvatar}>JE</span>
          </div>

          <div className={styles.appBody}>
            <div className={styles.appHeading}>
              <span className={styles.appCrumbs}>Services / Order cheques</span>
              <span className={styles.appTitle}>Order cheques</span>
            </div>
            <span className={styles.appSteps}>
              <span className={styles.appStepActive}>
                <span className={styles.appStepNumber}>1</span>
                Details
              </span>
              <span className={styles.appStepRule} />
              <span>
                <span className={styles.appStepNumber}>2</span>
                Review
              </span>
              <span className={styles.appStepRule} />
              <span>
                <span className={styles.appStepNumber}>3</span>
                Confirmation
              </span>
            </span>

            <div className={styles.bankGrid}>
              <div className={styles.appPanel}>
                <span className={styles.bankField}>
                  <span className={styles.appLabel}>Account</span>
                  <span className={styles.bankInput}>
                    <span className={styles.bankGrow}>Chequing ••• 4821</span>
                    <span
                      className={`${styles.appMuted} ${styles.bankBalance}`}
                    >
                      $2,340.18
                    </span>
                    <LuChevronDown aria-hidden="true" />
                  </span>
                </span>

                <span className={styles.bankField}>
                  <span className={styles.appLabel}>How many cheques</span>
                  <span className={styles.bankSegments}>
                    {quantities.map(quantity => (
                      <span
                        key={quantity}
                        className={
                          quantity === 100 ? styles.bankSegmentActive : ""
                        }
                      >
                        {quantity}
                      </span>
                    ))}
                  </span>
                </span>

                <span className={styles.bankField}>
                  <span className={styles.appLabel}>Cheque style</span>
                  <span className={styles.bankSwatches}>
                    {chequeStyles.map((style, i) => (
                      <span
                        key={style.name}
                        className={`${styles.bankSwatch} ${styles[style.className]} ${i === 0 ? styles.bankSwatchActive : ""}`}
                      >
                        {style.name}
                      </span>
                    ))}
                  </span>
                </span>

                <span className={styles.bankField}>
                  <span className={styles.appLabel}>
                    Start at cheque number
                  </span>
                  <span className={styles.bankInput}>101</span>
                </span>

                <span className={styles.bankField}>
                  <span className={styles.appLabel}>Ship to</span>
                  <span className={styles.bankShip}>
                    <span className={styles.bankGrow}>
                      Jordan Ellis
                      <span className={styles.appMuted}>
                        123 Example Street, Toronto ON
                      </span>
                    </span>
                    <span className={styles.appLink}>Change</span>
                  </span>
                </span>
              </div>

              <div className={styles.bankAside}>
                <span className={styles.appLabel}>Preview</span>
                <span className={styles.cheque}>
                  <span className={styles.chequeTop}>
                    <span className={styles.chequeHolder}>
                      <span className={styles.chequeName}>Jordan Ellis</span>
                      123 Example Street
                      <br />
                      Toronto ON
                    </span>
                    <span className={styles.chequeNumber}>No. 101</span>
                  </span>
                  <span className={styles.chequeDate}>
                    Date
                    <span className={styles.chequeLine} />
                  </span>
                  <span className={styles.chequeRow}>
                    Pay to the order of
                    <span className={styles.chequeLine} />
                    <span className={styles.chequeAmount}>$</span>
                  </span>
                  <span className={styles.chequeRow}>
                    <span className={styles.chequeLine} />
                    Dollars
                  </span>
                  <span className={styles.chequeRow}>
                    Memo
                    <span className={styles.chequeLine} />
                    <span
                      className={`${styles.chequeLine} ${styles.chequeSignature}`}
                    />
                  </span>
                  <span className={styles.chequeMicr}>
                    000101 &nbsp; 12345-000 &nbsp; 0004821
                  </span>
                </span>

                <span className={styles.bankSummary}>
                  <span>
                    <span className={styles.appMuted}>Quantity</span>
                    100 cheques
                  </span>
                  <span>
                    <span className={styles.appMuted}>Style</span>
                    Classic
                  </span>
                  <span>
                    <span className={styles.appMuted}>Numbers</span>
                    101 to 200
                  </span>
                </span>
              </div>
            </div>

            <div className={styles.appActions}>
              <span className={styles.appButtonGhost}>Cancel</span>
              <span className={styles.appButton}>
                Review order
                <LuArrowRight aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
