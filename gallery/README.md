# Demo Gallery

This folder contains a static sample gallery that applies every DESIGN.md style in [../design-md/](../design-md/) to the same synthetic business content.

## What is included

- `index.html` - static gallery page
- `styles.css` - shared gallery styling
- `app.js` - preview renderer for dashboards, widgets, reports, and newsletters
- `gallery-data.js` - generated bundle with normalized theme metadata and shared synthetic content

## Shared synthetic content

The gallery uses one reusable analytics scenario so style differences stay easy to compare:

- KPI widgets
- time-series line chart
- segment bar chart
- region donut chart
- compact report table
- report findings copy
- newsletter subject, preheader, insights, and CTA

## Regenerate theme data

Run the generator from the repository root:

`C:/ProgramData/miniforge3/envs/pystream/python.exe tools/generate_gallery_data.py`

That script reads every file in `design-md/*/DESIGN.md` and rebuilds `gallery-data.js`.

## Preview locally

From the repository root, serve the workspace and open [index.html](index.html):

`C:/ProgramData/miniforge3/envs/pystream/python.exe -m http.server 8765`

Then open `http://127.0.0.1:8765/gallery/`.
