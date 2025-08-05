import React from "react"
import { Container, Row, Col, Button } from "react-bootstrap"
import { Link } from "react-router-dom"

const NotFound: React.FC = () => {
  return (
    <Container className="py-5 text-center">
      <Row>
        <Col>
          <div className="py-5">
            <h1 className="display-1">🚀</h1>
            <h2 className="display-4 mb-4">404 - Pagina non trovata</h2>
            <p className="lead mb-4">
              Sembra che questa pagina sia andata alla deriva nello spazio!
            </p>
            <Link to="/">
              <Button variant="primary" size="lg">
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
