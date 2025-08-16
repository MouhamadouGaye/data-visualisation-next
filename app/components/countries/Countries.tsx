import React from "react";
import styles from "./Countries.module.css";

const CountryScroller: React.FC = () => {
  const countries = [
    { country: "Senegal", flag: " 🇸🇳" },
    { country: "United States", flag: " 🇺🇸" },
    { country: "Canada ", flag: "🇨🇦" },
    { country: "Brazil ", flag: "🇧🇷" },
    { country: "Argentina ", flag: "🇦🇷" },
    { country: "United Kingdom", flag: " 🇬🇧" },
    { country: "France", flag: " 🇫🇷" },
    { country: "Germany", flag: " 🇩🇪" },
    { country: "Italy ", flag: "🇮🇹" },
    { country: "Japan", flag: " 🇯🇵" },
    { country: "China", flag: " 🇨🇳" },
    { country: "India", flag: " 🇮🇳" },
    { country: "Australia", flag: " 🇦🇺" },
    { country: "South Africa", flag: " 🇿🇦" },
    { country: "Mexico 🇲🇽" },
    { country: "Russia ", flag: "🇷🇺" },
    { country: "Turkey ", flag: "🇹🇷" },
    { country: "South Korea ", flag: "🇰🇷" },
    { country: "Saudi Arabia", flag: " 🇸🇦" },
    { country: "Nigeria ", flag: "🇳🇬" },
    { country: "Egypt ", flag: "🇪🇬" },
    // Add more countries as needed
  ];

  return (
    <div className={styles.countriesContainer}>
      <div className={styles.scroller}>
        <div className={styles.scrollingText}>
          {countries.map((country, index) => (
            <span key={index} className={styles.country}>
              {country.flag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CountryScroller;
