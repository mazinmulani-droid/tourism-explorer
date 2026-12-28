# Tourism Explorer: interview guide

## In 30 seconds
Type something like "forts in Jaipur". The app works out the city and the type of place, then shows sights with photos, today's weather, a map and a one-day plan. It is a component for the hyperDart search platform (hyperSprint 2026), with a small page so anyone can try it.

## How one search works
1. `src/utils/queryParser.js` finds the city and category in the text.
2. If the city is one of six built-in cities, places come from `src/backend/curatedPlaces.js`.
3. For any other city, `src/services/citySearch.js` gets its position from Open-Meteo.
4. `src/services/wikipediaPlaces.js` asks Wikipedia for places within 15 km, removes things that are not sights, and picks a category.
5. `src/frontend/TourismExplorer.jsx` shows cards, the day plan and the map.

## Decisions to explain
- **Why Wikipedia?** It needs no key, has photos, and covers most cities. Its weakness: no opening hours, and small towns have few articles.
- **Where is the Geoapify key?** Only in the optional backend. Anything sent to the browser can be read by users, so a key must stay on a server.
- **Why no star ratings?** The first version had ratings that did not come from a real source. They were removed, because made-up data misleads people.

## A bug worth telling
Unknown cities silently showed New York. The matching code treated an empty city name as a match for the first city in the list. The fix: correct the match, add tests, and use Wikipedia for cities outside the list.

## Questions to expect
- **What if Wikipedia is down?** The six built-in cities still work; other cities show no places.
- **What would you add next?** Saving search results for a day, so repeat searches are faster and Wikipedia gets fewer requests.
- **Did you use AI?** Yes, and the README says so. Be ready to explain any file.

## Try it before the interview
Search "Things to do in Paris", "Forts in Jaipur" and your own city. Run the tests with `npm test`.
