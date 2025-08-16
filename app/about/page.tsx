// "use client";
// import { useState } from "react";
// import { Bar, Pie, Line } from "react-chartjs-2";
// import styles from "./About.module.css";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement
// );

// const About = () => {
//   const [selectedChart, setSelectedChart] = useState("Bar");

//   const chartData = {
//     labels: ["USA", "China", "Japan", "Germany", "India"],
//     datasets: [
//       {
//         label: "GDP in Trillions",
//         data: [23, 17, 5, 4, 3],
//         backgroundColor: [
//           "#4caf50",
//           "#2196f3",
//           "#ff9800",
//           "#e91e63",
//           "#9c27b0",
//         ],
//       },
//     ],
//   };

//   const renderChart = (type) => {
//     switch (type) {
//       case "Bar":
//         return <Bar data={chartData} options={{ responsive: true }} />;
//       case "Pie":
//         return <Pie data={chartData} options={{ responsive: true }} />;
//       case "Line":
//         return <Line data={chartData} options={{ responsive: true }} />;
//       default:
//         return <Bar data={chartData} options={{ responsive: true }} />;
//     }
//   };

//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>About World Economy Insights</h1>

//       {/* Text Section at the Top */}
//       <div className={styles.textSection}>
//         <p className={styles.description}>
//           World Economy Insights is a platform dedicated to delivering
//           comprehensive data and analysis on global economies.
//         </p>
//         <h2 className={styles.subtitle}>Our Mission</h2>
//         <p className={styles.text}>
//           Our mission is to make economic data accessible and actionable for
//           businesses, researchers, and individuals.
//         </p>
//         <h2 className={styles.subtitle}>What We Offer</h2>
//         <ul className={styles.list}>
//           <li>Real-time economic statistics across 200+ countries</li>
//           <li>GDP, Inflation, Unemployment, and Trade statistics</li>
//           <li>Interactive charts, graphs, and data visualization tools</li>
//         </ul>
//       </div>

//       {/* Chart Section with Sidebar and Large Chart */}
//       <div className={styles.chartContainer}>
//         <div className={styles.sidebar}>
//           <h2>Quick Stats</h2>
//           <div className={styles.smallCharts}>
//             <div
//               onClick={() => setSelectedChart("Bar")}
//               className={styles.chartBox}
//             >
//               <Bar data={chartData} options={{ responsive: true }} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Pie")}
//               className={styles.chartBox}
//             >
//               <Pie data={chartData} options={{ responsive: true }} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Line")}
//               className={styles.chartBox}
//             >
//               <Line data={chartData} options={{ responsive: true }} />
//             </div>
//           </div>
//         </div>

//         <div className={styles.largeChart}>
//           <h2>Detailed View</h2>
//           {renderChart(selectedChart)}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;

//pages/about.js
// "use client";
// import { useState } from "react";
// import { Bar, Pie, Line, Doughnut, Radar } from "react-chartjs-2";
// import styles from "./About.module.css";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement,
//   RadialLinearScale,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement,
//   RadialLinearScale
// );

// const About = () => {
//   const [selectedChart, setSelectedChart] = useState("Bar");

//   const chartData = {
//     labels: ["USA", "China", "Japan", "Germany", "India"],
//     datasets: [
//       {
//         label: "GDP in Trillions",
//         data: [23, 17, 5, 4, 3],
//         backgroundColor: [
//           "#4caf50",
//           "#2196f3",
//           "#ff9800",
//           "#e91e63",
//           "#9c27b0",
//         ],
//       },
//     ],
//   };

//   const renderChart = (type) => {
//     switch (type) {
//       case "Bar":
//         return <Bar data={chartData} options={{ responsive: true }} />;
//       case "Pie":
//         return <Pie data={chartData} options={{ responsive: true }} />;
//       case "Line":
//         return <Line data={chartData} options={{ responsive: true }} />;
//       case "Doughnut":
//         return <Doughnut data={chartData} options={{ responsive: true }} />;
//       case "Radar":
//         return <Radar data={chartData} options={{ responsive: true }} />;
//       default:
//         return <Bar data={chartData} options={{ responsive: true }} />;
//     }
//   };

//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>About World Economy Insights</h1>

//       {/* Text Section at the Top */}
//       <div className={styles.textSection}>
//         <p className={styles.description}>
//           World Economy Insights is a platform dedicated to delivering
//           comprehensive data and analysis on global economies.
//         </p>
//         <h2 className={styles.subtitle}>Our Mission</h2>
//         <p className={styles.text}>
//           Our mission is to make economic data accessible and actionable for
//           businesses, researchers, and individuals.
//         </p>
//         <h2 className={styles.subtitle}>What We Offer</h2>
//         <ul className={styles.list}>
//           <li>Real-time economic statistics across 200+ countries</li>
//           <li>GDP, Inflation, Unemployment, and Trade statistics</li>
//           <li>Interactive charts, graphs, and data visualization tools</li>
//         </ul>
//       </div>

//       {/* Chart Section with Sidebar and Large Chart */}
//       <div className={styles.chartContainer}>
//         <div className={styles.sidebar}>
//           <h2>Quick Stats</h2>
//           <div className={styles.smallCharts}>
//             <div
//               onClick={() => setSelectedChart("Bar")}
//               className={styles.chartBox}
//             >
//               <Bar
//                 data={chartData}
//                 options={{ responsive: true }}
//                 height={100}
//                 width={100}
//               />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Pie")}
//               className={styles.chartBox}
//             >
//               <Pie
//                 data={chartData}
//                 options={{ responsive: true }}
//                 height={100}
//                 width={100}
//               />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Line")}
//               className={styles.chartBox}
//             >
//               <Line
//                 data={chartData}
//                 options={{ responsive: true }}
//                 height={100}
//                 width={100}
//               />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Doughnut")}
//               className={styles.chartBox}
//             >
//               <Doughnut
//                 data={chartData}
//                 options={{ responsive: true }}
//                 height={100}
//                 width={100}
//               />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Radar")}
//               className={styles.chartBox}
//             >
//               <Radar
//                 data={chartData}
//                 options={{ responsive: true }}
//                 height={100}
//                 width={100}
//               />
//             </div>
//           </div>
//         </div>

//         <div className={styles.largeChart}>
//           <h2>Detailed View</h2>
//           {renderChart(selectedChart)}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;

// pages/about.js

// pages/about.tsx DYNAMIC DATA ADDED
// "use client";
// import { useState } from "react";
// import SearchBar from "../components/search-about/SearchBar";
// import styles from "./about.module.css";

// // Define interfaces for types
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

// const About: React.FC = () => {
//   const [searchResult, setSearchResult] = useState<{
//     country: Country;
//     indicatorData: IndicatorData | null;
//   } | null>(null);

//   return (
//     <div className={styles.container}>
//       <h1>About World Economy Insights</h1>
//       <SearchBar onSearch={setSearchResult} />
//       {searchResult && (
//         <div className={styles.result}>
//           <h2>{searchResult.country.name}</h2>
//           <p>Indicator: {searchResult.indicatorData?.indicator.value}</p>
//           <p>Year: {searchResult.indicatorData?.date}</p>
//           <p>
//             Value:{" "}
//             {searchResult.indicatorData?.value !== null
//               ? searchResult.indicatorData.value
//               : "No data available"}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default About;

// pages/about.tsx
// "use client";

// import { useState } from "react";
// import SearchBar from "./../components/search-about/SearchBar";
// import styles from "./about.module.css";

// // Define interfaces for types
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

// const About: React.FC = () => {
//   const [searchResult, setSearchResult] = useState<{
//     country: Country;
//     indicatorData: IndicatorData | null;
//   } | null>(null);

//   return (
//     <div className={styles.container}>
//       <h1>About World Economy Insights</h1>
//       <SearchBar onSearch={setSearchResult} />
//       {searchResult && (
//         <div className={styles.result}>
//           <h2>{searchResult.country.name}</h2>
//           <p>Indicator: {searchResult.indicatorData?.indicator.value}</p>
//           <p>Year: {searchResult.indicatorData?.date}</p>
//           <p>
//             Value:{" "}
//             {searchResult.indicatorData?.value !== undefined &&
//             searchResult.indicatorData?.value !== null
//               ? searchResult.indicatorData.value
//               : "No data available"}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default About;

/* Value:{" "}
            {searchResult.indicatorData?.value !== null
              ? searchResult.indicatorData.value
              : "No data available"} */

// "use client";
// import { useState } from "react";
// import {
//   Bar,
//   Pie,
//   Line,
//   Doughnut,
//   Radar,
//   PolarArea,
//   Bubble,
//   Scatter,
// } from "react-chartjs-2";
// import styles from "./About.module.css";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement,
//   RadialLinearScale,
//   Filler,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement,
//   RadialLinearScale,
//   Filler
// );

// const About = () => {
//   const [selectedChart, setSelectedChart] = useState("Bar");

//   const chartData = {
//     labels: ["USA", "China", "Japan", "Germany", "India"],
//     datasets: [
//       {
//         label: "GDP in Trillions",
//         data: [23, 17, 5, 4, 3],
//         backgroundColor: [
//           "#4caf50",
//           "#2196f3",
//           "#ff9800",
//           "#e91e63",
//           "#9c27b0",
//         ],
//       },
//     ],
//   };

//   const bubbleData = {
//     datasets: [
//       {
//         label: "Country Bubbles",
//         data: [
//           { x: 20, y: 30, r: 15 },
//           { x: 40, y: 10, r: 10 },
//           { x: 25, y: 45, r: 20 },
//         ],
//         backgroundColor: "#ff6384",
//       },
//     ],
//   };

//   const scatterData = {
//     datasets: [
//       {
//         label: "Country Scatter",
//         data: [
//           { x: 5, y: 12 },
//           { x: 10, y: 15 },
//           { x: 15, y: 18 },
//           { x: 20, y: 24 },
//           { x: 25, y: 28 },
//         ],
//         backgroundColor: "#36a2eb",
//       },
//     ],
//   };

//   const renderChart = (type) => {
//     switch (type) {
//       case "Bar":
//         return <Bar data={chartData} options={{ responsive: true }} />;
//       case "Pie":
//         return <Pie data={chartData} options={{ responsive: true }} />;
//       case "Line":
//         return <Line data={chartData} options={{ responsive: true }} />;
//       case "Doughnut":
//         return <Doughnut data={chartData} options={{ responsive: true }} />;
//       case "Radar":
//         return <Radar data={chartData} options={{ responsive: true }} />;
//       case "PolarArea":
//         return <PolarArea data={chartData} options={{ responsive: true }} />;
//       case "Bubble":
//         return <Bubble data={bubbleData} options={{ responsive: true }} />;
//       case "Scatter":
//         return <Scatter data={scatterData} options={{ responsive: true }} />;
//       default:
//         return <Bar data={chartData} options={{ responsive: true }} />;
//     }
//   };

//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>About World Economy Insights</h1>

//       {/* Text Section at the Top */}
//       <div className={styles.textSection}>
//         <p className={styles.description}>
//           World Economy Insights is a platform dedicated to delivering
//           comprehensive data and analysis on global economies.
//         </p>
//         <h2 className={styles.subtitle}>Our Mission</h2>
//         <p className={styles.text}>
//           Our mission is to make economic data accessible and actionable for
//           businesses, researchers, and individuals.
//         </p>
//         <h2 className={styles.subtitle}>What We Offer</h2>
//         <ul className={styles.list}>
//           <li>Real-time economic statistics across 200+ countries</li>
//           <li>GDP, Inflation, Unemployment, and Trade statistics</li>
//           <li>Interactive charts, graphs, and data visualization tools</li>
//         </ul>
//       </div>

//       {/* Chart Section with Sidebar and Large Chart */}
//       <div className={styles.chartContainer}>
//         <div className={styles.sidebar}>
//           <h2>Quick Stats</h2>
//           <div className={styles.smallCharts}>
//             <div
//               onClick={() => setSelectedChart("Bar")}
//               className={styles.chartBox}
//             >
//               <Bar data={chartData} height={80} width={80} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Pie")}
//               className={styles.chartBox}
//             >
//               <Pie data={chartData} height={80} width={80} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Line")}
//               className={styles.chartBox}
//             >
//               <Line data={chartData} height={80} width={80} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Doughnut")}
//               className={styles.chartBox}
//             >
//               <Doughnut data={chartData} height={80} width={80} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Radar")}
//               className={styles.chartBox}
//             >
//               <Radar data={chartData} height={80} width={80} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("PolarArea")}
//               className={styles.chartBox}
//             >
//               <PolarArea data={chartData} height={80} width={80} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Bubble")}
//               className={styles.chartBox}
//             >
//               <Bubble data={bubbleData} height={80} width={80} />
//             </div>
//             <div
//               onClick={() => setSelectedChart("Scatter")}
//               className={styles.chartBox}
//             >
//               <Scatter data={scatterData} height={80} width={80} />
//             </div>
//           </div>
//         </div>

//         <div className={styles.largeChart}>
//           <h2>Detailed View</h2>
//           {renderChart(selectedChart)}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;

// "use client";
// import { Bar, Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   PointElement,
//   LineElement,
// } from "chart.js";
// import styles from "./about.module.css";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   PointElement,
//   LineElement
// );

// const About = () => {
//   // Bar chart data: Global GDP growth comparison
//   const gdpData = {
//     labels: ["USA", "China", "Germany", "India", "Brazil", "UK", "France"],
//     datasets: [
//       {
//         label: "GDP Growth (%)",
//         data: [2.3, 6.1, 1.2, 5.0, 1.1, 1.5, 1.3],
//         backgroundColor: "rgba(54, 162, 235, 0.6)",
//         borderColor: "rgba(54, 162, 235, 1)",
//         borderWidth: 1,
//       },
//     ],
//   };

//   // Line chart data: Example of tech app revenue growth over the years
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

//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>About Our Passion</h1>

//       <div className={styles.section}>
//         <h2>Finance & World Economies</h2>
//         <p>
//           We are deeply invested in understanding the intricate details of
//           global finance. Our mission is to explore and analyze financial
//           aggregates that impact nations' economic growth. Below is a chart
//           illustrating the GDP growth of various leading countries:
//         </p>
//         <div className={styles.chartContainer}>
//           <Bar data={gdpData} />
//         </div>
//       </div>

//       <div className={styles.section}>
//         <h2>Building Technical Applications</h2>
//         <p>
//           We also take pride in our ability to build state-of-the-art technical
//           applications, particularly in finance. Our technical solutions aim to
//           simplify complex financial data into intuitive, user-friendly
//           interfaces. Here's a chart that represents the growth of app revenues
//           over the past few years:
//         </p>
//         <div className={styles.chartContainer}>
//           <Line data={techAppData} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;

"use client";
import { useState, useEffect } from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
} from "chart.js";
import styles from "./about.module.css";
import Link from "next/link";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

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

const About = () => {
  // Example Data for Global Economy (GDP Growth)
  const gdpData = {
    labels: ["USA", "China", "Germany", "India", "Brazil", "UK", "France"],
    datasets: [
      {
        label: "GDP Growth (%)",
        data: [2.3, 6.1, 1.2, 5.0, 1.1, 1.5, 1.3],
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Example Data for Tech App Revenue Growth
  const techAppData = {
    labels: ["2018", "2019", "2020", "2021", "2022"],
    datasets: [
      {
        label: "App Revenue (Million $)",
        data: [500, 750, 900, 1200, 1500],
        backgroundColor: "rgba(75, 192, 192, 0.4)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  return (
    <div>
      <Header />
      <div className={styles.container}>
        {/* Intro Section */}
        <h1 className={styles.title}>
          Welcome to the Finance & Economy Data Hub
        </h1>
        <p className={styles.description}>
          Discover the latest trends, crucial aggregates, and insights into
          global finance and economy. Below you’ll find charts that display data
          on GDP growth, financial markets, and app development, all designed to
          help you make informed decisions.
        </p>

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
          <h2>Global GDP Growth (by Country)</h2>
          <p>
            Explore how the world’s largest economies have grown over the years.
            GDP is the most important indicator of economic health, representing
            the total value of goods and services produced.
          </p>
          <div className={styles.chartContainer}>
            <Bar data={gdpData} />
          </div>
        </div>

        {/* Section 2: Stock Market Performance */}
        <div id="stock-market-section" className={styles.section}>
          <h2>Stock Market Performance</h2>
          <p>
            Track the performance of global stock markets with real-time data on
            major stock indices and company shares. Stock market trends can give
            valuable insights into the economic outlook and financial health of
            countries.
          </p>

          <button className={styles.button}>
            <Link href="/">See Live Data</Link>
          </button>
        </div>

        {/* Section 3: App Revenue Growth */}
        <div id="app-growth-section" className={styles.section}>
          <h2>Tech App Revenue Growth (2018-2022)</h2>
          <p>
            The digital economy is rapidly expanding, with app development
            leading the charge. Below is a chart showing the annual revenue
            growth of tech apps from 2018 to 2022. Stay updated on the future of
            tech and innovation!
          </p>
          <div className={styles.chartContainer}>
            <Line data={techAppData} />
          </div>
        </div>

        {/* Footer */}
      </div>
      <Footer />
    </div>
  );
};

export default About;
