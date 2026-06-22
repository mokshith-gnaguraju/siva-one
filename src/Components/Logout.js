import React from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  return (
    <div className="page-center">
      <Card style={{ width: "360px" }} className="shadow text-center p-4">
        <Card.Body>
          <h4 className="mb-3">Logout</h4>
          <p className="text-muted">Are you sure you want to logout?</p>
          <div className="d-flex gap-2 justify-content-center">
            <Button variant="danger" onClick={() => navigate("/")}>Yes, Logout</Button>
            <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Logout;
