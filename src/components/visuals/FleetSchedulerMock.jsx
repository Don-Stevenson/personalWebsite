import React from "react"
import {
  LuArrowRight,
  LuCheck,
  LuLock,
  LuMapPin,
  LuPlus,
  LuTruck,
} from "react-icons/lu"
import Figure from "./Figure"
import styles from "./visuals.module.css"

// TS-FORD-01, TS-FORD-04, Don 12/11. An unbranded illustration of the
// scheduling flow: pick a dealer, pick vehicles from the fleet, then add
// services for each one. The dealer, vehicles, and layout are made up, and
// there is no logo or brand colour.
const services = [
  "Oil change",
  "Tire rotation",
  "New tires",
  "Wiper blades",
  "Timing belt",
]

const vehicles = [
  {
    unit: "Unit 104",
    model: "2022 Transit 250",
    selected: ["Oil change", "Tire rotation", "Wiper blades"],
  },
  {
    unit: "Unit 112",
    model: "2021 F-150",
    selected: ["New tires", "Oil change"],
  },
  { unit: "Unit 118", model: "2019 Transit Custom", selected: ["Timing belt"] },
]

const fleet = [...vehicles, { unit: "Unit 121", model: "2023 Ranger" }]

const serviceCount = vehicles.reduce((sum, v) => sum + v.selected.length, 0)

const steps = [
  { label: "Dealer", state: "done" },
  { label: "Vehicles", state: "done" },
  { label: "Services", state: "active" },
  { label: "Time", state: "todo" },
]

const description = `Illustration of a fleet service scheduler. A dealer is chosen, three of the fleet's vehicles are selected, and services are added for each vehicle, such as an oil change, tire rotation, new tires, wiper blades, or a timing belt. The summary reads ${vehicles.length} vehicles and ${serviceCount} services, ready to choose a time.`

export default function FleetSchedulerMock() {
  return (
    <Figure
      title="Scheduling service for a fleet"
      caption="An illustration, not a screenshot of Ford's app."
      wide
    >
      <div className={styles.app} role="img" aria-label={description}>
        <div className={`${styles.appWindow} ${styles.fleetWindow}`}>
          <div className={styles.appChrome}>
            <span className={styles.appDots}>
              <span />
              <span />
              <span />
            </span>
            <span className={styles.appUrl}>
              <LuLock aria-hidden="true" />
              Fleet service scheduling
            </span>
          </div>

          <div className={styles.appHeader}>
            <span className={styles.appBrand}>
              <span className={styles.appLogo} />
              Fleet services
            </span>
            <span className={styles.appNav}>
              <span>Vehicles</span>
              <span className={styles.appNavActive}>Service</span>
              <span>Reports</span>
            </span>
            <span className={styles.appAvatar}>FM</span>
          </div>

          <div className={styles.appBody}>
            <div className={styles.appHeading}>
              <span className={styles.appCrumbs}>
                Service / New appointment
              </span>
              <span className={styles.appTitle}>Schedule service</span>
            </div>
            <span className={styles.appSteps}>
              {steps.map((step, i) => (
                <React.Fragment key={step.label}>
                  {i > 0 && <span className={styles.appStepRule} />}
                  <span
                    className={
                      step.state === "active"
                        ? styles.appStepActive
                        : step.state === "done"
                          ? styles.appStepDone
                          : ""
                    }
                  >
                    <span className={styles.appStepNumber}>
                      {step.state === "done" ? <LuCheck /> : i + 1}
                    </span>
                    {step.label}
                  </span>
                </React.Fragment>
              ))}
            </span>

            <div className={styles.fleetGrid}>
              <div className={styles.fleetAside}>
                <div className={styles.appPanel}>
                  <span className={styles.fleetPanelHead}>
                    <span className={styles.appLabel}>Dealer</span>
                    <span className={styles.appLink}>Change</span>
                  </span>
                  <span className={styles.fleetDealer}>
                    <LuMapPin className={styles.fleetPin} />
                    <span className={styles.fleetDealerText}>
                      <span className={styles.fleetStrong}>
                        Riverside Motors
                      </span>
                      <span className={styles.appMuted}>
                        1200 Example Ave · 3.1 mi
                      </span>
                      <span className={styles.appMuted}>
                        Service bays open 7 am – 6 pm
                      </span>
                    </span>
                  </span>
                </div>

                <div className={styles.appPanel}>
                  <span className={styles.fleetPanelHead}>
                    <span className={styles.appLabel}>Vehicles</span>
                    <span className={styles.appMuted}>3 of 24 selected</span>
                  </span>
                  <span className={styles.fleetList}>
                    {fleet.map(vehicle => (
                      <span key={vehicle.unit} className={styles.fleetListRow}>
                        <span
                          className={`${styles.fleetCheck} ${vehicle.selected ? styles.fleetCheckOn : ""}`}
                        >
                          {vehicle.selected && <LuCheck />}
                        </span>
                        <span className={styles.fleetDealerText}>
                          <span className={styles.fleetStrong}>
                            {vehicle.unit}
                          </span>
                          <span className={styles.appMuted}>
                            {vehicle.model}
                          </span>
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              <div className={`${styles.appPanel} ${styles.fleetMain}`}>
                <span className={styles.fleetPanelHead}>
                  <span className={styles.appLabel}>
                    Services for each vehicle
                  </span>
                </span>
                {vehicles.map(vehicle => (
                  <span key={vehicle.unit} className={styles.fleetVehicle}>
                    <span className={styles.fleetVehicleHead}>
                      <span className={styles.fleetTruck}>
                        <LuTruck />
                      </span>
                      <span className={styles.fleetDealerText}>
                        <span className={styles.fleetStrong}>
                          {vehicle.unit}
                        </span>
                        <span className={styles.appMuted}>{vehicle.model}</span>
                      </span>
                      <span className={styles.fleetCount}>
                        {vehicle.selected.length}{" "}
                        {vehicle.selected.length === 1 ? "service" : "services"}
                      </span>
                    </span>
                    <span className={styles.fleetChips}>
                      {services.map(service => {
                        const on = vehicle.selected.includes(service)
                        return (
                          <span
                            key={service}
                            className={`${styles.fleetChip} ${on ? styles.fleetChipOn : ""}`}
                          >
                            {on ? <LuCheck /> : <LuPlus />}
                            {service}
                          </span>
                        )
                      })}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.appActions}>
              <span className={styles.fleetSummary}>
                {vehicles.length} vehicles · {serviceCount} services at
                Riverside Motors
              </span>
              <span className={styles.appButtonGhost}>Back</span>
              <span className={styles.appButton}>
                Choose a time
                <LuArrowRight aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
