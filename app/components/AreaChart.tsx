// "use client";

// import React, { useEffect, useRef } from "react";
// import { Chart, registerables } from "chart.js";

// Chart.register(...registerables);

// const AreaChart = () => {
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   useEffect(() => {
//     if (!chartRef.current) return;

//     const ctx = chartRef.current.getContext("2d");

//     const data = {
//       labels: ["January", "February", "March", "April", "May"],
//       datasets: [
//         {
//           label: "Area Data",
//           data: [10, 20, 15, 25, 30],
//           fill: true,
//           backgroundColor: "rgba(75, 192, 192, 0.2)",
//           borderColor: "rgba(75, 192, 192, 1)"
//         },
//       ],
//     };

//     const options = {
//       responsive: true,
//       plugins: {
//         legend: {
//           position: "top",
//         },
//         title: {
//           display: true,
//           text: "Area Chart Example",
//         },
//       },
//     };

//     if (chartInstanceRef.current) {
//       chartInstanceRef.current.destroy();
//     }

//     chartInstanceRef.current = new Chart(ctx!, {
//       type: "line",
//       data,
//       options,
//     });

//     return () => {
//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }
//     };
//   }, []);

//   return <canvas ref={chartRef} className="w-full h-64" />;
// };

// export default AreaChart;

// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { Chart, registerables } from "chart.js";

// // Dummy API response from https://dummyjson.com/products

// Chart.register(...registerables);

// // Define the expected structure of your chart data
// interface ChartData {
//   labels: string[];
//   datasets: {
//     label: string;
//     data: number[];
//     fill: boolean;
//     backgroundColor: string;
//     borderColor: string;
//   }[];
// }

// const AreaChart = () => {
//   const chartRef = useRef<HTMLCanvasElement>(null);
//   const chartInstanceRef = useRef<Chart | null>(null);

//   // Initialize state with correct structure
//   const [chartData, setChartData] = useState<ChartData>({
//     labels: [], // Empty initially, will be populated with API data
//     datasets: [], // Empty initially, will be populated with API data
//   });

//   useEffect(() => {
//     // Fetch data from dummy API
//     const fetchChartData = async () => {
//       try {
//         // Replace with your real API endpoint
//         const response = await fetch("https://dummyjson.com/products");
//         const result = await response.json();
//         console.log(result)
//         result.products.map(product => product.rating)

//         // Check if 'result' has 'labels' and 'data'
//         if (result.labels && result.data) {
//           // Update the state with fetched data
//           setChartData({
//             labels: result.labels,
//             datasets: [
//               {
//                 label:result.products.map(product => product.rating),
//                 data:result.products.map(product => product.id),
//                 fill: true,
//                 backgroundColor: "rgba(75, 192, 192, 0.2)",
//                 borderColor: "rgba(75, 192, 192, 1)",
//               },
//             ],
//           });
//         }
//       } catch (error) {
//         console.error("Error fetching chart data:", error);
//       }
//     };

//     fetchChartData();
//   }, []); // Empty dependency array to run once on component mount

//   useEffect(() => {
//     if (!chartRef.current) return;

//     const ctx = chartRef.current.getContext("2d");

//     const options = {
//       responsive: true,
//       plugins: {
//         legend: {
//           position: "top",
//         },
//         title: {
//           display: true,
//           text: "Area Chart Example",
//         },
//       },
//     };

//     // Destroy the existing chart instance if it exists before creating a new one
//     if (chartInstanceRef.current) {
//       chartInstanceRef.current.destroy();
//     }

//     // Create a new chart instance using the fetched data
//     if (chartData.labels.length > 0) {
//       chartInstanceRef.current = new Chart(ctx!, {
//         type: "line",
//         data: chartData,
//         options,
//       });
//     }

//     // Cleanup function to destroy the chart when the component unmounts
//     return () => {
//       if (chartInstanceRef.current) {
//         chartInstanceRef.current.destroy();
//       }
//     };
//   }, [chartData]); // Re-run when chartData is updated

//   return <canvas ref={chartRef} className="w-full h-64" />;
// };

// export default AreaChart;

"use client";

import React, { useEffect, useRef, useState } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

// Define the expected structure of your chart data
interface Product {
  id: number;
  rating: number;
}

type Options = {
  responsive: boolean;
  plugins: {
    legend: {
      position: string;
    };
    title: {
      display: boolean;
      text: string;
    };
  };
  scales: {
    x: {
      title: {
        display: boolean;
        text: string;
      };
    };
    y: {
      title: {
        display: boolean;
        text: string;
      };
      beginAtZero: boolean;
      max: number;
    };
  };
};

const AreaChart = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  // Initialize state with correct structure
  const [chartData, setChartData] = useState({
    labels: [] as number[], // Product IDs for the x-axis
    datasets: [
      {
        label: "Product Ratings",
        data: [] as number[], // Ratings for the y-axis
        fill: true,
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
      },
    ],
  });

  useEffect(() => {
    // Fetch data from the dummy API
    const fetchChartData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const result = await response.json();
        // console.log(result)@

        // Extract 'id' and 'rating' from the products
        const ids = result.products.map((product: Product) => product.id);
        const ratings = result.products.map(
          (product: Product) => product.rating
        );

        // Update the chartData state with the fetched ids and ratings
        setChartData({
          labels: ids, // Product IDs for the x-axis
          datasets: [
            {
              label: "Product Ratings",
              data: ratings, // Ratings for the y-axis
              fill: true,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderColor: "rgba(255, 255, 255, 0.74)",
              // borderColor: "rgba(75, 192, 192, 1)",
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching chart data:", error);
      }
    };

    fetchChartData();
  }, []); // Empty dependency array to run once on component mount

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext("2d");

    const options: Options = {
      responsive: true,
      plugins: {
        legend: {
          position: "top",
        },
        title: {
          display: true,
          text: "Product Ratings by ID",
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Product ID", // X-axis label
          },
        },
        y: {
          title: {
            display: true,
            text: "Rating", // Y-axis label
          },
          beginAtZero: true, // Start y-axis at 0
          max: 5, // Maximum rating is 5
        },
      },
    };

    // Destroy the existing chart instance if it exists before creating a new one
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    // Create a new chart instance using the fetched data
    if (chartData.labels.length > 0) {
      chartInstanceRef.current = new Chart(ctx!, {
        type: "line", // Area chart
        data: chartData,
        options,
      });
    }

    // Cleanup function to destroy the chart when the component unmounts
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [chartData]); // Re-run when chartData is updated

  return <canvas ref={chartRef} className="w-full h-64" />;
};

export default AreaChart;
