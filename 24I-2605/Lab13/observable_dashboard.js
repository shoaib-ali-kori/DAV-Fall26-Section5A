// Paste each numbered block into its own Observable notebook cell.

// Cell 1 — Load the attached CSV
readings = FileAttachment("air_quality.csv").csv({typed: true})

// Cell 2 — Station dropdown
viewof station = Inputs.select(
  ["Industrial Zone", "City Center", "Green Park"],
  {label: "Station", value: "Industrial Zone"}
)

// Cell 3 — Alert-limit slider
viewof limit = Inputs.range([30, 150], {
  label: "PM2.5 alert limit",
  step: 1,
  value: 75
})

// Cell 4 — Readings from the selected station
stationRows = readings
  .filter(d => d.station === station)
  .map(d => ({...d, date: new Date(d.date).toISOString().slice(0, 10)}))
  .sort((a, b) => a.date.localeCompare(b.date))

// Cell 5 — Days above the limit
aboveLimit = stationRows.filter(d => Number.isFinite(d.pm25) && d.pm25 > limit)

// Cell 6 — Interactive chart
Plot.plot({
  title: `Daily PM2.5 at ${station}`,
  subtitle: `Dashed line = alert limit of ${limit}`,
  marginLeft: 55,
  x: {type: "utc", label: "Date"},
  y: {label: "PM2.5", grid: true, zero: true},
  marks: [
    Plot.ruleY([limit], {stroke: "#bc4331", strokeDasharray: "6,4"}),
    Plot.lineY(stationRows, {
      x: d => new Date(d.date),
      y: d => d.pm25 ?? NaN,
      stroke: "#236caa"
    }),
    Plot.dot(aboveLimit, {
      x: d => new Date(d.date),
      y: "pm25",
      fill: "#bc4331",
      r: 3,
      tip: true
    })
  ]
})

// Cell 7 — Number of days above the limit
md`**Days above ${limit}: ${aboveLimit.length}**`

// Cell 8 — Table of days above the limit
Inputs.table(aboveLimit, {
  columns: ["date", "pm25"],
  header: {date: "Date above the limit", pm25: "PM2.5"}
})

// Cell 9 — Table of missing readings
Inputs.table(stationRows.filter(d => !Number.isFinite(d.pm25)), {
  columns: ["date", "station", "pm25"],
  header: {date: "Date with missing PM2.5", station: "Station", pm25: "PM2.5"},
  format: {pm25: () => "Missing"}
})

// Cell 10 — Task 7 recommendation (Markdown)
md`- Prioritize the Industrial Zone and inspect nearby emission sources.
- It had the highest average PM2.5 (95.28) and exceeded 75 on 74 recorded days.
- Its monthly average rose from 78.18 in August to 112.86 in October.
- The data covers only three months, so it cannot show the full yearly pattern.`
