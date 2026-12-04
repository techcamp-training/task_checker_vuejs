import { ref } from 'vue'
import { defineStore } from 'pinia'
import api from '../api/axios'
import type { TaskData, NewTaskData } from '../types/task'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<TaskData[]>([])
  const filteredTasks = ref<TaskData[]>([])
  const selectedGenreId = ref(0)
  const searchResults = ref<TaskData[]>([])

  async function fetchAllTasks() {
    try {
      const response = await api.get<TaskData[]>('/tasks')
      tasks.value = response.data
      filterTasks(0)
    } catch (error) {
      console.log('タスクデータの取得ができませんでした', error)
    }
  }

  // 選んだジャンルのタスクだけを取り出す
  function filterTasks(genreId: number): void {
    selectedGenreId.value = genreId
    if (genreId === 0) {
      filteredTasks.value = [...tasks.value]
    } else {
      filteredTasks.value = tasks.value.filter((task) => task.genreId === genreId)
    }
  }

  async function addTask(newTask: NewTaskData) {
    try {
      const formData = new FormData()
      formData.append('name', newTask.name)
      formData.append('explanation', newTask.explanation)
      formData.append('deadlineDate', newTask.deadlineDate)
      formData.append('status', String(newTask.status))
      formData.append('genreId', String(newTask.genreId))
      if (newTask.image_url) {
        formData.append('image_url', newTask.image_url)
      }

      const response = await api.post<TaskData>('/tasks', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      const addedTask = response.data
      tasks.value.push(addedTask)
      filterTasks(selectedGenreId.value)
    } catch (error) {
      console.log('タスクデータの保存ができませんでした', error)
    }
  }

  async function taskSearch(query: string) {
    if (!query) return
    try {
      const response = await api.get<TaskData[]>('/search', {
        params: { q: query },
      })
      // 検索結果を保存
      searchResults.value = response.data
    } catch (error) {
      console.error('検索に失敗しました:', error)
    }
  }

  return { tasks, filteredTasks, searchResults, fetchAllTasks, filterTasks, addTask, taskSearch }
})
