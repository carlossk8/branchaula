<template>
  <input
    :type="type"
    :placeholder="placeholder"
    :value="modelValue"
  @input="$emit('update:modelValue', ($event.target as HTMLInputElement)?.value)"
    class="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
  />
</template>

<script setup lang="ts">
defineProps({
  modelValue: String,
  placeholder: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  }
})
</script>
