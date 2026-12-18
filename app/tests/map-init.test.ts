// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import L from "leaflet";
import { createMap } from "../src/map/createMap";

describe("map initialization", () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it("creates a Leaflet map inside the given container", () => {
    const map = createMap(container);

    expect(map).toBeInstanceOf(L.Map);
    expect(container.classList.contains("leaflet-container")).toBe(true);
  });

  it("centers the map on Tehran at zoom level 11", () => {
    const map = createMap(container);

    expect(map.getCenter().lat).toBeCloseTo(35.6892, 4);
    expect(map.getCenter().lng).toBeCloseTo(51.389, 4);
    expect(map.getZoom()).toBe(11);
  });

  it("adds an OpenStreetMap tile layer", () => {
    const map = createMap(container);

    const tileLayers: L.TileLayer[] = [];
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) tileLayers.push(layer);
    });

    expect(tileLayers).toHaveLength(1);
    expect(tileLayers[0].options.attribution).toContain("OpenStreetMap");
  });
});
