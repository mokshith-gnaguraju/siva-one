import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { FaCog } from "react-icons/fa";
import { toast } from "react-toastify";

const Settings = () => {
  const [form, setForm] = useState({ notifications: true, darkMode: false, language: "", timezone: "" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.language) e.language = "Please select a language";
    if (!form.timezone) e.timezone = "Please select a timezone";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); setSaved(false); return; }
    setErrors({});
    setSaved(true);
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="page-section">
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-icon-box" style={{ background: "linear-gradient(135deg,#10b981,#34d399)" }}>
            <FaCog size={20} color="#fff" />
          </div>
          <div>
            <h5 className="page-title">Settings</h5>
            <p className="page-subtitle">Manage your preferences</p>
          </div>
        </div>
      </div>

      <div className="settings-grid">
        {/* Preferences */}
        <div className="settings-card">
          <h6 className="settings-section-title">Preferences</h6>
          <div className="settings-toggle-row">
            <div>
              <div className="fw-semibold">Email Notifications</div>
              <small className="text-muted">Receive updates via email</small>
            </div>
            <Form.Check
              type="switch"
              checked={form.notifications}
              onChange={() => { setForm({ ...form, notifications: !form.notifications }); setSaved(false); }}
            />
          </div>
          <hr className="settings-divider" />
          <div className="settings-toggle-row">
            <div>
              <div className="fw-semibold">Dark Mode</div>
              <small className="text-muted">Switch to dark theme</small>
            </div>
            <Form.Check
              type="switch"
              checked={form.darkMode}
              onChange={() => { setForm({ ...form, darkMode: !form.darkMode }); setSaved(false); }}
            />
          </div>
        </div>

        {/* Regional */}
        <div className="settings-card">
          <h6 className="settings-section-title">Regional</h6>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Language</Form.Label>
            <Form.Select
              isInvalid={!!errors.language}
              value={form.language}
              onChange={e => { setForm({ ...form, language: e.target.value }); setSaved(false); }}
            >
              <option value="">Select language</option>
              <option value="en">English</option>
              <option value="ta">Tamil</option>
              <option value="hi">Hindi</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.language}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label className="fw-semibold">Timezone</Form.Label>
            <Form.Select
              isInvalid={!!errors.timezone}
              value={form.timezone}
              onChange={e => { setForm({ ...form, timezone: e.target.value }); setSaved(false); }}
            >
              <option value="">Select timezone</option>
              <option value="IST">IST (UTC+5:30)</option>
              <option value="UTC">UTC</option>
              <option value="EST">EST (UTC-5)</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.timezone}</Form.Control.Feedback>
          </Form.Group>
        </div>
      </div>

      {saved && <p className="text-success mt-3 fw-semibold">✓ Settings saved successfully!</p>}
      <Button className="save-btn mt-3" onClick={handleSave}>Save Changes</Button>
    </div>
  );
};

export default Settings;
