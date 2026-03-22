<template>
  <div class="glass rounded-xl p-3">
    <div class="text-xs text-white/60 mb-2">体重系数</div>
    <div class="flex gap-2">
      <button
        v-for="tier in tiers"
        :key="tier.value"
        @click="$emit('update:modelValue', tier.value)"
        class="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
        :class="modelValue === tier.value
          ? 'bg-white/30 text-white'
          : 'bg-white/5 text-white/50 hover:bg-white/10'"
      >
        {{ tier.label }}
      </button>
    </div>
    <div class="text-xs text-white/40 mt-1 text-center">
      系数 {{ currentFactor }}x — 体重越大酒量越好
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getWeightFactor } from '../utils/calculator.js'

const props = defineProps({
  modelValue: { type: Number, required: true },
})
defineEmits(['update:modelValue'])

const tiers = [
  { value: 50, label: '<60kg' },
  { value: 70, label: '60-80kg' },
  { value: 90, label: '80-100kg' },
  { value: 110, label: '>100kg' },
]

const currentFactor = computed(() => getWeightFactor(props.modelValue))
</script>
