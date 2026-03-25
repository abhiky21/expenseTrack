import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = () => {
  const data = {
    labels: ["Red", "Blue", "Yellow", "Green", "Black"],
    datasets: [
      {
        label: "Votes",
        data: [12, 19, 7, 1, 5],
        backgroundColor: [
          "#ff6384",
          "#36a2eb",
          "#ffce56",
          "#35F505",
          "#F59D05",
          "#FF00A3",
          "#000000",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRation: false,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="w-[200px] h-[200px] 2xl:h-[250px] 2xl:w-[250px]">
      <p className="pl-6 pb-6 text-2xl font-semibold">Spending Breakdown</p>
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default DoughnutChart;
