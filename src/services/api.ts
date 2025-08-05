import type { ApiResponse, ArticleDetailResponse } from "../types/api"

const BASE_URL = "https://api.spaceflightnewsapi.net/v4"

export class SpaceflightNewsAPI {
  static async getArticles(
    limit: number = 10,
    offset: number = 0
  ): Promise<ApiResponse> {
    try {
      const response = await fetch(
        `${BASE_URL}/articles?limit=${limit}&offset=${offset}`
      )
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error("Error fetching articles:", error)
      throw error
    }
  }

  static async getArticleById(id: number): Promise<ArticleDetailResponse> {
    try {
      const response = await fetch(`${BASE_URL}/articles/${id}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error("Error fetching article:", error)
      throw error
    }
  }
}
