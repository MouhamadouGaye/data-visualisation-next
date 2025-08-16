// // components/SearchBar.tsx
"use client";
import { useState, ChangeEvent } from "react";
import { searchCountry, fetchIndicatorData } from "../../utils/api";
import styles from "./Search.module.css";

// Define interfaces for props and state types
interface Country {
  id: string;
  name: string;
}

interface IndicatorData {
  indicator: { value: string };
  country: { id: string; value: string };
  date: string;
  value: number | null;
}

interface SearchBarProps {
  onSearch: (result: {
    country: Country;
    indicatorData: IndicatorData | null;
  }) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState<string>("");
  const [suggestions, setSuggestions] = useState<Country[]>([]);
  const [selectedIndicator, setSelectedIndicator] = useState<string>("GDP");

  const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length > 2) {
      const results = await searchCountry(value);
      setSuggestions(results);
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = async (country: Country) => {
    const indicatorCodes: Record<string, string> = {
      GDP: "NY.GDP.MKTP.CD",
      Exports: "NE.EXP.GNFS.CD",
      Imports: "NE.IMP.GNFS.CD",
      GDP_per_capita: "NY.GDP.PCAP.CD",
    };

    const indicatorData = await fetchIndicatorData(
      country.id,
      indicatorCodes[selectedIndicator]
    );
    onSearch({ country, indicatorData });
    setQuery("");
    setSuggestions([]);
  };

  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Search for a country..."
        className={styles.searchInput}
      />
      <select
        value={selectedIndicator}
        onChange={(e) => setSelectedIndicator(e.target.value)}
        className={styles.indicatorSelect}
      >
        <option value="GDP">GDP</option>
        <option value="Exports">Exports</option>
        <option value="Imports">Imports</option>
        <option value="GDP_per_capita">GDP per capita</option>
      </select>
      {suggestions.length > 0 && (
        <ul className={styles.suggestionList}>
          {suggestions.map((country) => (
            <li
              key={country.id}
              onClick={() => handleSuggestionClick(country)}
              className={styles.suggestionItem}
            >
              {country.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;

// components/SearchBar.tsx

// import { useState, ChangeEvent, useEffect, useMemo } from "react";
// import { searchCountry, IndicatorData } from "../../utils/api";
// import styles from "./Search.module.css";
// import debounce from "lodash.debounce";

// interface Country {
//   id: string;
//   name: string;
// }

// interface IndicatorData {
//   indicator: { value: string };
//   country: { id: string; value: string };
//   date: string;
//   value: number | null;
// }

// interface SearchBarProps {
//   onSearch: (result: {
//     country: Country;
//     indicatorData: IndicatorData | null;
//   }) => void;
// }
// type Suggestion = {
//   name: string;
//   gdp?: number;
//   population?: number;
//   export?: number;
//   import?: number;
// };
// type SearchCountryFunction = (query: string) => Promise<Suggestion[]>;

// const cache = new Map<string, Suggestion[]>();

// const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
//   const [query, setQuery] = useState<string>("");
//   const [suggestions, setSuggestions] = useState<Country[]>([]);
//   const [selectedIndicator, setSelectedIndicator] = useState<string>("GDP");
//   const [noResults, setNoResults] = useState<boolean>(false);

//   //   const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
//   //     const value = e.target.value;
//   //     setQuery(value);
//   //     if (value.length > 2) {
//   //       const results = await searchCountry(value);
//   //       setSuggestions(results);
//   //       setNoResults(results.length === 0);
//   //     } else {
//   //       setSuggestions([]);
//   //       setNoResults(false);
//   //     }
//   //   };

//   // OPTIMISED SEARCH BAR
//   const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.trim();
//     setQuery(value);

//     // Early return if input is too short
//     if (value.length <= 2) {
//       setSuggestions([]);
//       setNoResults(false);
//       return;
//     }

//     // Check cache first
//     if (cache.has(value)) {
//       setSuggestions(cache.get(value));
//       setNoResults(cache.get(value).length === 0);
//       return;
//     }

//     try {
//       const results = await searchCountry(value); // Search function should cover all data types
//       cache.set(value, results); // Store results in cache
//       setSuggestions(results);
//       setNoResults(results.length === 0);
//     } catch (error) {
//       console.error("Error fetching data:", error);
//       setSuggestions([]);
//       setNoResults(true);
//     }
//   };

//   // Use a debounced version of the function to limit API calls
//   const debouncedHandleInputChange = useMemo(
//     () => debounce(handleInputChange, 300),
//     [handleInputChange]
//   );

//   // Cleanup debounce on unmount
//   useEffect(() => {
//     return () => debouncedHandleInputChange.cancel();
//   }, [debouncedHandleInputChange]);

//   const handleSuggestionClick = async (country: Country) => {
//     const indicatorCodes: Record<string, string> = {
//       GDP: "NY.GDP.MKTP.CD",
//       Exports: "NE.EXP.GNFS.CD",
//       Imports: "NE.IMP.GNFS.CD",
//       GDP_per_capita: "NY.GDP.PCAP.CD",
//     };

//     const indicatorData = await fetchIndicatorData(
//       country.id,
//       indicatorCodes[selectedIndicator]
//     );
//     onSearch({ country, indicatorData });
//     setQuery("");
//     setSuggestions([]);
//   };

//   return (
//     <div className={styles.searchContainer}>
//       <input
//         type="text"
//         value={query}
//         onChange={handleInputChange}
//         placeholder="Search for a country..."
//         className={styles.searchInput}
//       />
//       <select
//         value={selectedIndicator}
//         onChange={(e) => setSelectedIndicator(e.target.value)}
//         className={styles.indicatorSelect}
//       >
//         <option value="GDP">GDP</option>
//         <option value="Exports">Exports</option>
//         <option value="Imports">Imports</option>
//         <option value="GDP_per_capita">GDP per capita</option>
//       </select>
//       {suggestions.length > 0 ? (
//         <ul className={styles.suggestionList}>
//           {suggestions.map((country) => (
//             <li
//               key={country.id}
//               onClick={() => handleSuggestionClick(country)}
//               className={styles.suggestionItem}
//             >
//               {country.name}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         noResults && <div className={styles.noResults}>No results found</div>
//       )}
//     </div>
//   );
// };

// export default SearchBar;
