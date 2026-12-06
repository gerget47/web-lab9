<script setup lang="ts">
defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <button
    class="button"
    type="button"
    :aria-pressed="modelValue"
    @click="emit('update:modelValue', !modelValue)"
  >
    Тёмная тема
  </button>
</template>
