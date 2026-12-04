import { ref } from 'vue'
import { defineStore } from 'pinia'
import api from '../api/axios'
import type { Genre } from '../types/genre'

export const useGenreStore = defineStore('genre', () => {
  const genres = ref<Genre[]>([])

  async function fetchAllGenres() {
    try {
      const response = await api.get<Genre[]>('/genres')
      genres.value = response.data
    } catch (error) {
      console.log('ジャンルデータの取得ができませんでした', error)
    }
  }

  return { genres, fetchAllGenres }
})
