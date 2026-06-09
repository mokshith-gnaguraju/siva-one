import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement, 
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut, PolarArea, Scatter } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement,
  Tooltip,
  Legend
);

function Goals() {
  const donutData = {
    labels: ["Completed", "In Progress", "Pending"],
    datasets: [
      {
        label: "Goals",
        data: [62, 23, 15],
        backgroundColor: ["#4CAF50", "#FF9800", "#F44336"],
        borderColor: "#ffffff",
        borderWidth: 5,
        hoverOffset: 4,
      },
    ],
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: 5,
          color: "#1f2937",
          font: {
            size: 15,
            weight: "600",
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  const dotPlotData = {
    datasets: [
      {
        label: "Team A",
        data: [
          { x: 1, y: 2 },
          { x: 2, y: 3.5 },
          { x: 3, y: 2.8 },
          { x: 4, y: 4.2 },
        ],
        backgroundColor: "#2563eb",
        pointRadius: 6,
        pointHoverRadius: 9,
     
      },
      {
        label: "Team B",
        data: [
          { x: 1, y: 1.4 },
          { x: 2, y: 2.2 },
          { x: 3, y: 3.1 },
          { x: 4, y: 3.8 },
        ],
        backgroundColor: "#f97316",
        pointRadius: 6,
        pointHoverRadius: 5,
      },
    ],
  };

  const dotPlotOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        type: "linear",
        position: "bottom",
        title: {
          display: true,
          text: "Quarter",
          color: "#1f2937",
          font: {
            size: 12,
            weight: "600",
          },
        },
        ticks: {
          stepSize: 1,
          color: "#1f2937",
        },
        grid: {
          color: "rgba(195, 207, 234, 0.12)",
        },
      },
      y: {
        title: {
          display: true,
          text: "Score",
          color: "#1f2937",
          font: {
            size: 12,
            weight: "600",
          },
        },
        ticks: {
          color: "#1f2937",
        },
        grid: {
          color: "rgba(17, 24, 39, 0.12)",
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: 5,
          color: "#1f2937",
          font: {
            size: 12,
            weight: "600",
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  const radialBarData = {
    labels: ["Design", "Development", "Testing", "Deployment"],
    datasets: [
      {
        label: "Completion",
        data: [85, 72, 61, 48],
        backgroundColor: ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"],
        borderColor: "#ffffff",
        borderWidth: 2,
      },
    ],
  };

  const radialBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        beginAtZero: true,
        max: 100  ,
        ticks: {
          color: "#1f2937",
          backdropColor: "transparent",
          stepSize: 20,
          font: {
            size: 15,
          },
        },
        grid: {
          color: "rgba(17, 24, 39, 0.12)",
        },
        angleLines: {
          color: "rgba(17, 24, 39, 0.12)",
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: 5,
          color: "#1f2937",
          font: {
            size: 12,
            weight: "600",
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div className="goals-chart-grid mt-2">
      <div className="goals-chart-card">
        <h2 className="goals-chart-title">Goals Overview</h2>
        <div className="goals-chart-wrap goals-chart-wrap--donut">
          <Doughnut data={donutData} options={donutOptions} />
        </div>
      </div>

      <div className="goals-chart-card">
        <h2 className="goals-chart-title">Dot Plot</h2>
        <div className="goals-chart-wrap goals-chart-wrap--dot">
          <Scatter data={dotPlotData} options={dotPlotOptions} />
        </div>
      </div>

      <div className="goals-chart-card">
        <h2 className="goals-chart-title">Radial Bar Chart</h2>
        <div className="goals-chart-wrap goals-chart-wrap--radial">
          <PolarArea data={radialBarData} options={radialBarOptions} />
        </div>
      </div>
    </div>
  );
}

export default Goals;
