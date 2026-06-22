import React from "react";
import { Row, Col } from "react-bootstrap";
import { Bar, Line } from "react-chartjs-2";
import { FaChartBar, FaArrowUp, FaArrowDown } from "react-icons/fa";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  PointElement, LineElement, Title, Tooltip, Legend, Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const summaryCards = [
  { label: "Total Sales", value: "$48,200", change: "+8.2%", up: true, grad: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
  { label: "New Customers", value: "320", change: "+12.5%", up: true, grad: "linear-gradient(135deg,#0ea5e9,#38bdf8)" },
  { label: "Revenue Growth", value: "12.4%", change: "+3.1%", up: true, grad: "linear-gradient(135deg,#10b981,#34d399)" },
  { label: "Pending Orders", value: "56", change: "-4.0%", up: false, grad: "linear-gradient(135deg,#f59e0b,#fbbf24)" },
];

const barData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    { label: "Sales", data: [4200, 5800, 4700, 7200, 6100, 8300], backgroundColor: "rgba(99,102,241,0.8)", borderRadius: 8 },
    { label: "Expenses", data: [3100, 4200, 3800, 5100, 4600, 6000], backgroundColor: "rgba(249,115,22,0.7)", borderRadius: 8 },
  ],
};

const lineData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Revenue",
      data: [3200, 4800, 4200, 6100, 5800, 7400],
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.1)",
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#6366f1",
      pointRadius: 5,
    },
  ],
};

const chartOptions = {
  responsive: true,
  plugins: { legend: { position: "bottom" } },
  scales: { y: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.05)" } }, x: { grid: { display: false } } },
};

const Reports = () => (
  <div className="page-section">
    <div className="page-header">
      <div className="page-header-left">
        <div className="page-icon-box" style={{ background: "linear-gradient(135deg,#f59e0b,#fbbf24)" }}>
          <FaChartBar size={20} color="#fff" />
        </div>
        <div>
          <h5 className="page-title">Reports</h5>
          <p className="page-subtitle">Business performance overview</p>
        </div>
      </div>
    </div>

    <Row className="g-3 mb-4">
      {summaryCards.map((c) => (
        <Col key={c.label} xs={6} md={3}>
          <div className="report-card" style={{ background: c.grad }}>
            <div className="report-card-value">{c.value}</div>
            <div className="report-card-label">{c.label}</div>
            <div className={`report-card-change ${c.up ? "up" : "down"}`}>
              {c.up ? <FaArrowUp size={11} /> : <FaArrowDown size={11} />} {c.change}
            </div>
          </div>
        </Col>
      ))}
    </Row>

    <Row className="g-3">
      <Col md={7}>
        <div className="chart-card">
          <h6 className="chart-card-title">Monthly Sales vs Expenses</h6>
          <Bar data={barData} options={chartOptions} />
        </div>
      </Col>
      <Col md={5}>
        <div className="chart-card">
          <h6 className="chart-card-title">Revenue Trend</h6>
          <Line data={lineData} options={chartOptions} />
        </div>
      </Col>
    </Row>
  </div>
);

export default Reports;
