// UserChart.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function UserChart() {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        const users = response.data;

        const labels = users.map((user) => user.name);
        const ids = users.map((user) => user.id);

        setChartData({
          labels,
          datasets: [
            {
              label: "User IDs",
              data: ids,
              backgroundColor: "rgba(75,192,192,0.6)",
            },
          ],
        });
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  return (
    <div
      style={{
        width: "1000px",
        margin: "auto",
        backgroundColor: "pink",
        borderRadius: "15px",
        padding: "20px",
      }}
    >
      <h2>User Charts</h2>
      <Bar data={chartData} />
    </div>
  );
}

export default UserChart;