import React from "react";
import { Navbar, Nav, Container, Button, Dropdown } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import { GiThreeLeaves } from "react-icons/gi";
import { IoSearchCircle } from "react-icons/io5";
import { BrowserRouter, Route, Routes, useNavigate,navigate} from 'react-router-dom';


const Newnavbar = () => {
  const navigate= useNavigate();

  const Handlevents=()=>{
    navigate('/events') 


  }
 
  return (
    <Navbar bg="success" expand="lg" className="border-bottom py-2">
      <Container fluid className="px-3">
        <div className="d-flex align-items-center gap-2 me-3">
          <div
            className="d-flex align-items-center justify-content-center fw-bold"
            style={{
              width: "34px",
              height: "34px",
              backgroundColor: "orange",
              borderRadius: "6px",
              fontSize: "22px",
              lineHeight: 1,
            }}
          >
            C
          </div>
          <Navbar.Brand href="#home" className="mb-0">
            CRM Dash
          </Navbar.Brand>
          <Nav.Link href="#home" className="text-dark mb-0">
            Dashboard
          </Nav.Link>
        </div>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <div className="d-flex flex-column flex-lg-row align-items-lg-center w-100 gap-3">
            <div className="flex-grow-1 d-flex justify-content-lg-center">
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "330px",
                }}
              >
                <FaSearch
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#666",
                  }}
                />
                <input
                  type="search"
                  placeholder="Search..."
                  aria-label="Search"
                  style={{
                    width: "100%",
                    borderRadius: "10px",
                    padding: "10px 12px 10px 38px",
                    border: "1px solid #ccc",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            <Nav className="ms-lg-auto d-flex align-items-lg-center gap-3">
              <Button onClick={Handlevents}  className="normal d-flex align-items-center gap-2">
                <GiThreeLeaves size={20} />
                Events
              </Button>

              <Dropdown align="end">
                <Dropdown.Toggle variant="primary" id="dropdown-basic" className="d-flex align-items-center gap-2">
                  <IoSearchCircle size={20} />
                  panzopro
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">Profile</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Settings</Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Newnavbar;

