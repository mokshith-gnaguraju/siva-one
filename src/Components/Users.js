import React, { useEffect, useState } from "react";
import { Table, Form, Spinner, Badge, Modal, Button } from "react-bootstrap";
import { FaSearch, FaUsers, FaPlus, FaEdit } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

const avatarColors = ["#6366f1","#0ea5e9","#a4d4c4","#f59e0b","#ef4444","#8b5cf6","#ec4899","#14b8a6","#f97316","#84cc16"];
const getInitials = (name) => name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
const empty = { name: "", email: "", phone: "", company: "" };

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null); // null = add mode, id = edit mode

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

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter valid 10-digit number";
    if (!form.company.trim()) e.company = "Company is required";
    return e;
  };

  const openAdd = () => { setEditId(null); setForm(empty); setErrors({}); setShowModal(true); };

  const openEdit = (u) => {
    setEditId(u.id);
    setForm({ name: u.name, email: u.email, phone: u.phone, company: u.company.name });
    setErrors({});
    setShowModal(true);
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    if (editId !== null) {
      setUsers(users.map((u) =>
        u.id === editId
          ? { ...u, name: form.name, email: form.email, phone: form.phone, company: { name: form.company } }
          : u
      ));
      toast.success("User updated successfully!");
    } else {
      setUsers([...users, {
        id: users.length + 1,
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: { name: form.company },
      }]);
      toast.success("User added successfully!");
    }
    setShowModal(false);
    setForm(empty);
    setErrors({});
  };

  const handleClose = () => { setShowModal(false); setForm(empty); setErrors({}); };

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
        <div className="d-flex align-items-center gap-3">
          <Button className="add-btn" onClick={openAdd}>
            <FaPlus size={13} className="me-1" /> Add User
          </Button>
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
                  <th>Action</th>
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
                    <td>
                      <button className="edit-icon-btn" onClick={() => openEdit(u)} title="Edit">
                        <FaEdit size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton style={{ borderBottom: "1.5px solid #f1f5f9" }}>
          <Modal.Title style={{ fontSize: "17px", fontWeight: 700 }}>
            {editId !== null ? "Edit User" : "Add New User"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Full Name</Form.Label>
              <Form.Control
                placeholder="Enter full name"
                value={form.name}
                isInvalid={!!errors.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={form.email}
                isInvalid={!!errors.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Phone</Form.Label>
              <Form.Control
                placeholder="10-digit number"
                maxLength={10}
                value={form.phone}
                isInvalid={!!errors.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
              <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label className="fw-semibold">Company</Form.Label>
              <Form.Control
                placeholder="Enter company name"
                value={form.company}
                isInvalid={!!errors.company}
                onChange={e => setForm({ ...form, company: e.target.value })}
              />
              <Form.Control.Feedback type="invalid">{errors.company}</Form.Control.Feedback>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{ borderTop: "1.5px solid #f1f5f9" }}>
          <Button variant="light" onClick={handleClose}>Cancel</Button>
          <Button className="add-btn" onClick={handleSave}>
            {editId !== null ? "Save Changes" : "Add User"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Users;
