// Builds ILLUSTRATIVE data for the GitHub-style grid.
// This is NOT real GitHub activity. A fixed "seed" makes the pattern look the same
// on every visit instead of changing randomly each time.

// Small seeded random-number generator (mulberry32)
function seededRandom(seed) {
  return function next() {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// Returns { weeks, monthLabels }
//   weeks: 53 columns, each with 7 days (Sun → Sat): { date, level 0–4 } or null for future days
//   monthLabels: [{ week, label }] – which column each month name sits above
export function buildDemoHeatmap({ totalWeeks = 53, seed = 2025, today = new Date() } = {}) {
  const random = seededRandom(seed)
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate())

  // Start on a Sunday so every column is one full week
  const start = new Date(end)
  start.setDate(end.getDate() - end.getDay() - (totalWeeks - 1) * 7)

  const weeks = []
  for (let w = 0; w < totalWeeks; w++) {
    const days = []
    for (let d = 0; d < 7; d++) {
      const date = new Date(start)
      date.setDate(start.getDate() + w * 7 + d)
      if (date > end) {
        days.push(null)
        continue
      }
      // Busier on weekdays, with slow "waves" across the year so it looks natural
      const wave = (Math.sin(w / 4) + 1) / 2
      const weekend = d === 0 || d === 6 ? 0.55 : 1
      const value = random() * weekend * (0.55 + wave * 0.6)
      const level = value < 0.22 ? 0 : value < 0.42 ? 1 : value < 0.6 ? 2 : value < 0.75 ? 3 : 4
      days.push({ date, level })
    }
    weeks.push(days)
  }

  // A month name goes above the first column where that month begins
  const monthLabels = []
  weeks.forEach((days, w) => {
    const month = days[0].date.getMonth()
    const previous = w > 0 ? weeks[w - 1][0].date.getMonth() : null
    if (month !== previous) monthLabels.push({ week: w, label: MONTHS[month] })
  })
  // Drop the first label if the next one is too close (partial first month)
  if (monthLabels.length > 1 && monthLabels[1].week - monthLabels[0].week < 3) monthLabels.shift()

  return { weeks, monthLabels }
}
