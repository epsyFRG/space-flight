import React from "react"
import { Container, Row, Col, Button } from "react-bootstrap"
import { Link } from "react-router-dom"
import { Rocket, ExclamationTriangle, House } from "react-bootstrap-icons"

const NotFound: React.FC = () => {
  return (
    <Container className="py-5 text-center">
      <Row>
        <Col>
          <div className="py-5">
            <div className="mb-4">
              <Rocket size={80} className="text-primary mb-3" />
              <ExclamationTriangle size={60} className="text-warning" />
            </div>
            <h2 className="display-4 mb-4">404 - Pagina non trovata</h2>
            <p className="lead mb-4">
              Sembra che questa pagina sia andata alla deriva nello spazio!
            </p>
            <Link to="/">
              <Button variant="primary" size="lg">
                <House className="me-2" />
                Torna alla Terra (Home)
              </Button>
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default NotFound
