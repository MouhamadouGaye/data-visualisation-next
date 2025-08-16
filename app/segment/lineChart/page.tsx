// "use client";
// import LineChart from "@/app/components/LineChart";
// import "../barChart/page.css";
// import "./page.css";
// import React, { useEffect, useState } from "react";
// import Header from "@/app/components/header/Header";

// const page = () => {
//   const [countryDigit, setCountryDigit] = useState();

//   async function fetchGDPData() {
//     const url =
//       "https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&date=2008:2023&per_page=20000";
//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       console.log(data);
//       setCountryDigit(data[0]);
//       console.log(countryDigit);
//       return data;
//     } catch (error) {
//       console.error("Error fetching GDP data:", error);
//     }
//   }
//   useEffect(() => {
//     fetchGDPData();
//   }, []);
//   return (
//     <div>
//       <Header />
//       <div>
//         <h1 className="title">
//           L'importation du Sénégal dans la prériode 2017-2023
//         </h1>
//         <div className="bar-chart">
//           <div className="comment">
//             <p>
//               Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste
//               molestiae voluptate accusantium ad, autem eum quis. Dicta fugiat
//               nihil ex aperiam, velit, corrupti aliquid eaque hic molestias
//               voluptatem adipisci, ullam veniam quasi ab inventore cupiditate
//               incidunt sapiente esse perferendis delectus modi veritatis!
//               Architecto eveniet adipisci dignissimos reprehenderit officia,
//               temporibus quas corrupti natus nulla nihil. Enim excepturi,
//               mollitia dolorem praesentium quo optio sed doloribus! Eveniet
//               neque quo recusandae hic culpa asperiores? Lorem ipsum dolor sit
//               amet consectetur adipisicing elit. Autem totam assumenda eligendi
//               reiciendis numquam excepturi suscipit sint deserunt ipsam. Rerum
//               minus vero at doloribus omnis dignissimos, temporibus debitis
//               nostrum, quam velit, earum iste. Ipsam perspiciatis animi pariatur
//               sapiente voluptas assumenda nostrum, error beatae explicabo
//               voluptates asperiores. Facilis tempora consequuntur magnam
//               incidunt quod libero velit nobis rem voluptatibus minima fugit
//               nisi aliquam
//             </p>
//           </div>
//           <div className="comment linechart-div">
//             <LineChart />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default page;

// "use client";
// import "../barChart/page.css";
// import "./page.css";
// import React, { useEffect, useState } from "react";
// import Header from "@/app/components/header/Header";
// import { Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   LineElement,
//   CategoryScale, // Register CategoryScale for x-axis
//   LinearScale, // Register LinearScale for y-axis
//   PointElement,
//   Tooltip,
//   Legend,
//   Title,
// } from "chart.js";

// // Register Chart.js components
// ChartJS.register(
//   LineElement,
//   CategoryScale, // Register the missing CategoryScale
//   LinearScale,
//   PointElement,
//   Tooltip,
//   Legend,
//   Title
// );

// const Page = () => {
//   const [countryData, setCountryData] = useState<any[]>([]); // Stores the fetched GDP data
//   const [selectedCountry, setSelectedCountry] = useState<string>("USA"); // Default country selection
//   const [filteredGDPData, setFilteredGDPData] = useState<number[]>([]); // Stores the GDP data for the selected country
//   const [uniqueCountries, setUniqueCountries] = useState<any[]>([]); // Stores the unique list of countries

//  // Function to fetch GDP data from the API
//   async function fetchGDPData() {
//     const url =
//       "https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&date=2008:2023&per_page=20000";
//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       console.log(data[1]); // The GDP data for all countries is in data[1]
//       setCountryData(data[1]); // Store the GDP data
//     } catch (error) {
//       console.error("Error fetching GDP data:", error);
//     }
//   }

//   useEffect(() => {
//     fetchGDPData();
//   }, [countryData]);

//   // Filter the GDP data for the selected country
//   useEffect(() => {
//     if (countryData.length > 0) {
//       const countryGDP = countryData.filter(
//         (item) => item.country.value === selectedCountry
//       );

//       if (countryGDP.length > 0) {
//         const gdpValues = countryGDP.map((item) => item.value); // Extract GDP values
//         setFilteredGDPData(gdpValues);
//       }
//     }
//   }, [selectedCountry, countryData]);

//   const chartData = {
//     labels: [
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
//     ],
//     datasets: [
//       {
//         label: "GDP in billions USD",
//         data: filteredGDPData, // Use the passed data here
//         backgroundColor: "rgba(54, 162, 235, 0.6)",
//         borderColor: "rgba(54, 162, 235, 1)",
//         borderWidth: 1,
//       },
//     ],
//   };

//   return (
//     <div>
//       <Header />
//       <div>
//         <h1 className="title">GDP Data from 2008-2023</h1>

//         {/* Dropdown for selecting a country */}
//         <div>
//           <label htmlFor="country-select">Select a Country: </label>
//           <select
//             id="country-select"
//             value={selectedCountry}
//             onChange={(e) => setSelectedCountry(e.target.value)}
//           >
//             {/* You can dynamically generate this list based on the countries in your dataset */}
//             {countryData.map((country) => (
//               <option key={country.country.id} value={country.country.value}>
//                 {country.country.value}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="bar-chart">
//           <div className="comment">
//             <p>
//               Select a country from the dropdown to view its GDP data for the
//               years 2008-2023.
//             </p>
//           </div>

//           <div className="comment linechart-div">
//             {/* Pass filteredGDPData to the LineChart component */}
//             {/* <LineChart data={filteredGDPData} /> */}
//             <Line data={chartData} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Page;

// "use client";
// import "../barChart/page.css";
// import "./page.css";
// import React, { useEffect, useState } from "react";
// import Header from "@/app/components/header/Header";
// import { Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   LineElement,
//   CategoryScale, // Register CategoryScale for x-axis
//   LinearScale, // Register LinearScale for y-axis
//   PointElement,
//   Tooltip,
//   Legend,
//   Title,
// } from "chart.js";

// // Register Chart.js components
// ChartJS.register(
//   LineElement,
//   CategoryScale, // Register the missing CategoryScale
//   LinearScale,
//   PointElement,
//   Tooltip,
//   Legend,
//   Title
// );

// const Page = () => {
//   const [countryData, setCountryData] = useState<any[]>([]); // Stores the fetched GDP data
//   const [selectedCountry, setSelectedCountry] = useState<string>("USA"); // Default country selection
//   const [filteredGDPData, setFilteredGDPData] = useState<number[]>([]); // Stores the GDP data for the selected country
//   const [uniqueCountries, setUniqueCountries] = useState<any[]>([]); // Stores the unique list of countries

//   // Function to fetch GDP data from the API
//   async function fetchGDPData() {
//     const url =
//       "https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&date=2008:2023&per_page=20000";
//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       console.log(data[1]); // The GDP data for all countries is in data[1]
//       setCountryData(data[1]); // Store the GDP data

//       // Extract unique countries by creating a Set of country names
//       const countries = Array.from(
//         new Set(data[1].map((item) => item.country.value))
//       );
//       setUniqueCountries(countries); // Store the unique countries
//     } catch (error) {
//       console.error("Error fetching GDP data:", error);
//     }
//   }

//   useEffect(() => {
//     fetchGDPData();
//   }, []);

//   // Filter the GDP data for the selected country
//   useEffect(() => {
//     if (countryData.length > 0) {
//       const countryGDP = countryData.filter(
//         (item) => item.country.value === selectedCountry
//       );

//       if (countryGDP.length > 0) {
//         const gdpValues = countryGDP.map((item) => item.value); // Extract GDP values
//         setFilteredGDPData(gdpValues);
//       }
//     }
//   }, [selectedCountry, countryData]);

//   const chartData = {
//     labels: [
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
//     ],
//     datasets: [
//       {
//         label: "GDP in billions USD",
//         data: filteredGDPData, // Use the passed data here
//         backgroundColor: "rgba(54, 162, 235, 0.6)",
//         borderColor: "rgba(54, 162, 235, 1)",
//         borderWidth: 1,
//       },
//     ],
//   };

//   return (
//     <div>
//       <Header />
//       <div className="researchContainer">
//         <h1 className="title">GDP Data from 2008-2023</h1>

//         {/* Dropdown for selecting a country */}
//         <div className="selectCountry">
//           <label htmlFor="country-select">Select a Country: </label>
//           <select
//             id="country-select"
//             value={selectedCountry}
//             onChange={(e) => setSelectedCountry(e.target.value)}
//           >
//             {/* Generate dropdown options based on unique countries */}
//             {uniqueCountries.map((country, index) => (
//               <option key={index} value={country}>
//                 {country}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="bar-chart">
//           <div className="comment">
//             <p>
//               Select a country from the dropdown to view its GDP data for the
//               years 2008-2023.
//             </p>
//           </div>

//           <div className="comment linechart-div">
//             {/* Pass filteredGDPData to the LineChart component */}
//             <Line data={chartData} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Page;

// Import necessary modules and packages

"use client";
import "../barChart/page.css";
import "./page.css";
import React, { useEffect, useState } from "react";
import Header from "@/app/components/header/Header";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale, // Register CategoryScale for x-axis
  LinearScale, // Register LinearScale for y-axis
  PointElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  LineElement,
  CategoryScale, // Register the missing CategoryScale
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title
);

// Function to fetch exchange rates
async function fetchExchangeRates() {
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD"); // API endpoint for exchange rates
    const data = await response.json();
    return data.rates; // Return exchange rates in relation to USD
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    return null;
  }
}

const Page = () => {
  const [countryData, setCountryData] = useState<any[]>([]); // Stores the fetched GDP data
  const [selectedCountry, setSelectedCountry] = useState<string>("USA"); // Default country selection
  const [filteredGDPData, setFilteredGDPData] = useState<number[]>([]); // Stores the GDP data for the selected country
  const [uniqueCountries, setUniqueCountries] = useState<any[]>([]); // Stores the unique list of countries
  const [exchangeRates, setExchangeRates] = useState<any>(null); // Stores exchange rates

  // Function to fetch GDP data and exchange rates
  async function fetchGDPData() {
    try {
      const response = await fetch(
        "https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&date=2008:2023&per_page=20000"
      );
      const data = await response.json();
      console.log(data[1]); // The GDP data for all countries is in data[1]
      setCountryData(data[1]); // Store the GDP data

      // Extract unique countries by creating a Set of country names
      const countries = Array.from(
        new Set(
          data[1].map((item) => (item.country.value ? item.country.value : ""))
        )
      );
      setUniqueCountries(countries); // Store the unique countries
    } catch (error) {
      console.error("Error fetching GDP data:", error);
    }
  }

  // Fetch exchange rates when the component mounts
  useEffect(() => {
    async function getExchangeRates() {
      const rates = await fetchExchangeRates();
      setExchangeRates(rates);
    }
    getExchangeRates();
    fetchGDPData();
  }, []);

  // Convert GDP values to USD using exchange rates
  const convertToUSD = (value: number, currencyCode: string) => {
    if (exchangeRates && currencyCode in exchangeRates) {
      return value / exchangeRates[currencyCode]; // Convert using exchange rate
    }
    return value; // Return original value if exchange rate is not found
  };

  // Filter and convert the GDP data for the selected country
  useEffect(() => {
    if (countryData.length > 0 && exchangeRates) {
      const countryGDP = countryData.filter(
        (item) => item.country.value === selectedCountry
      );

      if (countryGDP.length > 0) {
        const gdpValues = countryGDP.map((item) => {
          // Assuming each item contains a "currencyCode" field
          // If there's no currency code in the dataset, you'll need to find the code for each country manually
          const currencyCode = "USD"; // Replace this with actual country currency mapping
          return convertToUSD(item.value, currencyCode); // Convert to USD
        });

        setFilteredGDPData(gdpValues);
      }
    }
  }, [selectedCountry, countryData, exchangeRates]);

  const chartData = {
    labels: [
      "2008",
      "2009",
      "2010",
      "2011",
      "2012",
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
    ],
    datasets: [
      {
        label: "GDP in billions USD",
        data: filteredGDPData, // Use the converted data here
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div>
      <Header />
      <div>
        <h1 className="title">GDP Data from 2008-2023</h1>

        {/* Dropdown for selecting a country */}
        <div>
          <label htmlFor="country-select">Select a Country: </label>
          <select
            id="country-select"
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            {uniqueCountries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div className="bar-chart">
          <div className="comment">
            <p>
              Select a country from the dropdown to view its GDP data for the
              years 2008-2023, converted to USD.
            </p>
          </div>

          <div className="comment linechart-div">
            <Line data={chartData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
