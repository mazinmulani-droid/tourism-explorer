/**
 * Turns "Museums in Jaipur" into the searchData that hyperDart would send.
 * Only the public demo needs this; on hyperDart the platform does it.
 */
export function cityFromQuery(query) {
  return query.replace(/^.*\b(in|near|around)\s+/i, "").replace(/[?.!]+$/, "").trim();
}

export async function searchCity(query) {
  const params = new URLSearchParams({ name: cityFromQuery(query), count: 1 });
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`City search failed: ${res.status}`);
  const place = (await res.json()).results?.[0];
  if (!place) return null;
  const geo = { city: place.name, state: place.admin1, country: place.country, lat: place.latitude, long: place.longitude };
  return { query, entities: [{ word: place.name, entityInfo: { geo } }] };
}
