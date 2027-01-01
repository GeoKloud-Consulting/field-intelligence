# GeoKloud Field Intelligence

Open dist/index.html directly in a modern browser. No build, accounts or network access required. Run node test.cjs for smoke tests.

The dashboard starts with 340 synthetic household surveys. Click an area to see its submissions, a bar to inspect a date or Quality review to investigate individual flags. CSV export includes coordinates. Print uses the visible view, including only the current table page. Imported data is forgotten on reload.

## CSV contract
Import up to 5 MB and 5,000 rows. Use the sample CSV under Import CSV. Rename custom KoboToolbox or SurveyCTO headers as needed. Supply id, date (YYYY-MM-DD), area, person, lat, lon and minutes. Duration and durationseconds columns are interpreted as seconds. Use decimal WGS84 coordinates. Local imports use a snapshot. Extra columns are discarded.

Flags cover missing fields, duplicate IDs, reused coordinate pairs rounded to five decimal places, missing or invalid coordinates, zero pairs and short durations. These are prompts for human review. GPS coverage is the proportion with usable coordinate pairs. Area markers use the average coordinates of mapped records. Outside the Nigeria extent, points appear on a coordinate grid. The daily comparison uses the last seven dates present in the filtered data and a fixed target.

Boundaries derived from Natural Earth first-order administrative units (1:10m, public domain), simplified for orientation. Coast background is illustrative. Do not use for boundary decisions.

## Live connections
Serve dist over HTTPS or localhost. Connect data source reads an anonymous public Google Sheet, a direct CSV URL, JSON or a public KoboToolbox v2 submission feed. SurveyCTO and Forms can use a sanitised reporting sheet. Use synthetic or de-identified data only. Never put access keys in URLs or publish raw household responses. Requests go directly from the browser to the chosen provider. Providers must permit browser reads via CORS. No proxy or storage is involved.

Map seven fields, check duration units and use ISO dates. A JSON response can be an array or have results, submissions or data. A next URL must stay on the same origin and path. Up to 20 pages, 5 MB and 5,000 records per snapshot. Missing declared records, network errors and changed headings leave the previous dashboard visible. A successful read cannot guarantee upstream freshness. Refresh runs every 30, 60 or 300 seconds while visible, or manually. Disconnect returns to demo mode. Reloading clears connections. Hosted sample reads a fixed CSV for verification.
