"use client"

import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

type IChartFavorite = { name: string, count: number }
const DonutChart = ({ data }: { data: IChartFavorite[] }) => {
    const chartData = {
        labels: data.map((item) => item.name),
        datasets: [
            {
                data: data.map((item) => item.count),
                backgroundColor: ["#A1D6B2", "#CEDF9F", "#F1F3C2", "#E8B86D"],
                hoverOffset: 4,
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="w-2/3 mx-auto">
            <Pie data={chartData} />
        </div>
    );
};
export default DonutChart