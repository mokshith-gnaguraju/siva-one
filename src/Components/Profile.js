import React, { useState } from "react";
import { Card, Button, Form } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";

const Profile = () => {
  const [form, setForm] = useState({ name: "Dhanamjeevi", email: "dhanamjeevi@example.com", phone: "" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.phone && !/^\d{10}$/.test(form.phone)) e.phone = "Enter valid 10-digit number";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); setSaved(false); return; }
    setErrors({});
    setSaved(true);
    toast.success("Profile saved successfully!");
  };

  return (
    <div className="page-center">
      <Card className="shadow p-4" style={{ width: "420px" }}>
        <div className="text-center mb-3">
          <FaUserCircle size={80} className="text-primary" />
          <h5 className="mt-2">{form.name}</h5>
          <small className="text-muted">Admin</small>
        </div>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              value={form.name}
              isInvalid={!!errors.name}
              onChange={e => { setForm({ ...form, name: e.target.value }); setSaved(false); }}
            />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={form.email}
              isInvalid={!!errors.email}
              onChange={e => { setForm({ ...form, email: e.target.value }); setSaved(false); }}
            />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>Phone (optional)</Form.Label>
            <Form.Control
              value={form.phone}
              maxLength={10}
              isInvalid={!!errors.phone}
              onChange={e => { setForm({ ...form, phone: e.target.value }); setSaved(false); }}
              placeholder="10-digit number"
            />
            <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
          </Form.Group>
          {saved && <p className="text-success mb-2">Profile saved successfully!</p>}
          <Button variant="primary" className="w-100" onClick={handleSave}>Save Profile</Button>
        </Form>
      </Card>
    </div>
  );
};

export default Profile;
