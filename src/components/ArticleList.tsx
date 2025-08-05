import React from "react"
import { Container, Row, Col, Spinner, Alert, Button } from "react-bootstrap"
import { useArticles } from "../hooks/useArticles"
import ArticleCard from "./ArticleCard"

const ArticleList: React.FC = () => {
  const { articles, loading, error, hasMore, loadMore, refresh } =
    useArticles(12)

  if (loading && articles.length === 0) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
        <p className="mt-3">Caricamento articoli...</p>
      </Container>
    )
  }

  if (error && articles.length === 0) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Errore</Alert.Heading>
          <p>{error}</p>
          <Button variant="outline-danger" onClick={refresh}>
            Riprova
          </Button>
        </Alert>
      </Container>
    )
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="display-4 text-center mb-2">🚀 Spaceflight News</h1>
          <p className="text-center text-muted">
            Le ultime notizie dal mondo dell'esplorazione spaziale
          </p>
        </Col>
      </Row>

      <Row>
        {articles.map((article) => (
          <Col key={article.id} xs={12} md={6} lg={4} className="mb-4">
            <ArticleCard article={article} />
          </Col>
        ))}
      </Row>

      {hasMore && (
        <Row className="mt-4">
          <Col className="text-center">
            <Button
              variant="primary"
              size="lg"
              onClick={loadMore}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Caricamento...
                </>
              ) : (
                "Carica altri articoli"
              )}
            </Button>
          </Col>
        </Row>
      )}

      {error && articles.length > 0 && (
        <Row className="mt-4">
          <Col>
            <Alert variant="warning">{error}</Alert>
          </Col>
        </Row>
      )}
    </Container>
  )
}

export default ArticleList
