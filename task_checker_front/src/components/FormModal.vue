<script setup lang="ts">
import { computed } from 'vue'
import GenreBody from './GenreBody.vue'
import TaskBody from './TaskBody.vue'

const showModal = defineModel<boolean>()

const props = defineProps<{
  body: string
}>()

const emit = defineEmits<{
  'close-modal': []
}>()

const closeModal = (): void => {
  emit('close-modal')
}

const component = computed(() => {
  return props.body === 'taskBody' ? TaskBody : GenreBody
})
</script>

<template>
  <Modal v-model="showModal">
    <component :is="component" @close-modal="closeModal" />
  </Modal>
</template>

<style>
.vm {
  height: 75vh;
  padding: 2vw 10vw;
  text-align: center;
  overflow-y: auto;
}
</style>
