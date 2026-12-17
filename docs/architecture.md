# Architecture

Status: approved.

## Overview

The system is a static single-page web application. It runs entirely in the browser and has no backend. It shows a non-interactive map of Tehran with district boundaries, weather and air-quality values per district, and Tehran Metro lines.

Purpose and requirements: see `docs/requirements.md`.

## Technology

- Language: TypeScript
- Build tool: Vite
- Map library: Leaflet, with OpenStreetMap tiles
- Weather and air-quality data: Open-Meteo (no API key)
- Static data: GeoJSON files stored in the project

## Components

### 1. Map View
- Responsibility: draw the base map, district boundaries, metro lines, and per-district weather labels.
- Depends on: a `WeatherProvider` interface and the static geographic data. It does not depend on Open-Meteo directly.
- Boundary: rendering only. It does not fetch data or parse GeoJSON files.

### 2. Geographic Data Provider
- Responsibility: load and expose the district and metro GeoJSON data.
- Provides: district polygons with names, district center points, and metro line geometries with names.
- Source: files in `app/data/`, prepared once from OpenStreetMap and municipality data.

### 3. Weather Provider
- Responsibility: return current weather and air-quality values for a given location.
- Interface (owned by the application, not by Open-Meteo):
  - `getCurrentConditions(point) -> { temperatureC, airQuality, precipitation, snowfall }`
- Implementation: `OpenMeteoWeatherProvider`, which calls Open-Meteo's forecast and air-quality endpoints.
- Why an interface: the rest of the application depends on the contract, so the data source can be replaced later without changing the map code.

### 4. Application Bootstrap (composition root)
- Responsibility: create the concrete providers, inject them into the Map View, and start the application.
- This is the only place that knows about the concrete `OpenMeteoWeatherProvider`.

## Dependency Direction

```
Bootstrap ──creates──> OpenMeteoWeatherProvider (implements WeatherProvider)
    │
    └──injects──> Map View ──uses──> WeatherProvider (interface)
                      └──uses──> Geographic Data Provider
```

The Map View depends on abstractions only. Open-Meteo details stay in one class.

## Data Flow

1. On page load, the bootstrap loads the GeoJSON data and renders the base map, district boundaries, and metro lines.
2. For each district, the Map View asks the Weather Provider for conditions at the district's center point.
3. The Map View shows the returned values as labels on each district.
4. Weather is fetched once on load. The map does not refresh automatically.

## Error Handling

- If a weather request fails for a district, that district shows "unavailable" and the rest of the map still renders.
- Missing snowfall or air-quality values are shown as "not available", matching the requirement "where available".

## Decisions

1. **Weather display:** Each district shows its weather values as a permanent label on the map.
2. **Refresh:** Weather is fetched only on page load. No periodic refresh.
3. **District centers:** Center points are computed once and stored in the data files, since they do not change.
4. **Deployment:** Hosting is planned for later. It does not affect the current design.

## Project Layout (planned)

```
app/
  src/
    main.ts              (bootstrap)
    map/                 (Map View)
    data/                (Geographic Data Provider)
    weather/             (WeatherProvider interface and OpenMeteoWeatherProvider)
  data/                  (districts.geojson, metro.geojson)
  index.html
  package.json
  vite.config.ts
```
