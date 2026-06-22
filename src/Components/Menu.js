import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { FaCalendarAlt, FaUsers, FaShoppingCart, FaTasks, FaChartLine, FaEnvelope, FaHome } from "react-icons/fa";

const dashboardCards = [
  { value: "7,089", label: "New Leads", icon: FaUsers, grad: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
  { value: "1,245", label: "Active Users", icon: FaShoppingCart, grad: "linear-gradient(135deg,#0ea5e9,#38bdf8)" },
  { value: "389", label: "Orders", icon: FaTasks, grad: "linear-gradient(135deg,#10b981,#34d399)" },
  { value: "56", label: "Pending Tasks", icon: FaChartLine, grad: "linear-gradient(135deg,#f59e0b,#fbbf24)" },
  { value: "92%", label: "Conversion Rate", icon: FaEnvelope, grad: "linear-gradient(135deg,#ef4444,#f87171)" },
  { value: "18", label: "New Messages", icon: FaCalendarAlt, grad: "linear-gradient(135deg,#ec4899,#f9a8d4)" },
];

const filters = ["Today", "Yesterday", "Weekly", "Monthly"];

function Menu() {
  const [active, setActive] = useState("Today");

  return (
    <div className="page-section">
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-icon-box" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
            <FaHome size={20} color="#fff" />
          </div>
          <div>
            <h5 className="page-title">Dashboard</h5>
            <p className="page-subtitle">Welcome back, Dhanamjeevi 👋</p>
          </div>
        </div>

        <div className="filter-bar">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${active === f ? "filter-btn--active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
          <button className="filter-btn filter-btn--date">
            <FaCalendarAlt size={13} className="me-1" /> Select Date
          </button>
        </div>
      </div>

      <Row className="g-3">
        {dashboardCards.map((card) => {
          const Icon = card.icon;
          return (
            <Col key={card.label} xs={6} md={4} lg={2}>
              <div className="stat-card" style={{ background: card.grad }}>
                <div className="stat-card-icon">
                  <Icon size={22} />
                </div>
                <div className="stat-card-value">{card.value}</div>
                <div className="stat-card-label">{card.label}</div>
              </div>
            </Col>
          );
        })}
      </Row>
    </div>
  );
}

export default Menu;
