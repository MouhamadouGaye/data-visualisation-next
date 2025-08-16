// import React, { useEffect, useRef } from "react";
// import { Chart, registerables } from "chart.js";

// Chart.register(...registerables);

// const PieChart: React.FC = () => {
//   const chartRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     if (!chartRef.current) return;

//     const ctx = chartRef.current.getContext("2d");
//     const data = {
//       labels: ["Secteur A", "Secteur B", "Secteur C", "Secteur D"],
//       datasets: [
//         {
//           label: "Répartition des secteurs",
//           data: [25, 35, 15, 25],
//           backgroundColor: [
//             "rgba(255, 99, 132, 0.2)",
//             "rgba(54, 162, 235, 0.2)",
//             "rgba(255, 206, 86, 0.2)",
//             "rgba(75, 192, 192, 0.2)",
//           ],
//           borderColor: [
//             "rgba(255, 99, 132, 1)",
//             "rgba(54, 162, 235, 1)",
//             "rgba(255, 206, 86, 1)",
//             "rgba(75, 192, 192, 1)",
//           ],
//           borderWidth: 1,
//         },
//       ],
//     };

//     new Chart(ctx!, {
//       type: "pie",
//       data: data,
//       options: {
//         responsive: true,
//         plugins: {
//           legend: {
//             position: "top",
//           },
//           title: {
//             display: true,
//             text: "Graphique à Secteur",
//           },
//         },
//       },
//     });
//   }, []);

//   return <canvas ref={chartRef} className="w-full h-64"></canvas>;
// };

// export default PieChart;
// "use client"; // This marks the file as a Client Component

// import React, { useEffect, useRef } from "react";
// import { Chart, registerables } from "chart.js";

// Chart.register(...registerables);

// const PieChart: React.FC = () => {
//   const chartRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     if (!chartRef.current) return;

//     const ctx = chartRef.current.getContext("2d");
//     const data = {
//       labels: ["Secteur A", "Secteur B", "Secteur C", "Secteur D"],
//       datasets: [
//         {
//           label: "Répartition des secteurs",
//           data: [25, 35, 15, 25],
//           backgroundColor: [
//             "rgba(255, 99, 132, 0.2)",
//             "rgba(54, 162, 235, 0.2)",
//             "rgba(255, 206, 86, 0.2)",
//             "rgba(75, 192, 192, 0.2)",
//           ],
//           borderColor: [
//             "rgba(255, 99, 132, 1)",
//             "rgba(54, 162, 235, 1)",
//             "rgba(255, 206, 86, 1)",
//             "rgba(75, 192, 192, 1)",
//           ],
//           borderWidth: 1,
//         },
//       ],
//     };

//     new Chart(ctx!, {
//       type: "pie",
//       data: data,
//       options: {
//         responsive: true,
//         plugins: {
//           legend: {
//             position: "top",
//           },
//           title: {
//             display: true,
//             text: "Graphique à Secteur",
//           },
//         },
//       },
//     });
//   }, []);

//   return <canvas ref={chartRef} className="w-full h-64"></canvas>;
// };

// export default PieChart;

"use client"; // Marks this as a client component

import React, { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const PieChart = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null); // Ref to store the chart instance

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext("2d");

    // Data for the pie chart
    const data = {
      labels: ["Secteur A", "Secteur B", "Secteur C", "Secteur D"],
      datasets: [
        {
          label: "Répartition des secteurs",
          data: [25, 35, 15, 25],
          backgroundColor: [
            "rgba(255, 99, 132, 0.2)",
            "rgba(54, 162, 235, 0.2)",
            "rgba(255, 206, 86, 0.2)",
            "rgba(75, 192, 192, 0.2)",
          ],
          borderColor: [
            "rgba(255, 99, 132, 1)",
            "rgba(54, 162, 235, 1)",
            "rgba(255, 206, 86, 1)",
            "rgba(75, 192, 192, 1)",
          ],
          borderWidth: 1,
        },
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: "top",
        },
        title: {
          display: true,
          text: "Graphique à Secteur",
        },
      },
    };

    // Destroy previous chart instance if it exists
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    // Create new chart instance
    chartInstanceRef.current = new Chart(ctx!, {
      type: "pie",
      data,
      options,
    });

    // Cleanup function to destroy the chart instance when the component unmounts
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, []);

  return <canvas ref={chartRef} className="w-full h-64 bg-black" />;
};

export default PieChart;
