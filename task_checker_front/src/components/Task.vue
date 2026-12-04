<script setup lang="ts">
import { computed } from 'vue'
import type { TaskData } from '../types/task'

const props = defineProps<{
  task: TaskData
}>()

const formattedDeadlineDate = computed(() => {
  // propsで受け取ったtask.deadlineDateをDateオブジェクトに変換する
  const date = new Date(props.task.deadlineDate)

  // 変換したDateオブジェクトを、日本の日付の形式に変換する
  return date.toLocaleDateString('ja-JP')
})

const taskStyle = computed(() => {
  // 期限が今より後ならtrue、今より前ならfalseになる
  const isDeadlineAfterToday = new Date(props.task.deadlineDate) > new Date()
  // 期限が過ぎていたら、背景を赤くする
  return {
    backgroundColor: isDeadlineAfterToday ? 'white' : 'rgb(250, 194, 194)',
  }
})
</script>

<template>
  <div class="task" :style="taskStyle">
    <span class="task_date">{{ formattedDeadlineDate }}</span>
    <div class="task_text_contents">
      <h3 class="task_title">{{ task.name }}</h3>
      <p class="task_sentence">{{ task.explanation }}</p>
      <div v-if="task.image_url" class="image-container">
        <div class="image-wrapper">
          <img
            :src="task.image_url"
            class="task-image"
          />
        </div>
      </div>
    </div>
    <div class="task_input_contents">
      <select class="status_select" :value="task.status">
        <option value="0">ToDo</option>
        <option value="1">Pending</option>
        <option value="2">Doing(ToDay)</option>
        <option value="3">WIP</option>
        <option value="4">Check</option>
        <option value="5">Done</option>
      </select>
    </div>
  </div>
</template>

<style>
.task {
  background-color: white;
  max-height: 350px;
  width: 300px;
  margin-bottom: 20px;
  border-radius: 5px;
  box-shadow: 0 5px 5px rgba(0, 0, 0, 0.1);
  position: relative;
  cursor: pointer;
  top: 0;
  transition: top left ease 0.2s;
}

.task:hover {
  top: -2px;
  left: -2px;
  box-shadow: 0 5px 8px rgba(0, 0, 0, 0.1);
}

.task_text_contents {
  padding: 30px 45px 0 20px;
}

.task_title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(70, 70, 70);
  font-size: 15px;
  margin-bottom: 10px;
}

.task_sentence {
  overflow: hidden;
  color: rgb(70, 70, 70);
  font-size: 12px;
  text-align: start;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.task_date {
  position: absolute;
  top: 20px;
  left: 20px;
  color: rgb(133, 133, 133);
  font-size: 11px;
}

.task_input_contents {
  padding: 0 20px 20px 20px;
}

.status_select {
  width: 150px;
  height: 25px;
  font-size: 15px;
  color: rgb(70, 70, 70);
  border: none;
  border-bottom: thin solid #cfcfcf;
  outline: none;
  cursor: pointer;
}

.image-container {
  width: 100px;
  height: 100px;
  overflow: hidden;
  margin-left: 20px;
}

.image-wrapper {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.task-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
