<template>
  <div v-if="results.length" class="space-y-2">
    <div class="text-xs text-white/50">其他酒类换算</div>
    <div class="flex flex-wrap gap-2">
      <button v-for="r in results" :key="r.drink.id" @click="$emit('select', r.drink)" class="glass rounded-lg px-3 py-1.5 text-xs text-white/80 hover:bg-white/20 transition-all">
        {{ r.drink.emoji }} {{ r.drink.name }} {{ r.amount }}{{ r.drink.unit }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { PRESET_DRINKS } from '../data/drinks.js'
import { convertDrinks } from '../utils/calculator.js'

const props = defineProps({
  inputDrink: { type: Object, required: true },
  inputQty: { type: Number, required: true },
  weightFactor: { type: Number, required: true },
  excludeId: { type: String, default: '' },
})

defineEmits(['select'])

const results = computed(() => {
  return PRESET_DRINKS
    .filter(d => d.id !== props.inputDrink.id && d.id !== props.excludeId)
    .map(d => ({ drink: d, amount: convertDrinks(props.inputDrink, props.inputQty, d, props.weightFactor) }))
    .filter(r => r.amount > 0)
})
</script>
