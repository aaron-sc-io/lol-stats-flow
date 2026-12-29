import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import type { KillMapData } from "@/graph/resist-sweep"
import { KillMapChart } from "./KillMapChart"

const resists = [0, 200, 400]
const hps = [100, 200]
const data: KillMapData = {
  axis: "armor",
  resists,
  hps,
  cells: hps.flatMap((hp) =>
    resists.map((resist) => ({
      resist,
      hp,
      damageA: 1500,
      damageB: 1200,
      outcome: "neither" as const,
    })),
  ),
  bonusShare: 0,
  referenceName: "Tank",
  markers: [],
}

describe("KillMapChart cell layer", () => {
  it("lays cells out in grid units, so a resize only rescales the layer", () => {
    // Given a 3 × 2 kill map rendered at one height
    const { container, rerender } = render(
      <KillMapChart data={data} labelA="A" labelB="B" height={240} />,
    )
    const cell = container.querySelector('rect[data-resist="400"][data-hp="100"]')

    // Then the cell sits in unit grid coordinates (last column, bottom row)
    expect(cell?.getAttribute("x")).toBe("2")
    expect(cell?.getAttribute("y")).toBe("1")
    expect(cell?.closest("svg")?.getAttribute("viewBox")).toBe("0 0 3 2")

    // When the chart is resized
    rerender(<KillMapChart data={data} labelA="A" labelB="B" height={480} />)

    // Then the same cell element is reused, unchanged
    expect(container.querySelector('rect[data-resist="400"][data-hp="100"]')).toBe(cell)
    expect(cell?.getAttribute("y")).toBe("1")
  })
})
