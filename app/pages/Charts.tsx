import "./Chart.css";
import LineChart from "../components/LineChart";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";
import DonutChart from "../components/DonutChart";
import ScatterPlot from "../components/ScatterPlot";
import RadarChart from "../components/RadarChat";
import BubbleChart from "../components/BubbleChart";
import AreaChart from "../components/AreaChart";

const ChartsPage: React.FC = () => {
  return (
    <div>
      {/* // <h1 className="text-2xl font-bold text-center mb-6">Charts Example</h1> */}
      <div className="chart-container">
        {/* className="max-w-4xl mx-auto p-4 space-y-6 chart-container" */}
        <div className="shadow-lg p-4 bg-white rounded-lg chart">
          <h2 className="text-xl font-semibold text-center mb-4">Pie Chart</h2>
          <DonutChart />
        </div>

        <div className="shadow-lg p-4 bg-white rounded-lg chart">
          <h2 className="text-xl font-semibold text-center mb-4">Pie Chart</h2>
          <PieChart />
        </div>

        <div className="shadow-lg p-4 bg-white rounded-lg chart">
          <h2 className="text-xl font-semibold text-center mb-4">
            Radar Chart
          </h2>
          <RadarChart />
        </div>

        <div className="shadow-lg p-4 bg-white rounded-lg chart">
          <h2 className="text-xl font-semibold text-center mb-4">Area Chart</h2>
          <AreaChart />
        </div>

        <div className="shadow-lg p-4 bg-white rounded-lg chart end-4">
          <a href="/segment/barChart">
            <h2 className="text-xl font-semibold text-center mb-4">
              Pib du sénégal période 2008-2023
            </h2>
            <BarChart
              //   labels={["2020", "2021", "2022", "2023", "2024"]}
              //   dataValues={[10, 20, 15, 25, 30]}
              //   title="Histogramme des Valeurs Annuel"
              labels={[
                "Catégorie A",
                "Catégorie B",
                "Catégorie C",
                "Catégorie D",
                "Catégorie E",
                "Catégorie H",
                "Catégorie I",
                "Catégorie J",
                "Catégorie K",
                "Catégorie L",
              ]}
              dataValues={[12, 19, 3, 5, 2]}
              title="Graphique à Barres des Catégories"
            />
          </a>
        </div>

        <div className="shadow-lg p-4 bg-white rounded-lg chart">
          <h2 className="text-xl font-semibold text-center mb-4">
            Bubble Chart
          </h2>
          <BubbleChart />
        </div>

        <div className="shadow-lg p-4 bg-white rounded-lg chart">
          <h2 className="text-xl font-semibold text-center mb-4">Pie Chart</h2>
          <ScatterPlot />
        </div>
        <div className="shadow-lg p-4 bg-white rounded-lg chart">
          <a href="/segment/lineChart">
            <h2 className="text-xl font-semibold text-center mb-4">
              Line Chart
            </h2>
            <LineChart />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChartsPage;
