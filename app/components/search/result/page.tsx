"use client";

import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import { Chart as ChartJS, registerables } from "chart.js";

ChartJS.register(...registerables);

const CountryDetail = () => {
  const router = useRouter();
  const { name } = router.query; // Get the country name from the dynamic route
  const [countryData, setCountryData] = useState<any>(null);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (router.isReady) {
      console.log("Country name:", router.query.name);
    }
  }, [router.isReady, router.query]);

  useEffect(() => {
    if (!router.isReady || !name) return;

    const decodedName = decodeURIComponent(name as string);
    console.log("Fetching data for country:", decodedName); // Log the country name for debugging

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
  }, [router.isReady, name]);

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
          labels: ["Population", "Area"],
          datasets: [
            {
              label: `${countryData.name.common} Data`,
              data: populationData,
              backgroundColor: [
                "rgba(75, 192, 192, 0.2)",
                "rgba(255, 99, 132, 0.2)",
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

  if (!countryData) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>{countryData.name.common}</h1>
      <p>Region: {countryData.region}</p>
      <p>Subregion: {countryData.subregion}</p>
      <p>Population: {countryData.population}</p>
      <p>Area: {countryData.area} km²</p>

      {/* Display chart */}
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default CountryDetail;
