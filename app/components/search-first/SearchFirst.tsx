// // components/SearchBar.tsx
// import { useState, ChangeEvent } from "react";
// import Link from "next/link";
// import { keywords, Keyword } from "../../data";

// export default function SearchBar() {
//   const [searchTerm, setSearchTerm] = useState<string>(""); // State to hold search term

//   // Function to handle input change
//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
//     setSearchTerm(e.target.value);
//   };

//   // Filter keywords based on the search term
//   const filteredKeywords: Keyword[] = keywords.filter((keyword: Keyword) =>
//     keyword.keyword.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Search..."
//         value={searchTerm}
//         onChange={handleInputChange}
//         style={{ padding: "10px", width: "300px" }}
//       />

//       <ul>
//         {filteredKeywords.map((item: Keyword, index: number) => (
//           <li key={index}>
//             <Link href={item.link}>
//               <a>{item.keyword}</a>
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// components/SearchBar.tsx
// import { useState, ChangeEvent, useEffect } from "react";
// import Link from "next/link";
// import { keywords, Keyword } from "../../data";

// export default function SearchBar() {
//   const [searchTerm, setSearchTerm] = useState<string>("");
//   const [debouncedSearchTerm, setDebouncedSearchTerm] =
//     useState<string>(searchTerm);

//   // Debouncing logic: update `debouncedSearchTerm` after a 500ms delay
//   useEffect(() => {
//     const handler = setTimeout(() => {
//       setDebouncedSearchTerm(searchTerm);
//     }, 500);

//     // Cleanup the timeout on unmount or if `searchTerm` changes
//     return () => {
//       clearTimeout(handler);
//     };
//   }, [searchTerm]);

//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
//     setSearchTerm(e.target.value);
//   };

//   // Filter keywords based on the debounced search term
//   const filteredKeywords: Keyword[] = keywords.filter((keyword: Keyword) =>
//     keyword.keyword.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
//   );

//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Search..."
//         value={searchTerm}
//         onChange={handleInputChange}
//         style={{ padding: "10px", width: "300px" }}
//       />

//       <ul>
//         {filteredKeywords.map((item: Keyword, index: number) => (
//           <li key={index}>
//             <Link href={item.link}>
//               <a>{item.keyword}</a>
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// components/SearchBar.tsx
// "use client";
// import { useState, ChangeEvent } from "react";
// import Link from "next/link";
// import { keywords, Keyword } from "../../data";
// import styles from "./Searchfirst.module.css"; // Import the CSS module

// export default function SearchBar() {
//   const [searchTerm, setSearchTerm] = useState<string>("");

//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
//     setSearchTerm(e.target.value);
//   };

//   const filteredKeywords: Keyword[] = keywords.filter((keyword: Keyword) =>
//     keyword.keyword.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className={styles.container}>
//       <input
//         type="text"
//         placeholder="Search..."
//         value={searchTerm}
//         onChange={handleInputChange}
//         className={styles.input} // Apply the input style
//       />

//       <ul className={styles.results}>
//         {filteredKeywords.map((item: Keyword, index: number) => (
//           <Link href={item.link}>
//             <li key={index} className={styles.resultItem}>
//               <a className={styles.resultLink}>{item.keyword}</a>
//             </li>
//           </Link>
//         ))}
//       </ul>
//     </div>
//   );
// }

// components/SearchBar.tsx
"use client";
import { useState, ChangeEvent } from "react";
import Link from "next/link";
import { keywords, Keyword } from "../../data";
import styles from "./Searchfirst.module.css"; // Import the CSS module

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Function to handle the input change
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  // Filter keywords based on the search term
  const filteredKeywords: Keyword[] = keywords.filter((keyword: Keyword) =>
    keyword.keyword.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      {/* <input type="text" placeholder="Search..." /> */}
      <input
        type="search"
        name="search"
        id="search"
        value={searchTerm}
        onChange={handleInputChange}
        className={styles.input}
        placeholder="Search by Country, GDP, Exports, Imports..."
      />

      {/* Only show the results list when searchTerm is not empty */}
      <ul className={`${styles.results} ${searchTerm ? styles.show : ""}`}>
        {
          filteredKeywords.length > 0
            ? filteredKeywords.map((item: Keyword, index: number) => (
                <Link href={item.link}>
                  <li key={index} className={styles.resultItem}>
                    <a className={styles.resultLink}>{item.keyword}</a>
                  </li>
                </Link>
              ))
            : searchTerm && <li>No results found</li> // Optionally handle no results
        }
      </ul>
    </div>
  );
}
