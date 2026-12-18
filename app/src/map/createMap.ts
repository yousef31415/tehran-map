import L from "leaflet";

const TEHRAN_CENTER: L.LatLngExpression = [35.6892, 51.389];
const INITIAL_ZOOM = 11;

export function createMap(container: HTMLElement): L.Map {
  const map = L.map(container).setView(TEHRAN_CENTER, INITIAL_ZOOM);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  return map;
}
