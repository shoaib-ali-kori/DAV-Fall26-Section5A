# Lab 13 · City Air Quality Monitoring

## Part A · Vega-Lite

In the [Vega Editor](https://vega.github.io/editor/), select **Vega-Lite**. Open or paste each `.vl.json` file in order. Each file includes the supplied data, so the chart runs immediately. If you are using a hosted CSV, replace the **top-level** `data` object with `{"url":"YOUR_RAW_CSV_URL","format":{"type":"csv","parse":{"pm25":"number","wind_speed_kmh":"number","temperature_c":"number"}}}`.

| Task | Answer |
| --- | --- |
| 1. Check the data | 276 rows, 12 missing PM2.5 readings, 264 usable readings. Open Data Viewer and inspect the source data. The summary also gives both counts. |
| 2. Compare areas | Industrial Zone is worst (95.28), followed by City Center (76.67) and Green Park (48.95). |
| 3. Study the trend | At the lab limit of 75, Industrial Zone exceeded the limit on 74 days, City Center on 51 and Green Park on 8. |
| 4. Compare months | PM2.5 increased each month at all three stations. See the averages below. |
| 5. Wind and PM2.5 | Higher wind speeds generally go with lower PM2.5 at each station. The scatter plot shows an association. Other factors, such as emissions or weather, could also affect PM2.5. |

| Station | August | September | October |
| --- | ---: | ---: | ---: |
| Industrial Zone | 78.18 | 96.03 | 112.86 |
| City Center | 57.80 | 77.46 | 94.75 |
| Green Park | 30.38 | 48.98 | 67.50 |

## Part B · Observable

1. Create a notebook on [Observable](https://observablehq.com/). Attach `air_quality.csv` from this ZIP.
2. Paste each numbered block from `observable_dashboard.js` into a separate JavaScript cell and run it with **Shift + Enter**. For Task 7, use a Markdown cell and paste the four bullet lines inside the final backticks.
3. At the default station and limit, the dashboard should show **74 days above 75** and **6 missing readings**. Copy the notebook link for your GCR submission comment.

## Submission

- **GCR** — Upload one ZIP named `RollNumber_Section_Lab12.zip` and add the Observable notebook link in the submission comment.
- **GitHub** — Push the extracted files to the section repo under `Week_12/RollNumber_Section`.
