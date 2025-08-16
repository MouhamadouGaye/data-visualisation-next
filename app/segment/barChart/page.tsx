import BarChart from "@/app/components/BarChart";
import "./page.css";
import React from "react";
import Header from "@/app/components/header/Header";

const page = () => {
  return (
    <div>
      {" "}
      <Header />
      <div>
        <h1 className="title">
          L'importation du Sénégal dans la prériode 2017-2023
        </h1>
        <div className="bar-chart">
          <div className="comment">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste
              molestiae voluptate accusantium ad, autem eum quis. Dicta fugiat
              nihil ex aperiam, velit, corrupti aliquid eaque hic molestias
              voluptatem adipisci, ullam veniam quasi ab inventore cupiditate
              incidunt sapiente esse perferendis delectus modi veritatis!
              Architecto eveniet adipisci dignissimos reprehenderit officia,
              temporibus quas corrupti natus nulla nihil. Enim excepturi,
              mollitia dolorem praesentium quo optio sed doloribus! Eveniet
              neque quo recusandae hic culpa asperiores?
            </p>
          </div>
          <div className="comment barchart-div">
            <BarChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
