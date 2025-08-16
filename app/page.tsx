import Image from "next/image";
import "./page.css";
import ChartsPage from "./pages/Charts";
import SearchBar from "./components/search/SearchBar";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Countries from "./components/countries/Countries";
import LandingPage from "./LandingPage";
import SearchFirst from "./components/search-first/SearchFirst";
import About from "./about/page";
import Link from "next/link";
import PhoneScreen3D from "./components/three/PhoneScreen3D";
import StaticPhone3D from "./components/three/Static/StaticPhone3D";

export default function Home() {
  return (
    <div>
      <Header />
      <div>
        <Countries />
      </div>

      <div className="first-page">
        <h1 className="the-great-title">
          Straight to the point, either statistical or real facts
        </h1>
        <p>
          *Welcome to Your Free Charts <br /> Here, we explore the economic
          landscape of countries. <br /> By examining the experiences of various
          nations, particularly developing countries, we aim to shed light on
          their key economic challenges. <br /> At the same time, we keep a
          global perspective on economic trends and developments. Does it seem
          vague? anyway get a look !
        </p>

        <SearchFirst />
        {/* 
        <iframe
          src="https://senegal.opendataforafrica.org/coptvsg/commerce-de-marchandise"
          allowtransparency="true"
          scrolling="no"
          frameborder="0"
          className="iframe"
        ></iframe> */}
        <LandingPage />
        <div className="search-container">
          {/* <input type="search" name="search" id="search" placeholder="Country?" /> */}
          import SearchBar from "./components/SearchBar";
          <main>
            <h1 className="heading">Country Search</h1>
            <SearchBar />
          </main>
        </div>
        <div className="chart-page">
          <ChartsPage />
        </div>
      </div>
      <Footer />
    </div>
  );
}

{
  /* https://nso-senegal.opendataforafrica.org/iogsnwg/produit-interieur-brut-à-prix-constant?accesskey=pqfjmic */
}

{
  /* <iframe
            src="//nso-senegal.opendataforafrica.org/resource/embed/yhvrtod/second"
            scrolling="no"
            frameborder="0"
            style={{ height: "290px", width: "905px" }}
          ></iframe> */
}
