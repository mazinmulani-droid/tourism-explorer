/**
 * Real places for any city from Wikipedia (free, no key).
 * Used when the city is not in our own list.
 */
import { CATEGORIES, detectCategoryFromQuery } from "../utils/queryParser.js";

const SEARCH_WORDS = {
  all: "tourist attraction OR museum OR palace OR monument",
  museums: "museum",
  historic: "monument OR fort OR palace OR castle",
  temples: "temple OR church OR mosque OR cathedral",
  nature: "park OR garden OR lake",
  viewpoints: "viewpoint OR observation OR tower"
};

const NOT_A_SIGHT = /\b(former|proposed|defunct|school|college|university|station|terminus|hotel|hospital|constituency|village|town|city|district|borough|suburb|area|street|road|firm|company|attack|fire|battle)\b/i;

/** Turn Wikipedia pages into the same shape as our own places. Exported for tests. */
export function pagesToPlaces(pages, category = "all") {
  return Object.values(pages)
    .sort((a, b) => a.index - b.index) // best match first
    .map((page) => {
      const kind = page.description || "";
      const type = kind.split(/ in | of |,/)[0]; // "Museum in London, England" -> "Museum"
      const byType = detectCategoryFromQuery(type); // the type is safer: "Temple Bar" is not a temple
      return {
        id: `wiki-${page.pageid}`,
        name: page.title,
        category: byType !== "all" ? byType : detectCategoryFromQuery(page.title),
        type,
        lat: page.coordinates?.[0]?.lat,
        lon: page.coordinates?.[0]?.lon,
        address: "",
        description: page.extract || kind,
        image: page.thumbnail?.source || null,
        recommendedDuration: null
      };
    })
    .filter((p) => p.lat != null && p.image && !NOT_A_SIGHT.test(p.type))
    .filter((p) => (category === "all" ? p.category !== "all" : p.category === category))
    .slice(0, 9)
    .map(({ type, ...place }, i) => ({
      ...place,
      categoryLabel: CATEGORIES.find((c) => c.id === place.category).label,
      timeOfDay: ["morning", "afternoon", "evening"][i % 3]
    }));
}

export async function fetchWikipediaPlaces(lat, lon, category = "all") {
  if (lat == null || lon == null) return [];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    generator: "search",
    gsrsearch: `nearcoord:15km,${lat},${lon} ${SEARCH_WORDS[category] || SEARCH_WORDS.all}`,
    gsrlimit: 20,
    prop: "coordinates|pageimages|description|extracts",
    colimit: 50,
    pilimit: 50,
    piprop: "thumbnail",
    pithumbsize: 600,
    exintro: 1,
    explaintext: 1,
    exsentences: 2,
    exlimit: 20
  });
  try {
    const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return [];
    const data = await res.json();
    return pagesToPlaces(data.query?.pages || {}, category);
  } catch (err) {
    console.warn("Wikipedia fetch failed:", err);
    return [];
  }
}
