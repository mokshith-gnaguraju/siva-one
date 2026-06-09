import React from "react";
import { Navbar, Nav, Container, NavDropdown, Card, Row, Col } from "react-bootstrap";
import { FaCalendarAlt, FaUsers, FaShoppingCart, FaTasks, FaChartLine, FaEnvelope } from "react-icons/fa";

const dashboardCards = [
    { value: "7089", label: "New Leads", icon: FaUsers },
    { value: "1245", label: "Active Users", icon: FaShoppingCart },
    { value: "389", label: "Orders", icon: FaTasks },
    { value: "56", label: "Pending Tasks", icon: FaChartLine },
    { value: "92%", label: "Conversion Rate", icon: FaEnvelope },
    { value: "18", label: "New Messages", icon: FaCalendarAlt }, 
];

function Menu() {
    return (
        <div className="w-100">
            <Navbar bg="danger" expand="lg" className="w-100 rounded mb-3 px-2">
                <Container fluid className="px-0">
                    
                    <Navbar.Brand href="#">Today</Navbar.Brand>
                    <Navbar.Brand href="#">yesterday</Navbar.Brand>
                    <Navbar.Brand href="#">weekly</Navbar.Brand>
                    <Navbar.Brand href="#">monthly</Navbar.Brand>

                    <div className="d-flex align-items-center ms-2">
                        <FaCalendarAlt size={14} className="me-1" />
                        <Navbar.Brand  href="#" className="mb-0 p-0">
                            selectdate
                        </Navbar.Brand>
                    
                    </div>

                    <Navbar.Toggle aria-controls="menu-navbar" />

                    <Navbar.Collapse id="menu-navbar">
                        <Nav className="ms-auto align-items-lg-center gap-lg-3">
                            <NavDropdown title="Products" id="products-dropdown">
                                <NavDropdown.Item href="#product1">Product 1</NavDropdown.Item>
                                <NavDropdown.Item href="#product2">Product 2</NavDropdown.Item>
                                <NavDropdown.Divider />
                                <NavDropdown.Item href="#all-products">View All</NavDropdown.Item>
                            </NavDropdown>

                            <Nav.Link href="#contact">Contact</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <Row xs={1} md={6} className="g-3">
                {dashboardCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <Col key={card.label}>
                            <Card className="h-100 shadow-sm">
                                <Card.Body className="d-flex flex-column justify-content-center text-center py-4">
                                    <div className="d-flex align-items-center justify-content-center gap-2 fs-2 fw-bold">
                                        <Icon />
                                        <span>{card.value}</span>
                                    </div>
                                    <div className="text-muted fw-semibold">{card.label}</div>
                                </Card.Body>
                            </Card>
                        </Col>
                    );
                })}
            </Row>
        </div>
    );
}

export default Menu;
