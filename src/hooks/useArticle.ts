import { useState, useEffect, useCallback } from "react"
import { ArticleDetailResponse } from "../types/api"
import { SpaceflightNewsAPI } from "../services/api"

interface UseArticleState {
  article: ArticleDetailResponse | null
  loading: boolean
  error: string | null
}

interface UseArticleReturn extends UseArticleState {
  refetch: () => void
}

export const useArticle = (id: string | undefined): UseArticleReturn => {
  const [state, setState] = useState<UseArticleState>({
    article: null,
    loading: true,
    error: null,
  })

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
      const article = await SpaceflightNewsAPI.getArticleById(parseInt(id))
      setState((prev) => ({ ...prev, article, loading: false }))
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Errore nel caricamento dell'articolo. Riprova più tardi.",
      }))
    }
  }, [id])

  const refetch = useCallback(() => {
    loadArticle()
  }, [loadArticle])

  useEffect(() => {
    loadArticle()
  }, [loadArticle])

  return {
    ...state,
    refetch,
  }
}
