import React, { useState } from "react";
import "./css/App.css";
import Product from "./components/Products";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
function App() {
  const [products] = useState([
    {
      title: "Headset",
      image: "https://tinyurl.com/dhehcz8p",
      price: 1500,
    },
    {
      title: "Sports Shoe",
      image: "https://tinyurl.com/32wavpf3",
      price: 3300,
    },
    {
      title: "Camera",
      image: "https://tinyurl.com/4rstxjnh",
      price: 35800,
    },
    {
      title: "Watch",
      image: "https://tinyurl.com/36as9s29",
      price: 1850,
    },
    {
      title: "Road Bike",
      image: "https://tinyurl.com/385xu6c2",
      price: 48650,
    },
    {
      title: "Kawasaki Ninja",
      image: "https://tinyurl.com/mstw9rue",
      price: 35800,
    },
    {
      title: "JBL Speaker",
      image: "https://tinyurl.com/53xteuds",
      price: 8950,
    },
    {
      title: "mCoffeine Body Scrub",
      image: "https://tinyurl.com/2d32kv2f",
      price: 1200,
    },
  ]);
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand className="fs-3 text-success fw-semibold" href="#">Exhibitly</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              <Nav.Link href="#action1">Home</Nav.Link>
              <Nav.Link href="#action2">About</Nav.Link>
              <Nav.Link href="#action2">Products</Nav.Link>
            </Nav>
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success">Search</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <container>
        <h1 className="fs-1 text-center text-info text-uppercase fw-bold text-decoration-underline">Products</h1>
        <Row>
          {products.map((product, index) => {
            return (
              <Col xs={12} sm={12} md={6} lg={4} xl={3} xxl={3}>
                <Product product={product} key={index} />
              </Col>
            );
          })}
        </Row>
      </container>
    </>
  );
}

export default App;
