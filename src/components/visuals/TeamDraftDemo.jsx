"use client"
import React, { useId, useState } from "react"
import { LuShuffle } from "react-icons/lu"
import Figure from "./Figure"
import styles from "./visuals.module.css"

// A simplified draft with made-up players, inspired by the Team Balancer
// (TEAMS-01). Players are grouped by gender and sorted by rating plus a
// small random factor. Each round, every team takes one player, and the
// team with the lowest total so far picks first. The real app uses its
// own modified serpentine draft, six skill ratings, and live RSVPs.
export const demoPlayers = [
  { name: "Maya", group: "W", rating: 8 },
  { name: "Priya", group: "W", rating: 7 },
  { name: "Grace", group: "W", rating: 6 },
  { name: "Lena", group: "W", rating: 6 },
  { name: "Rosa", group: "W", rating: 5 },
  { name: "Ana", group: "W", rating: 4 },
  { name: "Theo", group: "M", rating: 9 },
  { name: "Omar", group: "M", rating: 8 },
  { name: "Ben", group: "M", rating: 8 },
  { name: "Kai", group: "M", rating: 7 },
  { name: "Luis", group: "M", rating: 6 },
  { name: "Sam", group: "M", rating: 6 },
  { name: "Jon", group: "M", rating: 5 },
  { name: "Eli", group: "M", rating: 5 },
  { name: "Raj", group: "M", rating: 4 },
  { name: "Tom", group: "M", rating: 4 },
]

export const TEAM_OPTIONS = [2, 3, 4]

const total = team => team.reduce((sum, player) => sum + player.rating, 0)

// `jitter` returns the random nudge for each player; the default of 0
// keeps the first render the same on the server and in the browser.
export function draftTeams(players, teamCount, jitter = () => 0) {
  const byRating = group =>
    players
      .filter(player => player.group === group)
      .map(player => ({ ...player, sortKey: player.rating + jitter() }))
      .sort((a, b) => b.sortKey - a.sortKey)

  const order = [...byRating("W"), ...byRating("M")]
  const teams = Array.from({ length: teamCount }, () => [])

  for (let i = 0; i < order.length; i += teamCount) {
    const weakestFirst = teams
      .map((team, index) => index)
      .sort((a, b) => total(teams[a]) - total(teams[b]) || a - b)
    order
      .slice(i, i + teamCount)
      .forEach((player, pick) => teams[weakestFirst[pick]].push(player))
  }

  return teams
}

export default function TeamDraftDemo() {
  const [teamCount, setTeamCount] = useState(2)
  const [teams, setTeams] = useState(() => draftTeams(demoPlayers, 2))
  const [announcement, setAnnouncement] = useState("")
  const labelId = useId()

  const redraft = count => {
    const next = draftTeams(demoPlayers, count, () => Math.random() * 1.5)
    setTeams(next)
    setAnnouncement(
      `Drafted ${count} teams. Totals: ${next.map(total).join(", ")}.`,
    )
  }

  const chooseCount = count => {
    setTeamCount(count)
    redraft(count)
  }

  return (
    <Figure
      title="Try a simplified version of the draft"
      caption="Made-up players with one rating each. In this demo, the team with the lowest total picks first each round. The real app uses its own modified serpentine draft, six skill ratings, live RSVPs, and drag-and-drop editing."
      wide
    >
      <div className={styles.demo}>
        <div className={styles.demoControls}>
          <span id={labelId} className={styles.demoLabel}>
            Teams
          </span>
          <div
            className={styles.segmented}
            role="group"
            aria-labelledby={labelId}
          >
            {TEAM_OPTIONS.map(count => (
              <button
                key={count}
                type="button"
                className={styles.segment}
                aria-pressed={teamCount === count}
                onClick={() => chooseCount(count)}
              >
                {count}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.redraft}
            onClick={() => redraft(teamCount)}
          >
            <LuShuffle aria-hidden="true" />
            Redraft
          </button>
        </div>

        <ul className={styles.teams} role="list">
          {teams.map((team, i) => {
            const women = team.filter(p => p.group === "W").length
            return (
              <li key={i} className={styles.team}>
                <h3 className={styles.teamTitle}>
                  Team {i + 1}
                  <span className={styles.teamTotal}>
                    {total(team)}
                    <span className="sr-only"> rating points</span>
                  </span>
                </h3>
                <p className={styles.teamMix}>
                  {women} women · {team.length - women} men
                </p>
                <ul className={styles.players} role="list">
                  {team.map(player => (
                    <li key={player.name} className={styles.player}>
                      <span>{player.name}</span>
                      <span className={styles.playerRating}>
                        {player.rating}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
        <p className="sr-only" role="status">
          {announcement}
        </p>
      </div>
    </Figure>
  )
}
