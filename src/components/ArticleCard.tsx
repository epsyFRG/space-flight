import React from "react"
import { Card, Badge } from "react-bootstrap"
import { Link } from "react-router-dom"
import {
  Calendar,
  Person,
  Rocket,
  CalendarEvent,
  Star,
} from "react-bootstrap-icons"
import type { Article } from "../types/api"

interface ArticleCardProps {
  article: Article
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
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

  return (
    <Card className="h-100 shadow-sm hover-shadow article-card">
      <Card.Img
        variant="top"
        src={article.image_url}
        alt={article.title}
        style={{ height: "200px", objectFit: "cover" }}
        onError={(e) => {
          const target = e.target as HTMLImageElement
          target.src = "https://via.placeholder.com/400x200?text=No+Image"
        }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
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

        <Card.Title className="h5 mb-3">
          <Link
            to={`/article/${article.id}`}
            className="text-decoration-none text-dark hover-link"
          >
            {article.title}
          </Link>
        </Card.Title>

        <Card.Text className="text-muted small mb-2 d-flex align-items-center">
          <Calendar className="me-1" size={12} />
          {formatDate(article.published_at)}
        </Card.Text>

        <Card.Text className="flex-grow-1">
          {article.summary.length > 150
            ? `${article.summary.substring(0, 150)}...`
            : article.summary}
        </Card.Text>

        {article.authors.length > 0 && (
          <Card.Text className="text-muted small mt-auto d-flex align-items-center">
            <Person className="me-1" size={12} />
            <strong>Autore:</strong> {article.authors[0].name}
          </Card.Text>
        )}

        <div className="mt-2">
          {article.launches.length > 0 && (
            <Badge bg="success" className="me-1">
              <Rocket className="me-1" size={10} />
              {article.launches.length} Launch
              {article.launches.length > 1 ? "es" : ""}
            </Badge>
          )}
          {article.events.length > 0 && (
            <Badge bg="info">
              <CalendarEvent className="me-1" size={10} />
              {article.events.length} Event
              {article.events.length > 1 ? "s" : ""}
            </Badge>
          )}
        </div>
      </Card.Body>
    </Card>
  )
}

export default ArticleCard
