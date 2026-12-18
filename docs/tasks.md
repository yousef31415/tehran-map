# Tasks

Status: approved.

Legend: `[ ]` not started, `[*]` completed.

Development order follows the dependencies listed for each task. Work on one task at a time. For each task, the tests are written and approved before implementation starts.

## Task 1: Project scaffold
- [*] Create `app/` with TypeScript, Vite, and Leaflet.
- [*] Add `index.html` with a full-page map container.
- Depends on: none.
- Acceptance: `npm run dev` starts, and a blank map centered on Tehran appears in the browser.

## Task 2: District data file
- [ ] Create `app/data/districts.geojson` with Tehran's 22 municipal districts.
- [ ] Each district has a name and a stored center point.
- Depends on: Task 1.
- Acceptance: the file contains exactly 22 polygons, each with a name and a center point, and the polygons cover Tehran's municipal area without gaps or overlaps.

## Task 3: Metro data file
- [ ] Create `app/data/metro.geojson` with Tehran Metro lines.
- [ ] Each line has a name and its geometry.
- Depends on: Task 1.
- Acceptance: the file contains all currently operating Tehran Metro lines, checked against the official metro map.

## Task 4: Geographic Data Provider
- [ ] Load `districts.geojson` and `metro.geojson`.
- [ ] Expose districts (name, polygon, center point) and metro lines (name, geometry).
- Depends on: Tasks 2 and 3.
- Acceptance: unit tests confirm the provider returns 22 districts and all metro lines, with names and geometries intact.

## Task 5: Weather Provider interface and Open-Meteo implementation
- [ ] Define the `WeatherProvider` interface, which returns temperature, air quality, precipitation, and snowfall for a point.
- [ ] Implement `OpenMeteoWeatherProvider` using Open-Meteo forecast and air-quality endpoints.
- [ ] Missing values are returned as "not available" and failed requests as "unavailable".
- Depends on: Task 1.
- Acceptance: unit tests with mocked HTTP responses cover a successful response, a response with missing values, and a failed request.

## Task 6: Base map rendering
- [ ] Draw district boundaries and metro lines on the Leaflet map.
- Depends on: Tasks 1, 4.
- Acceptance: the map shows the 22 district outlines and all metro lines with correct geometry.

## Task 7: Weather labels on districts
- [ ] Show a permanent label on each district with its temperature, air quality, and rain or snowfall.
- [ ] Show "unavailable" for failed district requests and "not available" for missing values.
- Depends on: Tasks 5, 6.
- Acceptance: every district shows a label. A failed request for one district does not affect the others.

## Task 8: Application bootstrap
- [ ] Create the concrete providers in one place and inject them into the map.
- [ ] Fetch weather once on page load.
- Depends on: Task 7.
- Acceptance: loading the page shows the full map with weather labels, and no weather request is made after load.

## Task 9: End-to-end verification
- [ ] Manually check the running application against `docs/requirements.md`.
- Depends on: Task 8.
- Acceptance: each requirement is satisfied and the checklist is recorded.

## Out of scope for now
- Hosting and deployment (planned later, per `docs/architecture.md`).
- Other public transportation systems (future requirement).
