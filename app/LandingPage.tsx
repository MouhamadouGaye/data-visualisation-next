"use client";
import styles from "./LandingPage.module.css";
import {
  FaChartLine,
  FaUsers,
  FaDatabase,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect, useState } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const data = {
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
      label: "Senegal's GDP in billions FCFA, Périod 2008-2023",
      data: [
        //le pib par année de 2008 à 2023
        7883.93, 8073.4, 8361.1, 8449.5, 8878.9, 9161.2, 9775.04, 10397.42,
        11058.29, 11877.43, 12614.93, 13196.93, 13374.04, 14249.24, 14793.83,
        15435.9,
      ],
      backgroundColor: "rgba(54, 162, 235, 0.6)",
      borderColor: "rgba(54, 162, 235, 1)",
      borderWidth: 1,
    },
  ],
};

export default function LandingPage() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Your Data, Visualized</h1>
          <p>
            Unlock the power of data with comprehensive statistics and
            easy-to-understand graphics.
          </p>
          <a href="#statistics" className={styles.cta}>
            Explore Stats
          </a>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="statistics" className={styles.statistics}>
        <h2>Latest Statistics</h2>
        <div className={styles.chart}>
          <Bar data={data} />
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <h2>Why Choose Us?</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureItem}>
            <FaChartLine className={styles.icon} />
            <h3>Real-Time Data</h3>
            <p>
              Stay up-to-date with real-time statistics on various industries
              and markets.
            </p>
          </div>
          <div className={styles.featureItem}>
            <FaUsers className={styles.icon} />
            <h3>Extensive Coverage</h3>
            <p>
              Access data from over 100 different industries with detailed
              analysis.
            </p>
          </div>
          <div className={styles.featureItem}>
            <FaDatabase className={styles.icon} />
            <h3>Reliable Sources</h3>
            <p>
              Our data comes from verified and trusted sources ensuring
              reliability.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

{
  /* Footer Section */
}
//      <footer className={styles.footer}>
//      <p>&copy; 2024 DataSite. All rights reserved.</p>
//      <div className={styles.socialIcons}>
//        <a href="https://facebook.com">
//          <FaFacebook />
//        </a>
//        <a href="https://twitter.com">
//          <FaTwitter />
//        </a>
//        <a href="https://linkedin.com">
//          <FaLinkedin />
//        </a>
//        <a href="https://github.com">
//          <FaGithub />
//        </a>
//      </div>
//    </footer>
