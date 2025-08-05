import React from "react"
import { Container, Row, Col } from "react-bootstrap"

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row className="d-flex justify-content-center align-items-center">
          <Col md={6} className="text-center">
            <div className="d-flex align-items-center justify-content-center mb-2">
              <h5 className="mb-0">Made by epsyFRG</h5>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
