export interface TaskData {
  id: number
  name: string
  explanation: string
  deadlineDate: string
  image_url: string | null
  status: number
  genreId: number
}

export interface NewTaskData {
  name: string
  explanation: string
  deadlineDate: string
  image_url: File | undefined
  status: number
  genreId: number
}
