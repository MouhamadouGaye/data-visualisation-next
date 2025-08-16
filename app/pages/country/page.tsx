// // pages/country/[name].tsx

// ("use client");

// import { useRouter } from "next/router";
// import { useEffect, useState } from "react";
// import { Chart as ChartJS, registerables } from "chart.js";

// ChartJS.register(...registerables);

// const page = () => {
//   const router = useRouter();
//   const { name } = router.query; // Get the country name from the dynamic route
//   const [countryData, setCountryData] = useState<any>(null);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   //   const chartInstanceRef = useRef<Chart | null>(null);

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

// export default page;
// "use client";
// import React from "react";

// const page = () => {
//   return (
//     <div>
//       <h1>Hello world</h1>
//     </div>
//   );
// };

// export default page;
