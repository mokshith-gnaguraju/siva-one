import React, { useEffect, useState } from "react";
import { Table, Form, Spinner, Badge } from "react-bootstrap";
import { FaSearch, FaUsers } from "react-icons/fa";
import axios from "axios";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => { setUsers(res.data); setLoading(false); })
      .catch(() => { setError("Failed to load users."); setLoading(false); });
  }, []);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const getInitials = (name) => name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  const avatarColors = ["#6366f1","#0ea5e9","#10b981","#f59e0b","#ef4444","#8b5cf6","#ec4899","#14b8a6","#f97316","#84cc16"];

  return (
    <div className="page-section">
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-icon-box" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
            <FaUsers size={20} color="#fff" />
          </div>
          <div>
            <h5 className="page-title">Users</h5>
            <p className="page-subtitle">Manage all registered users</p>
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

      {error && <p className="text-danger px-1">{error}</p>}

      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "300px" }}>
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <div className="table-card">
          {filtered.length === 0 ? (
            <p className="text-muted text-center py-5">No users found.</p>
          ) : (
            <Table hover responsive className="styled-table mb-0">
              <thead>
                <tr>
                  <th>#</th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Company</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <tr key={u.id}>
                    <td className="text-muted">{u.id}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="user-avatar" style={{ background: avatarColors[i % avatarColors.length] }}>
                          {getInitials(u.name)}
                        </div>
                        <span className="fw-semibold">{u.name}</span>
                      </div>
                    </td>
                    <td className="text-muted">{u.email}</td>
                    <td className="text-muted">{u.phone}</td>
                    <td>{u.company.name}</td>
                    <td><Badge className="status-badge">Active</Badge></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </div>
      )}
    </div>
  );
};

export default Users;
