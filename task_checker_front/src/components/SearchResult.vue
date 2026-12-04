<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import Header from './Header.vue'
import Task from './Task.vue'
import { useTaskStore } from '../stores/TaskStore'

const route = useRoute()
const taskStore = useTaskStore()

// URLのクエリパラメーターから検索キーワードを取得
const searchQuery = computed(() => (route.query.q as string) || '')

// 検索を実行する関数
const performSearch = async (query: string) => {
  try {
    await taskStore.taskSearch(query)
  } catch (error) {
    console.error('検索に失敗しました:', error)
  }
}

// 検索キーワードが変わったら検索を実行
watch(searchQuery, (newQuery) => {
  performSearch(newQuery)
})

onMounted(async () => {
  // 初めの検索を実行
  if (searchQuery.value) {
    await taskStore.taskSearch(searchQuery.value)
  }
})
</script>

<template>
  <div class="main">
    <Header />
    <div class="contents">
      <div class="task_field" v-for="task in taskStore.searchResults" :key="task.id">
        <Task :task="task" />
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
