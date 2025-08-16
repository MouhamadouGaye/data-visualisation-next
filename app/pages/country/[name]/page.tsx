// // pages/country/[name].tsx

"use client";

// import { useRouter } from "next/router";
// import { useEffect, useState } from "react";
// import { Chart as ChartJS, registerables } from "chart.js";

// ChartJS.register(...registerables);

// const CountryDetail = () => {
//   const router = useRouter();
//   const { name } = router.query; // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   useEffect(() => {
//     if (!name) return;

//     const fetchCountryData = async () => {
//       try {
//         const response = await fetch(
//           `https://restcountries.com/v3.1/name/${name}`
//         );
//         const data = await response.json();
//         console.log(data);

//         setCountryData(data[0]); // Store the fetched data for rendering
//       } catch (error) {
//         console.error("Error fetching country data:", error);
//       }
//     };

//     fetchCountryData();
//   }, [name]);

//   useEffect(() => {
//     // Render chart based on country data
//     if (countryData && chartRef.current) {
//       const ctx = chartRef.current.getContext("2d");

//       // Destroy the previous chart if it exists
//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }

//       const populationData = [countryData.population, countryData.area]; // Example of dynamic chart data

//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "bar", // Example chart type, you can change this
//         data: {
//           labels: ["Population", "Area"],
//           datasets: [
//             {
//               label: `${countryData.name.common} Data`,
//               data: populationData,
//               backgroundColor: [
//                 "rgba(75, 192, 192, 0.2)",
//                 "rgba(255, 99, 132, 0.2)",
//               ],
//               borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
//               borderWidth: 1,
//             },
//           ],
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true,
//             },
//           },
//         },
//       });
//     }
//   }, [countryData]);

//   if (!countryData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <h1>{countryData.name.common}</h1>
//       <p>Region: {countryData.region}</p>
//       <p>Subregion: {countryData.subregion}</p>
//       <p>Population: {countryData.population}</p>
//       <p>Area: {countryData.area} km²</p>

//       {/* Display chart */}
//       <canvas ref={chartRef}></canvas>
//     </div>
//   );
// };

// export default CountryDetail;

// "use client";

// import { useRouter } from "next/router";
// import { useEffect, useState, useRef } from "react";
// import { Chart as ChartJS, registerables } from "chart.js";

// ChartJS.register(...registerables);

// const CountryDetail = () => {
//   const router = useRouter();
//   const { name } = router.query; // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   useEffect(() => {
//     if (!router.isReady || !name) return; // Wait for the router to be ready

//     const fetchCountryData = async () => {
//       try {
//         const response = await fetch(
//           `https://restcountries.com/v3.1/name/${name}`
//         );
//         const data = await response.json();
//         setCountryData(data[0]); // Store the fetched data for rendering
//       } catch (error) {
//         console.error("Error fetching country data:", error);
//       }
//     };

//     fetchCountryData();
//   }, [router.isReady, name]); // Added router.isReady to ensure the router is initialized

//   useEffect(() => {
//     // Render chart based on country data
//     if (countryData && chartRef.current) {
//       const ctx = chartRef.current.getContext("2d");

//       // Destroy the previous chart if it exists
//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }

//       const populationData = [countryData.population, countryData.area]; // Example of dynamic chart data

//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "bar", // Example chart type, you can change this
//         data: {
//           labels: ["Population", "Area"],
//           datasets: [
//             {
//               label: `${countryData.name.common} Data`,
//               data: populationData,
//               backgroundColor: [
//                 "rgba(75, 192, 192, 0.2)",
//                 "rgba(255, 99, 132, 0.2)",
//               ],
//               borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
//               borderWidth: 1,
//             },
//           ],
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true,
//             },
//           },
//         },
//       });
//     }
//   }, [countryData]);

//   if (!countryData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <h1>{countryData.name.common}</h1>
//       <p>Region: {countryData.region}</p>
//       <p>Subregion: {countryData.subregion}</p>
//       <p>Population: {countryData.population}</p>
//       <p>Area: {countryData.area} km²</p>

//       {/* Display chart */}
//       <canvas ref={chartRef}></canvas>
//     </div>
//   );
// };

// export default CountryDetail;

// "use client";

// import { useRouter } from "next/router";
// import { useEffect, useState, useRef } from "react";
// import { Chart as ChartJS, registerables } from "chart.js";

// ChartJS.register(...registerables);

// const CountryDetail = () => {
//   const router = useRouter();
//   const { name } = router.query; // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   useEffect(() => {
//     if (router.isReady) {
//       console.log("Country name:", router.query.name);
//     }
//   }, [router.isReady, router.query]);

//   useEffect(() => {
//     if (!router.isReady || !name) return;

//     const decodedName = decodeURIComponent(name as string);
//     console.log("Fetching data for country:", decodedName); // Log the country name for debugging

//     const fetchCountryData = async () => {
//       try {
//         const response = await fetch(
//           `https://restcountries.com/v3.1/name/${decodedName}`
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch country data.");
//         }
//         const data = await response.json();
//         setCountryData(data[0]); // Store the fetched data for rendering
//       } catch (error) {
//         console.error("Error fetching country data:", error);
//       }
//     };

//     fetchCountryData();
//   }, [router.isReady, name]);

//   useEffect(() => {
//     if (countryData && chartRef.current) {
//       const ctx = chartRef.current.getContext("2d");

//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }

//       const populationData = [countryData.population, countryData.area];

//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "bar",
//         data: {
//           labels: ["Population", "Area"],
//           datasets: [
//             {
//               label: `${countryData.name.common} Data`,
//               data: populationData,
//               backgroundColor: [
//                 "rgba(75, 192, 192, 0.2)",
//                 "rgba(255, 99, 132, 0.2)",
//               ],
//               borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
//               borderWidth: 1,
//             },
//           ],
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true,
//             },
//           },
//         },
//       });
//     }
//   }, [countryData]);

//   if (!countryData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <h1>{countryData.name.common}</h1>
//       <p>Region: {countryData.region}</p>
//       <p>Subregion: {countryData.subregion}</p>
//       <p>Population: {countryData.population}</p>
//       <p>Area: {countryData.area} km²</p>

//       {/* Display chart */}
//       <canvas ref={chartRef}></canvas>
//     </div>
//   );
// };

// export default CountryDetail;

// import { useRouter } from "next/router";
// import { useEffect, useState, useRef } from "react";
// import { Chart as ChartJS, registerables } from "chart.js";

// ChartJS.register(...registerables);

// const CountryDetail = () => {
//   const router = useRouter();
//   const { name } = router.query; // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   useEffect(() => {
//     if (!router.isReady || !name) return;

//     // Decode the name properly in case of special characters
//     const decodedName = decodeURIComponent(name as string).toLowerCase();

//     console.log("Fetching data for country:", decodedName); // Log the country name for debugging

//     const fetchCountryData = async () => {
//       try {
//         const response = await fetch(
//           `https://restcountries.com/v3.1/name/${decodedName}`
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch country data.");
//         }
//         const data = await response.json();
//         setCountryData(data[0]); // Store the fetched data for rendering
//       } catch (error) {
//         console.error("Error fetching country data:", error);
//       }
//     };

//     fetchCountryData();
//   }, [router.isReady, name]);

//   useEffect(() => {
//     if (countryData && chartRef.current) {
//       const ctx = chartRef.current.getContext("2d");

//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }

//       const populationData = [countryData.population, countryData.area];

//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "bar",
//         data: {
//           labels: ["Population", "Area"],
//           datasets: [
//             {
//               label: `${countryData.name.common} Data`,
//               data: populationData,
//               backgroundColor: [
//                 "rgba(75, 192, 192, 0.2)",
//                 "rgba(255, 99, 132, 0.2)",
//               ],
//               borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
//               borderWidth: 1,
//             },
//           ],
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true,
//             },
//           },
//         },
//       });
//     }
//   }, [countryData]);

//   if (!countryData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <h1>{countryData.name.common}</h1>
//       <p>Region: {countryData.region}</p>
//       <p>Subregion: {countryData.subregion}</p>
//       <p>Population: {countryData.population}</p>
//       <p>Area: {countryData.area} km²</p>

//       {/* Display chart */}
//       <canvas ref={chartRef}></canvas>
//     </div>
//   );
// };

// export default CountryDetail;

// "use client"; // Mark the component as a Client Component

// import { useRouter } from "next/router";
// import { useEffect, useState, useRef } from "react";
// import { Chart as ChartJS, registerables } from "chart.js";

// ChartJS.register(...registerables);

// const CountryDetail = () => {
//   const router = useRouter();
//   const { name } = router.query; // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   useEffect(() => {
//     if (!router.isReady || !name) return;

//     // Decode the name properly in case of special characters
//     const decodedName = decodeURIComponent(name as string).toLowerCase();

//     console.log("Fetching data for country:", decodedName); // Log the country name for debugging

//     const fetchCountryData = async () => {
//       try {
//         const response = await fetch(
//           `https://restcountries.com/v3.1/name/${decodedName}`
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch country data.");
//         }
//         const data = await response.json();
//         setCountryData(data[0]); // Store the fetched data for rendering
//       } catch (error) {
//         console.error("Error fetching country data:", error);
//       }
//     };

//     fetchCountryData();
//   }, [router.isReady, name]);

//   useEffect(() => {
//     if (countryData && chartRef.current) {
//       const ctx = chartRef.current.getContext("2d");

//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }

//       const populationData = [countryData.population, countryData.area];

//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "bar",
//         data: {
//           labels: ["Population", "Area"],
//           datasets: [
//             {
//               label: `${countryData.name.common} Data`,
//               data: populationData,
//               backgroundColor: [
//                 "rgba(75, 192, 192, 0.2)",
//                 "rgba(255, 99, 132, 0.2)",
//               ],
//               borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
//               borderWidth: 1,
//             },
//           ],
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true,
//             },
//           },
//         },
//       });
//     }
//   }, [countryData]);

//   if (!countryData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <h1>{countryData.name.common}</h1>
//       <p>Region: {countryData.region}</p>
//       <p>Subregion: {countryData.subregion}</p>
//       <p>Population: {countryData.population}</p>
//       <p>Area: {countryData.area} km²</p>

//       {/* Display chart */}
//       <canvas ref={chartRef}></canvas>
//     </div>
//   );
// };

// export default CountryDetail;

//THIS BELOW IS A VERY GOOG CODE

// "use client"; // Ensure this component is treated as a Client Component

// import { useParams } from "next/navigation"; // Import from next/navigation for app directory routing
// import { IoArrowBackOutline } from "react-icons/io5";
// import { useEffect, useState, useRef } from "react";
// import { Chart } from "chart.js";
// import styles from "./country.module.css";
// import Link from "next/link";
// import { Bar, Line, Pie } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   registerables,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
//   PointElement,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
//   PointElement
// );

// ChartJS.register(...registerables);

// const CountryDetail = () => {
//   const { name } = useParams(); // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   // GDP data in billions of USD for the last 10 years (2013-2022)

//   const gdpDatas = {
//     france: [
//       2855.39, 2852.03, 3007.12, 2971.95, 2926.74, 2789.16, 2777.54, 2626.28,
//       3026.72, 3200.72,
//     ],
//     senegal: [
//       15.23, 16.67, 17.77, 19.15, 21.07, 23.59, 24.92, 24.96, 27.77, 29.6,
//     ],
//     united_states: [
//       16784.86, 17527.27, 18238.38, 18707.19, 19485.39, 20611.86, 21433.23,
//       20952.92, 23415.32, 25543.05,
//     ],
//     canada: [
//       1841.15, 1819.58, 1553.85, 1532.41, 1719.07, 1748.29, 1839.83, 1646.93,
//       1995.92, 2215.74,
//     ],
//     singapore: [
//       307.01, 313.86, 324.04, 326.82, 350.73, 374.39, 376.06, 344.79, 407.87,
//       469.13,
//     ],
//     belgium: [
//       534.57, 529.84, 515.72, 524.8, 542.08, 537.97, 555.63, 523.96, 615.27,
//       680.47,
//     ],
//     mali: [
//       12.85, 13.33, 13.46, 14.41, 15.26, 17.15, 18.53, 19.66, 19.82, 20.79,
//     ],
//     nigeria: [
//       521.8, 568.5, 487.49, 404.65, 376.36, 397.19, 448.12, 432.29, 440.83,
//       506.59,
//     ],
//     germany: [
//       3730.34, 3868.29, 3364.18, 3411.54, 3693.2, 3982.89, 3863.78, 3778.65,
//       4317.09, 4390.93,
//     ],
//     spain: [
//       1394.12, 1379.75, 1225.32, 1252.16, 1311.32, 1418.95, 1380.95, 1281.61,
//       1527.77, 1631.36,
//     ],
//   };

//   useEffect(() => {
//     if (!name) return;

//     // Decode the name properly in case of special characters
//     const decodedName = decodeURIComponent(name).toLowerCase();

//     console.log("Fetching data for country:", decodedName);

//     const fetchCountryData = async () => {
//       try {
//         const response = await fetch(
//           `https://restcountries.com/v3.1/name/${decodedName}`
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch country data.");
//         }
//         const data = await response.json();
//         setCountryData(data[0]); // Store the fetched data for rendering
//       } catch (error) {
//         console.error("Error fetching country data:", error);
//       }
//     };

//     fetchCountryData();
//   }, [name]);

//   useEffect(() => {
//     if (countryData && chartRef.current) {
//       const ctx = chartRef.current.getContext("2d");

//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }

//       const populationData = [countryData.population, countryData.area];

//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "bar",
//         data: {
//           labels: ["Population"],
//           datasets: [
//             {
//               label: `${countryData.name.common}'s Populations`,
//               data: populationData,
//               backgroundColor: [
//                 "rgba(75, 192, 192, 0.7)",
//                 "rgba(255, 99, 132, 0.7)",
//               ],
//               borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
//               borderWidth: 1,
//             },
//           ],
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true,
//             },
//           },
//         },
//       });
//     }
//   }, [countryData]);

//   const gdpData = {
//     labels: [
//       "2013",
//       "2014",
//       "2015",
//       "2016",
//       "2017",
//       "2018",
//       "2019",
//       "2020",
//       "2021",
//       "2022",
//     ],
//     datasets: [
//       {
//         label: "GDP Growth (%)",
//         data: gdpDatas.decodedName,
//         backgroundColor: "rgba(54, 162, 235, 0.6)",
//         borderColor: "rgba(54, 162, 235, 1)",
//         borderWidth: 1,
//       },
//     ],
//   };

//   // Example Data for Tech App Revenue Growth
//   const techAppData = {
//     labels: ["2018", "2019", "2020", "2021", "2022"],
//     datasets: [
//       {
//         label: "App Revenue (Million $)",
//         data: [500, 750, 900, 1200, 1500],
//         backgroundColor: "rgba(75, 192, 192, 0.4)",
//         borderColor: "rgba(75, 192, 192, 1)",
//         borderWidth: 2,
//         fill: true,
//       },
//     ],
//   };

//   // "rgba(75, 192, 192, 0.2)",
//   // "rgba(255, 99, 132, 0.2)",

//   if (!countryData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <Link href="/">
//         <IoArrowBackOutline
//           style={{ fontSize: "50px", margin: "30px", color: "gray" }}
//         />
//       </Link>

//       <div className={styles.countryChart}>
//         <div>
//           <h1 className={styles.titleh1}>
//             {countryData.name.common} <span>{countryData.flag}</span>
//           </h1>
//           <p>Region: {countryData.region}</p>
//           <p>Subregion: {countryData.subregion}</p>
//           <p>
//             Population:{" "}
//             {new Intl.NumberFormat("fr-FR").format(countryData.population)}
//           </p>
//           <p>
//             Area: {new Intl.NumberFormat("fr-FR").format(countryData.area)} km²
//           </p>
//         </div>

//         {/* Display chart */}
//         <div className={styles.canvas} style={{ width: "400px" }}>
//           <canvas width={200} height={250} ref={chartRef}></canvas>
//         </div>
//       </div>

//       <div className={styles.container}>
//         {/* Intro Section */}
//         <h1 className={styles.title}>
//           Welcome to the Finance & Economy Data Hub
//         </h1>
//         <p className={styles.description}></p>

//         {/* Links for quick navigation */}
//         <div className={styles.quickLinks}>
//           <a href="#gdp-section" className={styles.link}>
//             Global GDP Growth
//           </a>
//           <a href="#stock-market-section" className={styles.link}>
//             Stock Market Performance
//           </a>
//           <a href="#app-growth-section" className={styles.link}>
//             App Revenue Growth
//           </a>
//         </div>

//         {/* Section 1: Global GDP Growth */}
//         <div id="gdp-section" className={styles.section}>
//           <h2>Global GDP Growth (by Country)</h2>
//           <p></p>
//           <div className={styles.chartContainer}>
//             <Bar data={gdpData} />
//           </div>
//         </div>

//         {/* Section 2: Stock Market Performance */}
//         <div id="stock-market-section" className={styles.section}>
//           <h2>Stock Market Performance</h2>
//           <p>paragrph</p>

//           <button className={styles.button}>
//             <Link href="/">See Live Data</Link>
//           </button>
//         </div>

//         {/* Section 3: App Revenue Growth */}
//         <div id="app-growth-section" className={styles.section}>
//           <h2>Tech App Revenue Growth (2018-2022)</h2>
//           <p>paragraph</p>
//           <div className={styles.chartContainer}>
//             <Line data={techAppData} />
//           </div>
//         </div>

//         <div id="app-growth-section" className={styles.section}>
//           <h2>Tech App Revenue Growth (2018-2022)</h2>
//           <p>paragraph</p>
//           <div className={styles.chartContainer}>
//             <Pie data={techAppData} />
//           </div>
//         </div>

//         {/* Footer */}
//         <footer className={styles.footer}>
//           <p>© 2024 Finance & Economy Data Hub. All rights reserved.</p>
//           <a href="#" className={styles.hedera}>
//             Powered by MGaye
//           </a>
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default CountryDetail;

// IT STOPS HERE

// import { useParams } from "next/navigation"; // Import from next/navigation for app directory routing
// import { IoArrowBackOutline } from "react-icons/io5";
// import { useEffect, useState, useRef } from "react";
// import { Chart } from "chart.js";
// import styles from "./country.module.css";
// import Link from "next/link";
// import { Bar, Line, Pie } from "react-chartjs-2";
// import { gdpDatas } from "@/app/data";
// import {
//   Chart as ChartJS,
//   registerables,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
//   PointElement,
// } from "chart.js";
// import SearchBar from "@/app/components/search/SearchBar";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
//   PointElement
// );

// ChartJS.register(...registerables);

// const CountryDetail = () => {
//   const { name } = useParams(); // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Initially set to true or detect using media query
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   // Function to detect the current system theme
//   const detectDarkMode = () => {
//     if (
//       window.matchMedia &&
//       window.matchMedia("(prefers-color-scheme: dark)").matches
//     ) {
//       setIsDarkMode(true);
//     } else {
//       setIsDarkMode(false);
//     }
//   };

//   useEffect(() => {
//     // Detect the initial theme
//     detectDarkMode();

//     // Add a listener to handle theme changes
//     const themeMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
//     const handleThemeChange = (e: MediaQueryListEvent) =>
//       setIsDarkMode(e.matches);

//     themeMediaQuery.addEventListener("change", handleThemeChange);

//     return () => {
//       themeMediaQuery.removeEventListener("change", handleThemeChange);
//     };
//   }, []);

//   useEffect(() => {
//     if (!name) return;

//     // Decode the name properly in case of special characters
//     const decodedName = decodeURIComponent(name).toLowerCase();

//     console.log("Fetching data for country:", decodedName);

//     const fetchCountryData = async () => {
//       try {
//         const response = await fetch(
//           `https://restcountries.com/v3.1/name/${decodedName}`
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch country data.");
//         }
//         const data = await response.json();
//         setCountryData(data[0]); // Store the fetched data for rendering
//       } catch (error) {
//         console.error("Error fetching country data:", error);
//       }
//     };

//     fetchCountryData();
//   }, [name]);

//   useEffect(() => {
//     if (countryData && chartRef.current) {
//       const ctx = chartRef.current.getContext("2d");

//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }

//       const populationData = [countryData.population, countryData.area];

//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "bar",
//         data: {
//           labels: ["Population"],
//           datasets: [
//             {
//               label: `${countryData.name.common}'s Population`,
//               data: populationData,
//               backgroundColor: [
//                 "rgba(75, 192, 192, 0.7)",
//                 "rgba(255, 99, 132, 0.7)",
//               ],
//               borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
//               borderWidth: 1,
//             },
//           ],
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true,
//             },
//           },
//         },
//       });
//     }
//   }, [countryData]);

//   // Check if decodedName is in gdpDatas and use it for GDP data, fallback if not found
//   const decodedName = name
//     ? decodeURIComponent(name as string).toLowerCase()
//     : "";
//   const gdpDataForCountry = gdpDatas[decodedName] || [];

//   const gdpData = {
//     labels: [
//       "2013",
//       "2014",
//       "2015",
//       "2016",
//       "2017",
//       "2018",
//       "2019",
//       "2020",
//       "2021",
//       "2022",
//     ],
//     datasets: [
//       {
//         label: `GDP (%) of ${name?.charAt(0).toUpperCase() + name?.slice(1)}`,
//         data: gdpDataForCountry, // Dynamically use the country data
//         backgroundColor: "rgba(54, 162, 235, 0.6)",
//         borderColor: "rgba(54, 162, 235, 1)",
//         borderWidth: 1,
//       },
//     ],
//   };

//   const techAppData = {
//     labels: [
//       "2013",
//       "2014",
//       "2015",
//       "2016",
//       "2017",
//       "2018",
//       "2019",
//       "2020",
//       "2021",
//       "2022",
//     ],
//     datasets: [
//       {
//         label: "App Revenue (Million $)",
//         data: gdpDataForCountry,
//         backgroundColor: "rgba(75, 192, 192, 0.4)",
//         borderColor: "rgba(75, 192, 192, 1)",
//         borderWidth: 2,
//         fill: true,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         labels: {
//           color: isDarkMode ? "white" : "black", // Legend text color based on dark mode
//         },
//       },
//       title: {
//         display: true,
//         text: `GDP Data for ${name?.charAt(0).toUpperCase() + name?.slice(1)}`,
//         color: isDarkMode ? "white" : "black", // Title color based on dark mode
//       },
//     },
//     scales: {
//       x: {
//         ticks: {
//           color: isDarkMode ? "white" : "black", // X-axis labels color
//         },
//         grid: {
//           color: isDarkMode ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.1)", // Grid lines for x-axis
//         },
//         title: {
//           display: true,
//           text: "Years",
//           color: isDarkMode ? "white" : "black", // X-axis title color
//         },
//       },
//       y: {
//         ticks: {
//           color: isDarkMode ? "white" : "black", // Y-axis labels color
//         },
//         grid: {
//           color: isDarkMode ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.1)", // Grid lines for y-axis
//         },
//         title: {
//           display: true,
//           text: "GDP (%)",
//           color: isDarkMode ? "white" : "black", // Y-axis title color
//         },
//       },
//     },
//   };

//   if (!countryData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div>
//       <Link href="/">
//         <IoArrowBackOutline
//           style={{ fontSize: "50px", margin: "30px", color: "gray" }}
//         />
//       </Link>

//       <div className={styles.countryChart}>
//         <div>
//           <SearchBar />
//           <h1 className={styles.titleh1}>
//             {countryData.name.common} <span>{countryData.flag}</span>
//           </h1>
//           <p>Region: {countryData.region}</p>
//           <p>Subregion: {countryData.subregion}</p>
//           <p>
//             Population:{" "}
//             {new Intl.NumberFormat("fr-FR").format(countryData.population)}
//           </p>
//           <p>
//             Area: {new Intl.NumberFormat("fr-FR").format(countryData.area)} km²
//           </p>
//         </div>

//         {/* Display chart */}
//         <div className={styles.canvas} style={{ width: "400px" }}>
//           <canvas width={200} height={250} ref={chartRef}></canvas>
//         </div>
//       </div>

//       <div className={styles.container}>
//         {/* Intro Section */}
//         <h1 className={styles.title}>
//           Welcome to {countryData.name.common} economy mirror
//         </h1>
//         <p className={styles.description}></p>

//         {/* Links for quick navigation */}
//         <div className={styles.quickLinks}>
//           <a href="#gdp-section" className={styles.link}>
//             Global GDP Growth
//           </a>
//           <a href="#stock-market-section" className={styles.link}>
//             Stock Market Performance
//           </a>
//           <a href="#app-growth-section" className={styles.link}>
//             App Revenue Growth
//           </a>
//         </div>

//         {/* Section 1: Global GDP Growth */}
//         <div id="gdp-section" className={styles.section}>
//           <h2>Global GDP (by Country)</h2>
//           <div className={styles.chartContainer}>
//             <Bar data={gdpData} options={options} />
//           </div>
//         </div>

//         {/* Section 2: Stock Market Performance */}
//         <div id="stock-market-section" className={styles.section}>
//           <h2>Stock Market Performance</h2>
//           <p>paragrph</p>

//           <button className={styles.button}>
//             <Link href="/">See Live Data</Link>
//           </button>
//         </div>

//         {/* Section 3: App Revenue Growth */}
//         <div id="app-growth-section" className={styles.section}>
//           <h2>{`GDP Growth (%) - ${
//             name?.charAt(0).toUpperCase() + name?.slice(1)
//           }(2013-2022)`}</h2>
//           <p>paragraph</p>
//           <div className={styles.chartContainer}>
//             <Line data={techAppData} options={options} />
//           </div>
//         </div>

//         <div id="app-growth-section" className={styles.section}>
//           <h2>Tech App Revenue Growth (2018-2022)</h2>
//           <p>paragraph</p>
//           <div className={styles.chartContainer}>
//             <Pie data={techAppData} options={options} />
//           </div>
//         </div>

//         {/* Footer */}
//         <footer className={styles.footer}>
//           <p>© 2024 Finance & Economy Data Hub. All rights reserved.</p>
//           <a href="#" className={styles.hedera}>
//             Powered by MGaye
//           </a>
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default CountryDetail;

{
  /* <div>
        {" "}
        <h1 className={styles.titleh1}>{countryData.name.common}</h1>
        <p>Region: {countryData.region}</p>
        <p>Subregion: {countryData.subregion}</p>
        <p>Population: {countryData.population}</p>
        <p>Area: {countryData.area} km²</p>
      </div> */
}

/* Using replace and a Regular Expression*/

//   <div>
//     <h1 className={styles.titleh1}>{countryData.name.common}</h1>
//     <p>Region: {countryData.region}</p>
//     <p>Subregion: {countryData.subregion}</p>
//     <p>
//       Population:{" "}
//       {countryData.population
//         .toString()
//         .replace(/\B(?=(\d{3})+(?!\d))/g, " ")}
//     </p>
//     <p>
//       Area:{" "}
//       {countryData.area.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}{" "}
//       km²
//     </p>
//   </div>

// Ensure this component is treated as a Client Component

import { useParams } from "next/navigation"; // Import from next/navigation for app directory routing
import { IoArrowBackOutline } from "react-icons/io5";
import { useEffect, useState, useRef } from "react";
import { Chart } from "chart.js";
import styles from "./country.module.css";
import Link from "next/link";
import { Bar, Line, Pie } from "react-chartjs-2";
import { gdpDatas } from "@/app/data";
import {
  Chart as ChartJS,
  registerables,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
} from "chart.js";
import SearchBar from "@/app/components/search/SearchBar";
import Footer from "@/app/components/footer/Footer";
import { useRouter } from "next/navigation";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  PointElement
);

ChartJS.register(...registerables);

const CountryDetail = () => {
  const { name } = useParams(); // Get the country name from the dynamic route
  const [countryData, setCountryData] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  //Cette Partie est un test
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    // Example authentication check
    const isAuthenticated = true; // Replace with actual authentication logic (e.g., token)

    if (!isAuthenticated) {
      router.push("/");
    } else {
      setAuthenticated(true);
    }
  }, [router]);

  if (!authenticated) return <p>Loading...</p>;

  //la fin du test

  useEffect(() => {
    if (!name) return;

    // Decode the name properly in case of special characters
    const decodedName = decodeURIComponent(name).toLowerCase();

    console.log("Fetching data for country:", decodedName);

    const fetchCountryData = async () => {
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${decodedName}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch country data.");
        }
        const data = await response.json();
        setCountryData(data[0]); // Store the fetched data for rendering
      } catch (error) {
        console.error("Error fetching country data:", error);
      }
    };

    fetchCountryData();
  }, [name]);

  useEffect(() => {
    if (countryData && chartRef.current) {
      const ctx = chartRef.current.getContext("2d");

      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }

      const populationData = [countryData.population, countryData.area];

      chartInstanceRef.current = new Chart(ctx!, {
        type: "bar",
        data: {
          labels: ["Population"],
          datasets: [
            {
              label: `${countryData.name.common}'s Population`,
              data: populationData,
              backgroundColor: [
                "rgba(75, 192, 192, 0.7)",
                "rgba(255, 99, 132, 0.7)",
              ],
              borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }
  }, [countryData]);

  // Check if decodedName is in gdpDatas and use it for GDP data, fallback if not found
  const decodedName = name
    ? decodeURIComponent(name as string).toLowerCase()
    : "";
  const gdpDataForCountry = gdpDatas[decodedName] || [];

  const gdpData = {
    labels: [
      "2013",
      "2014",
      "2015",
      "2016",
      "2017",
      "2018",
      "2019",
      "2020",
      "2021",
      "2022",
    ],
    datasets: [
      {
        label: `GDP (%) of ${name?.charAt(0).toUpperCase() + name?.slice(1)}`,
        data: gdpDataForCountry, // Dynamically use the country data
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const techAppData = {
    labels: [
      "2013",
      "2014",
      "2015",
      "2016",
      "2017",
      "2018",
      "2019",
      "2020",
      "2021",
      "2022",
    ],
    datasets: [
      {
        label: "App Revenue (Million $)",
        data: gdpDataForCountry,
        backgroundColor: "rgba(75, 192, 192, 0.5)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: isDarkMode ? "gray" : "black", // Legend text color based on dark mode
        },
      },
      title: {
        display: true,
        text: `GDP Data for ${
          typeof name === "string"
            ? name.charAt(0).toUpperCase() + name.slice(1)
            : Array.isArray(name) && name.length > 0
            ? name[0].charAt(0).toUpperCase() + name[0].slice(1)
            : ""
        }`,
        color: isDarkMode ? "gray" : "black", // Title color based on dark mode
      },
    },
    scales: {
      x: {
        ticks: {
          color: isDarkMode ? "#ffffff" : "black", // X-axis labels color
        },
        grid: {
          color: isDarkMode ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.1)", // Grid lines for x-axis
        },
        title: {
          display: true,
          text: "Years",
          color: isDarkMode ? "white" : "black", // X-axis title color
        },
      },
      y: {
        ticks: {
          color: isDarkMode ? "gray" : "black", // Y-axis labels color
        },
        grid: {
          color: isDarkMode ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.1)", // Grid lines for y-axis
        },
        title: {
          display: true,
          text: "GDP (%)",
          color: isDarkMode ? "white" : "black", // Y-axis title color
        },
      },
    },
  };

  if (!countryData) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <Link href="/">
        <IoArrowBackOutline
          style={{ fontSize: "50px", margin: "30px", color: "gray" }}
        />
      </Link>

      <div className={styles.countryChart}>
        <div>
          <SearchBar />
          <h1 className={styles.titleh1}>
            {countryData.name.common} <span>{countryData.flag}</span>
          </h1>
          <p>Region: {countryData.region}</p>
          <p>Subregion: {countryData.subregion}</p>
          <p>
            Population:{" "}
            {new Intl.NumberFormat("fr-FR").format(countryData.population)}
          </p>
          <p>
            Area: {new Intl.NumberFormat("fr-FR").format(countryData.area)} km²
          </p>
        </div>

        {/* Display chart */}
        <div className={styles.canvas} style={{ width: "400px" }}>
          <canvas width={200} height={250} ref={chartRef}></canvas>
        </div>
      </div>

      <div className={styles.container}>
        {/* Intro Section */}
        <h1 className={styles.title}>
          Welcome to {countryData.name.common} economy mirror
        </h1>
        <p className={styles.description}></p>

        {/* Links for quick navigation */}
        <div className={styles.quickLinks}>
          <a href="#gdp-section" className={styles.link}>
            Global GDP Growth
          </a>
          <a href="#stock-market-section" className={styles.link}>
            Stock Market Performance
          </a>
          <a href="#app-growth-section" className={styles.link}>
            App Revenue Growth
          </a>
        </div>

        {/* Section 1: Global GDP Growth */}
        <div id="gdp-section" className={styles.section}>
          <h2>Global GDP (by Country)</h2>
          <div className={styles.chartContainer}>
            <Bar data={gdpData} options={options} />
          </div>
        </div>

        {/* Section 2: Stock Market Performance */}
        <div id="stock-market-section" className={styles.section}>
          <h2>Stock Market Performance</h2>
          <p>paragrph</p>

          <button className={styles.button}>
            <Link href="/">See Live Data</Link>
          </button>
        </div>

        {/* Section 3: App Revenue Growth */}
        <div id="app-growth-section" className={styles.section}>
          <h2>{`GDP Growth (%) - ${
            name?.charAt(0).toUpperCase() + name?.slice(1)
          }(2013-2022)`}</h2>
          <p>paragraph</p>
          <div className={styles.chartContainer}>
            <Line data={techAppData} options={options} />
          </div>
        </div>

        <div id="app-growth-section" className={styles.section}>
          <h2>Tech App Revenue Growth (2018-2022)</h2>
          <p>paragraph</p>
          <div className={styles.chartContainer}>
            <Pie data={techAppData} options={options} />
          </div>
        </div>

        {/* Footer */}
      </div>
      <Footer />
    </div>
  );
};

export default CountryDetail;

// pages/protected.tsx
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// export default function ProtectedPage() {
//   const [authenticated, setAuthenticated] = useState<boolean>(false);
//   const router = useRouter();

//   useEffect(() => {
//     // Example authentication check
//     const isAuthenticated = true; // Replace with actual authentication logic (e.g., token)

//     if (!isAuthenticated) {
//       router.push("/");
//     } else {
//       setAuthenticated(true);
//     }
//   }, [router]);

//   if (!authenticated) return <p>Loading...</p>;

//   return <h1>Welcome to the Protected Page!</h1>;

// Required for Next.js client-side rendering
