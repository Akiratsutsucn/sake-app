<template>
  <div class="flex justify-center gap-2 mb-4">
    <button
      v-for="m in modes"
      :key="m.value"
      @click="$emit('update:modelValue', m.value)"
      class="px-4 py-2 rounded-full text-sm font-medium transition-all"
      :class="modelValue === m.value
        ? 'bg-white/30 text-white shadow-lg'
        : 'bg-white/10 text-white/60 hover:bg-white/15'"
    >
      {{ m.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, required: true },
})
defineEmits(['update:modelValue'])

const modes = [
  { value: 'compare', label: '两两对比' },
  { value: 'oneToMany', label: '一对多' },
]
</script>
