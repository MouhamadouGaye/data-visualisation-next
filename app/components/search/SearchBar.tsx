// "use client";

// import React, { useEffect, useState } from "react";

// // Interface for country data
// interface Country {
//   name: {
//     common: string;
//   };
//   flags: {
//     png: string;
//   };
// }

// const SearchBar = () => {
//   const [countries, setCountries] = useState<Country[]>([]);
//   const [searchTerm, setSearchTerm] = useState<string>("");

//   // Fetching countries from the public API
//   useEffect(() => {
//     const fetchCountries = async () => {
//       try {
//         const response = await fetch("https://restcountries.com/v3.1/all");
//         const data = await response.json();
//         setCountries(data);
//       } catch (error) {
//         console.error("Error fetching countries:", error);
//       }
//     };

//     fetchCountries();
//   }, []);

//   // Filter countries based on search term
//   const filteredCountries = countries.filter((country) =>
//     country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="container mx-auto p-4">
//       <input
//         type="text"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         placeholder="Search for a country..."
//         className="w-full p-2 border border-gray-300 rounded-md"
//       />

//       <div className="mt-4">
//         {filteredCountries.length > 0 ? (
//           <ul>
//             {filteredCountries.map((country, index) => (
//               <li key={index} className="flex items-center mb-4">
//                 <img
//                   src={country.flags.png}
//                   alt={`${country.name.common} flag`}
//                   className="w-8 h-8 mr-2"
//                 />
//                 <span>{country.name.common}</span>
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p>No countries found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SearchBar;

// "use client";

// import React, { useEffect, useState } from "react";
// import "./SearchBar.css"; // Importing the CSS file

// // Interface for country data
// interface Country {
//   name: {
//     common: string;
//   };
//   flags: {
//     png: string;
//   };
// }

// const SearchBar = () => {
//   const [countries, setCountries] = useState<Country[]>([]);
//   const [searchTerm, setSearchTerm] = useState<string>("");

//   // Fetching countries from the public API
//   useEffect(() => {
//     const fetchCountries = async () => {
//       try {
//         const response = await fetch("https://restcountries.com/v3.1/all");
//         const data = await response.json();
//         setCountries(data);
//       } catch (error) {
//         console.error("Error fetching countries:", error);
//       }
//     };

//     fetchCountries();
//   }, []);

//   // Filter countries based on search term
//   const filteredCountries = countries.filter((country) =>
//     country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="search-container">
//       <input
//         type="text"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         placeholder="Search for a country..."
//         className="search-input"
//       />

//       <div className="results">
//         {filteredCountries.length > 0 ? (
//           <ul className="country-list">
//             {filteredCountries.map((country, index) => (
//               <li key={index} className="country-item">
//                 <img
//                   src={country.flags.png}
//                   alt={`${country.name.common} flag`}
//                   className="country-flag"
//                 />
//                 <span className="country-name">{country.name.common}</span>
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p className="no-results">No countries found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SearchBar;

// "use client";

// import React, { useEffect, useState } from "react";
// import "./SearchBar.css"; // Importing the CSS file

// // Interface for country data
// interface Country {
//   name: {
//     common: string;
//   };
//   flags: {
//     png: string;
//   };
// }

// const SearchBar = () => {
//   const [countries, setCountries] = useState<Country[]>([]);
//   const [searchTerm, setSearchTerm] = useState<string>("");

//   // Fetching countries from the public API
//   useEffect(() => {
//     const fetchCountries = async () => {
//       try {
//         const response = await fetch("https://restcountries.com/v3.1/all");
//         const data = await response.json();
//         setCountries(data);
//       } catch (error) {
//         console.error("Error fetching countries:", error);
//       }
//     };

//     fetchCountries();
//   }, []);

//   // Filter countries based on search term
//   const filteredCountries = countries.filter((country) =>
//     country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="search-container">
//       <input
//         type="text"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         placeholder="Search for a country..."
//         className="search-input"
//       />

//       <div className="results">
//         {searchTerm.length > 0 ? ( // Only display results if search term is not empty
//           filteredCountries.length > 0 ? (
//             <ul className="country-list">
//               {filteredCountries.map((country, index) => (
//                 <li key={index} className="country-item">
//                   <img
//                     src={country.flags.png}
//                     alt={`${country.name.common} flag`}
//                     className="country-flag"
//                   />
//                   <span className="country-name">{country.name.common}</span>
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <p className="no-results">No countries found.</p>
//           )
//         ) : (
//           <p className="no-results">Please enter a search term.</p> // Message when search is empty
//         )}
//       </div>
//     </div>
//   );
// };

// export default SearchBar;

// "use client";

// import React, { useEffect, useState } from "react";
// import "./SearchBar.css"; // Importing the CSS file
// import Link from "next/link";

// interface Country {
//   name: {
//     common: string;
//   };
//   flags: {
//     png: string;
//   };
// }

// const SearchBar = () => {
//   const [countries, setCountries] = useState<Country[]>([]);
//   const [searchTerm, setSearchTerm] = useState<string>("");

//   useEffect(() => {
//     const fetchCountries = async () => {
//       try {
//         const response = await fetch("https://restcountries.com/v3.1/all");
//         const data = await response.json();
//         setCountries(data);
//       } catch (error) {
//         console.error("Error fetching countries:", error);
//       }
//     };

//     fetchCountries();
//   }, []);

//   const filteredCountries = countries.filter((country) =>
//     country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="search-container">
//       <input
//         type="text"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         placeholder="Search for a country..."
//         className="search-input"
//       />

//       {searchTerm.length > 0 && (
//         <div className="results">
//           {filteredCountries.length > 0 ? (
//             <ul className="country-list">
//               {filteredCountries.map((country, index) => (
//                 <li key={index} className="country-item">
//                   <Link
//                     href={`/country/${encodeURIComponent(
//                       country.name.common.toLowerCase()
//                     )}`}
//                   >
//                     <img
//                       src={country.flags.png}
//                       alt={`${country.name.common} flag`}
//                       className="country-flag"
//                     />
//                     <span className="country-name">{country.name.common}</span>
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <p className="no-results">No countries found.</p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SearchBar;

"use client";

import React, { useEffect, useState } from "react";
import "./SearchBar.css"; // Importing the CSS file
import Link from "next/link";

interface Country {
  name: {
    common: string;
  };
  flags: {
    png: string;
  };
}

const SearchBar = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all");
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) => {
    country.name.common.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="search-container">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search for a country..."
        className="search-input"
      />

      {searchTerm.length > 0 && (
        <div className="results">
          {filteredCountries.length > 0 ? (
            <ul className="country-list">
              {filteredCountries.map((country, index) => (
                <Link
                  href={`/pages/country/${encodeURIComponent(
                    country.name.common.toLowerCase()
                  )}`}
                >
                  {" "}
                  <li key={index} className="country-item">
                    <span className="country-name">{country.name.common}</span>

                    <img
                      src={country.flags.png}
                      alt={`${country.name.common} flag`}
                      className="country-flag"
                    />
                  </li>
                </Link>
              ))}
            </ul>
          ) : (
            <p className="no-results">No countries found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
