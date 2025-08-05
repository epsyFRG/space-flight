import React from "react"
import { Navbar, Nav, Container } from "react-bootstrap"
import { Link } from "react-router-dom"
import { Rocket, House, CodeSlash } from "react-bootstrap-icons"

const Header: React.FC = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow sticky-top">
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold d-flex align-items-center"
        >
          <Rocket className="me-2" size={24} />
          Spaceflight News
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="d-flex align-items-center">
              <House className="me-1" />
              Home
            </Nav.Link>
            <Nav.Link
              href="https://api.spaceflightnewsapi.net/v4/articles"
              target="_blank"
              className="d-flex align-items-center"
            >
              <CodeSlash className="me-1" />
              API
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
