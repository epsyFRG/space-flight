import React, { useState, useEffect, useCallback } from "react"
import { useParams, Link } from "react-router-dom"
import {
  Container,
  Row,
  Col,
  Spinner,
  Alert,
  Button,
  Badge,
  Card,
} from "react-bootstrap"
import {
  ArrowLeft,
  Calendar,
  Clock,
  Person,
  BoxArrowUpRight,
  Rocket,
  CalendarEvent,
  ExclamationTriangle,
  ArrowClockwise,
  Star,
} from "react-bootstrap-icons"
import type { ArticleDetailResponse } from "../types/api"
import { SpaceflightNewsAPI } from "../services/api"

interface ArticleDetailState {
  article: ArticleDetailResponse | null
  loading: boolean
  error: string | null
}

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [state, setState] = useState<ArticleDetailState>({
    article: null,
    loading: true,
    error: null,
  })

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString("it-IT", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const loadArticle = useCallback(async () => {
    if (!id) {
      setState((prev) => ({
        ...prev,
        error: "ID articolo non valido",
        loading: false,
      }))
      return
    }

    try {
      setState((prev) => ({ ...prev, loading: true, error: null }))
      const articolo = await SpaceflightNewsAPI.getArticleById(parseInt(id))
      setState((prev) => ({ ...prev, article: articolo, loading: false }))
    } catch {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Errore nel caricamento dell'articolo. Riprova più tardi.",
      }))
    }
  }, [id])

  useEffect(() => {
    loadArticle()
  }, [loadArticle])

  if (state.loading) {
    return (
      <Container className="text-center py-5">
        <div className="d-flex justify-content-center mb-3">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Caricamento...</span>
          </Spinner>
        </div>
        <p className="mt-3 text-muted">
          <ArrowClockwise className="me-2" />
          Caricamento articolo...
        </p>
      </Container>
    )
  }

  if (state.error || !state.article) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>
            <ExclamationTriangle className="me-2" />
            Errore
          </Alert.Heading>
          <p>{state.error || "Articolo non trovato"}</p>
          <div>
            <Button
              variant="outline-danger"
              onClick={loadArticle}
              className="me-2"
            >
              <ArrowClockwise className="me-2" />
              Riprova
            </Button>
            <Link to="/">
              <Button variant="primary">
                <ArrowLeft className="me-2" />
                Torna alla home
              </Button>
            </Link>
          </div>
        </Alert>
      </Container>
    )
  }

  const { article } = state

  return (
    <Container className="py-4">
      <Row className="mb-3">
        <Col>
          <Link
            to="/"
            className="text-decoration-none d-flex align-items-center"
          >
            <ArrowLeft className="me-2" />
            Torna agli articoli
          </Link>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <div className="mb-3">
            <Badge bg="primary" className="me-2">
              {article.news_site}
            </Badge>
            {article.featured && (
              <Badge bg="warning">
                <Star className="me-1" />
                Featured
              </Badge>
            )}
          </div>

          <h1 className="display-5 mb-3">{article.title}</h1>

          <div className="text-muted mb-3">
            <small className="d-flex align-items-center">
              <Calendar className="me-1" />
              Pubblicato il {formatDate(article.published_at)}
              {article.updated_at !== article.published_at && (
                <>
                  <Clock className="ms-3 me-1" />
                  Aggiornato il {formatDate(article.updated_at)}
                </>
              )}
            </small>
          </div>

          {article.authors.length > 0 && (
            <div className="mb-3">
              <strong>
                <Person className="me-2" />
                Autore{article.authors.length > 1 ? "i" : ""}:
              </strong>{" "}
              {article.authors.map((author, index) => (
                <span key={index}>
                  {author.name}
                  {author.socials &&
                    Object.values(author.socials).some((social) => social) && (
                      <span className="text-muted"> (con social media)</span>
                    )}
                  {index < article.authors.length - 1 && ", "}
                </span>
              ))}
            </div>
          )}
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <img
            src={article.image_url}
            alt={article.title}
            className="img-fluid rounded shadow"
            style={{ width: "100%", maxHeight: "500px", objectFit: "cover" }}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "https://via.placeholder.com/800x400?text=No+Image"
            }}
          />
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          <div className="mb-4">
            <h3>Riassunto</h3>
            <p className="lead">{article.summary}</p>
          </div>

          <div className="mb-4">
            <Button
              variant="outline-primary"
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              <BoxArrowUpRight className="me-2" />
              Leggi l'articolo completo
            </Button>
          </div>
        </Col>

        <Col lg={4}>
          {(article.launches.length > 0 || article.events.length > 0) && (
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Informazioni correlate</h5>
              </Card.Header>
              <Card.Body>
                {article.launches.length > 0 && (
                  <div className="mb-3">
                    <h6>Lanci correlati ({article.launches.length})</h6>
                    {article.launches.map((launch, index) => (
                      <div key={index} className="mb-2">
                        <Badge bg="success" className="me-2">
                          <Rocket className="me-1" />
                          Launch
                        </Badge>
                        <small className="text-muted">
                          ID: {launch.launch_id.substring(0, 8)}...
                          <br />
                          Provider: {launch.provider}
                        </small>
                      </div>
                    ))}
                  </div>
                )}

                {article.events.length > 0 && (
                  <div>
                    <h6>Eventi correlati ({article.events.length})</h6>
                    {article.events.map((event, index) => (
                      <div key={index} className="mb-2">
                        <Badge bg="info" className="me-2">
                          <CalendarEvent className="me-1" />
                          Event
                        </Badge>
                        <small className="text-muted">
                          ID: {event.event_id.substring(0, 8)}...
                          <br />
                          Provider: {event.provider}
                        </small>
                      </div>
                    ))}
                  </div>
                )}
              </Card.Body>
            </Card>
          )}

          {article.authors.length > 0 &&
            article.authors.some((author) => author.socials) && (
              <Card>
                <Card.Header>
                  <h5 className="mb-0">Social Media</h5>
                </Card.Header>
                <Card.Body>
                  {article.authors.map(
                    (author, index) =>
                      author.socials && (
                        <div key={index} className="mb-3">
                          <h6>{author.name}</h6>
                          <div className="d-flex flex-wrap gap-2">
                            {author.socials.x && (
                              <Button
                                size="sm"
                                variant="outline-dark"
                                href={author.socials.x}
                                target="_blank"
                                className="social-btn"
                              >
                                X (Twitter)
                              </Button>
                            )}
                            {author.socials.linkedin && (
                              <Button
                                size="sm"
                                variant="outline-primary"
                                href={author.socials.linkedin}
                                target="_blank"
                                className="social-btn"
                              >
                                LinkedIn
                              </Button>
                            )}
                            {author.socials.youtube && (
                              <Button
                                size="sm"
                                variant="outline-danger"
                                href={author.socials.youtube}
                                target="_blank"
                                className="social-btn"
                              >
                                YouTube
                              </Button>
                            )}
                            {author.socials.instagram && (
                              <Button
                                size="sm"
                                variant="outline-warning"
                                href={author.socials.instagram}
                                target="_blank"
                                className="social-btn"
                              >
                                Instagram
                              </Button>
                            )}
                            {author.socials.mastodon && (
                              <Button
                                size="sm"
                                variant="outline-info"
                                href={author.socials.mastodon}
                                target="_blank"
                                className="social-btn"
                              >
                                Mastodon
                              </Button>
                            )}
                            {author.socials.bluesky && (
                              <Button
                                size="sm"
                                variant="outline-secondary"
                                href={author.socials.bluesky}
                                target="_blank"
                                className="social-btn"
                              >
                                Bluesky
                              </Button>
                            )}
                          </div>
                        </div>
                      )
                  )}
                </Card.Body>
              </Card>
            )}
        </Col>
      </Row>
    </Container>
  )
}

export default ArticleDetail
