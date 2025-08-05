import React from "react"
import { Container, Row, Col } from "react-bootstrap"

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row className="d-flex justify-content-center">
          <Col md={6}>
            <h5 className="text-center">Made by epsyFRG</h5>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
