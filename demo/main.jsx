import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import TourismExplorer from "../src/frontend/TourismExplorer";
import { searchCity } from "../src/services/citySearch";

const EXAMPLES = ["Things to do in Paris", "Museums in Delhi", "Forts in Jaipur", "Sights in Kolhapur", "Parks in London"];

function Demo() {
  const [text, setText] = useState(EXAMPLES[0]);
  const [query, setQuery] = useState(EXAMPLES[0]);
  const [searchData, setSearchData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true; // ignore an old answer if the user searches again
    searchCity(query)
      .then((data) => {
        if (!current) return;
        if (data) setSearchData(data);
        setError(data ? "" : "City not found. Try “Museums in Delhi”.");
      })
      .catch(() => current && setError("City search is not answering. Try again in a moment."));
    return () => {
      current = false;
    };
  }, [query]);

  return (
    <main>
      <header>
        <h1>Tourism Explorer</h1>
        <p>Search a city to see its sights, today’s weather, a map and a one-day plan.</p>
      </header>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(text.trim());
        }}
      >
        <input aria-label="City or question" value={text} onChange={(e) => setText(e.target.value)} required />
        <button>Search</button>
      </form>
      <div className="examples">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            onClick={() => {
              setText(example);
              setQuery(example);
            }}
          >
            {example}
          </button>
        ))}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {searchData && <TourismExplorer key={searchData.query} searchData={searchData} format="mainline" />}
      <footer>
        Places: our own list for six cities, <a href="https://en.wikipedia.org">Wikipedia</a> (CC BY-SA) for the rest.
        Weather and city search: <a href="https://open-meteo.com">Open-Meteo</a>. Map: OpenStreetMap.
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<Demo />);
