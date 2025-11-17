<template>
  <button
    type="button"
  @click="$emit('click', $event)"
    class="px-4 py-2 bg-coca-red text-coca-white rounded hover:bg-coca-red-dark transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-coca-red"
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
