import React from "react";
import { Nav } from "react-bootstrap";
import { House, Person, Gear, BarChart, PeopleFill } from "react-bootstrap-icons";
import { useNavigate, useLocation } from "react-router-dom";
 
const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

 

  const links = [
    { path: "/", icon: House, label: "Dashboard" },
    { path: "/users", icon: Person, label: "Users" },
    { path: "/reports", icon: BarChart, label: "Reports" },
    { path: "/settings", icon: Gear, label: "Settings" },
    { path: "/customer", icon: PeopleFill, label: "Customer" },
  ];

  return (
    <div className="p-3" style={{ width: "100px", minHeight: "100vh", backgroundColor: "grey" }}>
      <h3 className="mb-5" style={{ color: "#111827" }}>My App</h3>
      <Nav className="flex-column">
        {links.map(({ path, icon: Icon, label }) => (
          <Nav.Link
            key={path}
            onClick={( ) => navigate(path)}
            style={{
              color: location.pathname === path ? "#ffffff" : "#e0d0df",
              fontWeight: location.pathname === path ? "bold" : "normal",
              backgroundColor: location.pathname === path ? "rgba(255,255,255,0.2)" : "transparent",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            <Icon className="me-2" />
            {label}
          </Nav.Link>
        ))}
      </Nav>
    </div>
  );
};

export default Sidebar;
