"use client"; // Marks this as a client component

import React, { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const LineChart = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null); // Ref to store the chart instance

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext("2d");

    // const years = [
    //   "2015",
    //   "2016",
    //   "2017",
    //   "2018",
    //   "2019",
    //   "2020",
    //   "2021",
    //   "2022",
    //   "2023",
    //   "2024",
    // ];
    // const values = [10, 15, 12, 20, 25, 30, 28, 32, 35, 40];

    const years = [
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
    ];
    const values = [
      //le pib par année de 2008 à 2023
      7883.93, 8073.4, 8361.1, 8449.5, 8878.9, 9161.2, 9775.04, 10397.42,
      11058.29, 11877.43, 12614.93, 13196.93, 13374.04, 14249.24, 14793.83,
      15435.9,
    ];

    // Destroy previous chart instance if it exists
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    // Create new chart instance
    chartInstanceRef.current = new Chart(ctx!, {
      type: "line",
      data: {
        labels: years,
        datasets: [
          {
            label: "Évolution des valeurs",
            data: values,
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            borderColor: "rgba(75, 192, 192, 1)",
            borderWidth: 2,
            fill: true,
          },
        ],
      },
      options: {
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
      },
    });

    // Cleanup function to destroy the chart instance when the component unmounts
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, []);

  return <canvas ref={chartRef} className="w-full h-64" />;
};

export default LineChart;
