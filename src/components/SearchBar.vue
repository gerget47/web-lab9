<script setup lang="ts">
defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function onInput(event: Event) {
  if (event.target instanceof HTMLInputElement)
    emit('update:modelValue', event.target.value)
}
</script>

<template>
  <label class="app__search"
    >Поиск по названию
    <input class="field" type="search" :value="modelValue" @input="onInput" />
  </label>
</template>
