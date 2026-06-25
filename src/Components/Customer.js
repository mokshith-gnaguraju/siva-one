import React, { useState } from "react";
import { Table, Form, Badge } from "react-bootstrap";
import { FaSearch, FaUserTie } from "react-icons/fa";

const customers = [
  { id: 1, name: "Arjun Kumar", email: "arjun@example.com", phone: "9876543210", plan: "Premium", status: "Active" },
  { id: 2, name: "Priya Sharma", email: "priya@example.com", phone: "9123456780", plan: "Basic", status: "Active" },
  { id: 3, name: "Ravi Patel", email: "ravi@example.com", phone: "9345678901", plan: "Standard", status: "Inactive" },
  { id: 4, name: "Sneha Reddy", email: "sneha@example.com", phone: "9567890123", plan: "Premium", status: "Active" },
  { id: 5, name: "Karthik Nair", email: "karthik@example.com", phone: "9789012345", plan: "Basic", status: "Active" },
  { id: 6, name: "Divya Menon", email: "divya@example.com", phone: "9901234567", plan: "Standard", status: "Inactive" },
];

const avatarColors = ["#6366f1","#0ea5e9","#10b981","#f59e0b","#ef4444","#ec4899"];

const planColors = { Premium: "linear-gradient(135deg,#6366f1,#8b5cf6)", Basic: "linear-gradient(135deg,#0ea5e9,#38bdf8)", Standard: "linear-gradient(135deg,#10b981,#34d399)" };

const Customer = () => {
  const [search, setSearch] = useState("");

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const getInitials = (name) => name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="page-section">
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-icon-box" style={{ background: "linear-gradient(135deg,#ec4899,#f9a8d4)" }}>
            <FaUserTie size={20} color="#fff" />
          </div>
          <div>
            <h5 className="page-title">Customers</h5>
            <p className="page-subtitle">Manage all your customers</p>
          </div>
        </div>
        <div className="search-box">
          <FaSearch className="search-icon" />
          <Form.Control
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="table-card">
        {filtered.length === 0 ? (
          <p className="text-muted text-center py-5">No customers found.</p>
        ) : (
          <Table hover responsive className="styled-table mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}>
                  <td className="text-muted">{c.id}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div className="user-avatar" style={{ background: avatarColors[i % avatarColors.length] }}>
                        {getInitials(c.name)}
                      </div>
                      <span className="fw-semibold">{c.name}</span>
                    </div>
                  </td>
                  <td className="text-muted">{c.email}</td>
                  <td className="text-muted">{c.phone}</td>
                  <td>
                    <span className="plan-badge" style={{ background: planColors[c.plan] }}>{c.plan}</span>
                  </td>
                  <td>
                    <Badge className={c.status === "Active" ? "status-badge" : "status-badge-inactive"}>
                      {c.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default Customer;
