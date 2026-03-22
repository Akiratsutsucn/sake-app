<template>
  <div>
    <DrinkCard
      label="我喝了"
      :drink="inputDrink"
      :quantity="inputQty"
      @update:drink="$emit('update:inputDrink', $event)"
      @update:quantity="$emit('update:inputQty', $event)"
    />
    <div class="mt-4 space-y-2">
      <div class="text-xs text-white/50">相当于</div>
      <div
        v-for="r in results"
        :key="r.drink.id"
        @click="$emit('selectDrink', r.drink)"
        class="glass rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-white/20 transition-all"
      >
        <div class="flex items-center gap-2">
          <span class="text-xl">{{ r.drink.emoji }}</span>
          <div>
            <div class="text-sm text-white font-medium">{{ r.drink.name }}</div>
            <div class="text-xs text-white/50">{{ r.drink.abv }}{{ r.drink.abvUnit }} · {{ r.drink.volume }}ml</div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-lg font-bold text-white">{{ r.amount }}</div>
          <div class="text-xs text-white/50">{{ r.drink.unit }}</div>
        </div>
      </div>
      <div
        v-for="w in bloatingWarnings"
        :key="w"
        class="glass rounded-lg p-2 text-yellow-200 text-xs text-center"
      >
        ⚠️ {{ w }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import DrinkCard from './DrinkCard.vue'
import { PRESET_DRINKS } from '../data/drinks.js'
import { convertDrinks, getBloatingWarning } from '../utils/calculator.js'

const props = defineProps({
  inputDrink: { type: Object, required: true },
  inputQty: { type: Number, required: true },
  weightFactor: { type: Number, required: true },
  maxResults: { type: Number, default: 0 },
})

defineEmits(['update:inputDrink', 'update:inputQty', 'selectDrink'])

const results = computed(() => {
  const all = PRESET_DRINKS
    .filter(d => d.id !== props.inputDrink.id)
    .map(d => ({
      drink: d,
      amount: convertDrinks(props.inputDrink, props.inputQty, d, props.weightFactor),
    }))
    .filter(r => r.amount > 0)
  return props.maxResults > 0 ? all.slice(0, props.maxResults) : all
})

const bloatingWarnings = computed(() => {
  return results.value
    .map(r => getBloatingWarning(r.drink, r.amount))
    .filter(Boolean)
})
</script>
