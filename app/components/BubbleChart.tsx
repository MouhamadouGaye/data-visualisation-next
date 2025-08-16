"use client";

import React, { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const BubbleChart = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext("2d");

    const data = {
      datasets: [
        {
          label: "Bubble Dataset",
          data: [
            { x: 10, y: 20, r: 10 },
            { x: 15, y: 25, r: 15 },
            { x: 20, y: 30, r: 20 },
          ],
          backgroundColor: "rgba(255, 99, 132, 0.2)",
          borderColor: "rgba(255, 99, 132, 1)",  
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
          text: "Bubble Chart Example",
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "X Axis",
          },
        },
        y: {
          title: {
            display: true,
            text: "Y Axis",
          },
        },
      },
    };

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    chartInstanceRef.current = new Chart(ctx!, {
      type: "bubble",
      data,
      options,
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, []);

  return <canvas ref={chartRef} className="w-full h-64" />;
};

export default BubbleChart;
