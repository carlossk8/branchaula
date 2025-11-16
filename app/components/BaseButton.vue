<template>
  <button
    type="button"
  @click="$emit('click', $event)"
    class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    {{ text }}
  </button>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

defineProps({
  text: {
    type: String,
    required: true
  }
})
</script>
