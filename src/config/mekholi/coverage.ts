/**
 * Code points the Mekholi font maps directly (cmap), from the project's
 * coverage.json (210 code points, 586 glyphs per style). Stored as inclusive
 * ranges so the list stays readable. Direct-cmap coverage only: it does not
 * imply shaping or language completeness.
 */
export const COVERED_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x0020, 0x007e],
  [0x00a2, 0x00a2],
  [0x00a8, 0x00a8],
  [0x00b4, 0x00b4],
  [0x00b7, 0x00b8],
  [0x00bf, 0x00bf],
  [0x00d7, 0x00d7],
  [0x00f7, 0x00f7],
  [0x02c6, 0x02c7],
  [0x02da, 0x02da],
  [0x0964, 0x0965],
  [0x0981, 0x0983],
  [0x0985, 0x098c],
  [0x098f, 0x0990],
  [0x0993, 0x09a8],
  [0x09aa, 0x09b0],
  [0x09b2, 0x09b2],
  [0x09b6, 0x09b9],
  [0x09bc, 0x09c4],
  [0x09c7, 0x09c8],
  [0x09cb, 0x09ce],
  [0x09d7, 0x09d7],
  [0x09dc, 0x09dd],
  [0x09df, 0x09e3],
  [0x09e6, 0x09fa],
  [0x200c, 0x200d],
  [0x2013, 0x2014],
  [0x2018, 0x2019],
  [0x201c, 0x201d],
  [0x2026, 0x2026],
  [0x2212, 0x2212],
  [0x25cc, 0x25cc],
]

const covered = new Set<number>()
for (const [from, to] of COVERED_RANGES) {
  for (let cp = from; cp <= to; cp++) covered.add(cp)
}

/** True when the font has a direct mapping for the code point. */
export function isCovered(cp: number): boolean {
  return covered.has(cp)
}

export const COVERED_COUNT = covered.size
