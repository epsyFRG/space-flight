// Interfacce per l'API Spaceflight News

export interface Author {
  name: string
  socials: {
    x?: string
    youtube?: string
    instagram?: string
    linkedin?: string
    mastodon?: string
    bluesky?: string
  } | null
}

export interface Launch {
  launch_id: string
  provider: string
}

export interface Event {
  event_id: string
  provider: string
}

export interface Article {
  id: number
  title: string
  authors: Author[]
  url: string
  image_url: string
  news_site: string
  summary: string
  published_at: string
  updated_at: string
  featured: boolean
  launches: Launch[]
  events: Event[]
}

export interface ApiResponse {
  count: number
  next: string | null
  previous: string | null
  results: Article[]
}

export interface ArticleDetailResponse extends Article {}
