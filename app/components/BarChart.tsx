// "use client"; // Marks this as a client component

// import React, { useEffect, useRef, useState } from "react";
// import { Chart, registerables } from "chart.js";

// Chart.register(...registerables);

// const BarChart = () => {
//   const [infos, setInfos] = useState([]);
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null); // Ref to store the chart instance
//   useEffect(() => {
//     fetch(
//       "/api/2.0/data?datasetId=idajti&timerange=2013-2023&région=KN.L1,KN.L2,KN.L3,KN.L4,KN.L5,KN.L6,KN.L7,KN.L8,KN.L9,KN.L10,KN.L11,KN.L12,KN.L13,KN.L14,KN.L15&sexe=KN.O3,KN.O4,KN.O5&indicateur=I1"
//     )
//       .then((response) => response.json()) // Parse the response as JSON
//       .then((jsonResponse) => {
//         console.log(jsonResponse);

//         // Example: Accessing a specific field from the response
//         let data = jsonResponse.data;
//         console.log(data);

//         // Do something with the data
//         setInfos(data);
//         console.log(infos);
//       })
//       .catch((error) => console.error("Error:", error));
//   }, []);

//   useEffect(() => {
//     if (!chartRef.current) return;

//     const ctx = chartRef.current.getContext("2d");

//     // Data for the bar chart
//     const labels = [
//       "2008",
//       "2009",
//       "2010",
//       "2011",
//       "2012",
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
//       "2023",
//     ];
//     const dataValues = [
//       //le pib par année de 2008 à 2023
//       7883.93, 8073.4, 8361.1, 8449.5, 8878.9, 9161.2, 9775.04, 10397.42,
//       11058.29, 11877.43, 12614.93, 13196.93, 13374.04, 14249.24, 14793.83,
//       15435.9,
//     ];
//     // [12, 19, 3, 5, 2, 45,23, 16, 59, 12]
//     const data = {
//       labels,
//       datasets: [
//         {
//           label: "Pib par année",
//           data: dataValues,
//           backgroundColor: [
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             "rgb(0,150,0)",
//             // "rgba(255, 99, 132, 0.2)",
//             // "rgba(54, 162, 235, 0.2)",
//             // "rgba(255, 206, 86, 0.2)",
//             // "rgba(75, 192, 192, 0.2)",
//             // "rgba(153, 102, 255, 0.2)",
//           ],
//           borderColor: [
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//             "rgb(0,190,0)",
//           ],
//           borderWidth: 1,
//         },
//       ],
//     };

//     const options = {
//       scales: {
//         x: {
//           title: {
//             display: true,
//             text: "Catégories",
//           },
//         },
//         y: {
//           beginAtZero: true,
//           title: {
//             display: true,
//             text: "Valeurs",
//           },
//         },
//       },
//       responsive: true,
//       plugins: {
//         legend: {
//           position: "top",
//         },
//         title: {
//           display: true,
//           text: "Produit intérieur brut(pib) du Sénégal [2008-2023]",
//         },
//       },
//     };

//     // Destroy the existing chart instance if it exists
//     if (chartInstanceRef.current) {
//       chartInstanceRef.current.destroy();
//     }

//     // Create new chart instance
//     chartInstanceRef.current = new Chart(ctx!, {
//       type: "bar",
//       data,
//       options,
//     });

//     // Cleanup function to destroy the chart instance when the component unmounts
//     return () => {
//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }
//     };
//   }, []);

//   return <canvas ref={chartRef} className="w-full h-96" />;
// };

// export default BarChart;

// "rgba(255, 99, 132, 1)",
// "rgba(54, 162, 235, 1)",
// "rgba(255, 206, 86, 1)",
// "rgba(75, 192, 192, 1)",
// "rgba(153, 102, 255, 1)",

"use client";
import React, { useEffect, useRef, useState } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const BarChart = () => {
  const [infos, setInfos] = useState<number[]>([]); // Updated type to match data array
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null); // Ref to store the chart instance

  // Fetch data from the API
  useEffect(() => {
    fetch(
      "/api/2.0/data?datasetId=idajti&timerange=2013-2023&région=KN.L1,KN.L2,KN.L3,KN.L4,KN.L5,KN.L6,KN.L7,KN.L8,KN.L9,KN.L10,KN.L11,KN.L12,KN.L13,KN.L14,KN.L15&sexe=KN.O3,KN.O4,KN.O5&indicateur=I1"
    )
      .then((response) => response.json()) // Parse the response as JSON
      .then((jsonResponse) => {
        console.log(jsonResponse);

        // Assuming the relevant data is in jsonResponse.data
        const data = jsonResponse.data.map((item: any) => item.value); // Adjust according to the structure
        setInfos(data); // Update the infos state
      })
      .catch((error) => console.error("Error:", error));
  }, []);

  // Update the chart when infos (fetched data) changes
  useEffect(() => {
    if (!chartRef.current || infos.length === 0) return; // Only proceed if data is available

    const ctx = chartRef.current.getContext("2d");

    const labels = [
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
      "2023",
    ]; // Adjust as per your dataset or API response

    const data = {
      labels,
      datasets: [
        {
          label: "Pib par année",
          data: infos, // Use fetched data instead of hardcoded values
          backgroundColor: Array(infos.length).fill("rgb(0,150,0)"),
          borderColor: Array(infos.length).fill("rgb(0,190,0)"),
          borderWidth: 1,
        },
      ],
    };

    const options = {
      scales: {
        x: {
          title: {
            display: true,
            text: "Années",
          },
        },
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Valeurs",
          },
        },
      },
      responsive: true,
      plugins: {
        legend: {
          position: "top",
        },
        title: {
          display: true,
          text: "Produit intérieur brut (PIB) du Sénégal [2013-2023]",
        },
      },
    };

    // Destroy the existing chart instance if it exists
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    // Create new chart instance
    chartInstanceRef.current = new Chart(ctx!, {
      type: "bar",
      data,
      options,
    });

    // Cleanup function to destroy the chart instance when the component unmounts or data changes
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [infos]); // Re-run the effect when infos changes

  return <canvas ref={chartRef} className="w-full h-96" />;
};

export default BarChart;
