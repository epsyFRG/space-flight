import { useState, useEffect, useCallback } from "react"
import { Article, ApiResponse } from "../types/api"
import { SpaceflightNewsAPI } from "../services/api"

interface UseArticlesState {
  articles: Article[]
  loading: boolean
  error: string | null
  hasMore: boolean
  offset: number
}

interface UseArticlesReturn extends UseArticlesState {
  loadMore: () => void
  refresh: () => void
}

export const useArticles = (
  articlesPerPage: number = 12
): UseArticlesReturn => {
  const [state, setState] = useState<UseArticlesState>({
    articles: [],
    loading: true,
    error: null,
    hasMore: true,
    offset: 0,
  })

  const loadArticles = useCallback(
    async (offset: number = 0, append: boolean = false) => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }))

        const response: ApiResponse = await SpaceflightNewsAPI.getArticles(
          articlesPerPage,
          offset
        )

        setState((prev) => ({
          ...prev,
          articles: append
            ? [...prev.articles, ...response.results]
            : response.results,
          loading: false,
          hasMore: response.next !== null,
          offset: offset,
        }))
      } catch (error) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: "Errore nel caricamento degli articoli. Riprova più tardi.",
        }))
      }
    },
    [articlesPerPage]
  )

  const loadMore = useCallback(() => {
    const newOffset = state.offset + articlesPerPage
    loadArticles(newOffset, true)
    setState((prev) => ({ ...prev, offset: newOffset }))
  }, [state.offset, articlesPerPage, loadArticles])

  const refresh = useCallback(() => {
    setState((prev) => ({ ...prev, offset: 0 }))
    loadArticles(0, false)
  }, [loadArticles])

  useEffect(() => {
    loadArticles()
  }, [loadArticles])

  return {
    ...state,
    loadMore,
    refresh,
  }
}
