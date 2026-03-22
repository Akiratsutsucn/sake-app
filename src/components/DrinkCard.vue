<template>
  <div class="glass rounded-xl p-4 space-y-3">
    <div class="text-xs text-white/60">{{ label }}</div>

    <!-- Drink selector -->
    <select
      :value="drink.id"
      @change="onDrinkChange($event.target.value)"
      class="w-full bg-white/10 text-white rounded-lg px-3 py-2 text-sm outline-none appearance-none cursor-pointer"
    >
      <optgroup v-for="group in drinkGroups" :key="group.label" :label="group.label">
        <option v-for="d in group.drinks" :key="d.id" :value="d.id" class="bg-gray-800">
          {{ d.emoji }} {{ d.name }}
        </option>
      </optgroup>
      <option value="__custom__" class="bg-gray-800">➕ 自定义...</option>
    </select>

    <!-- ABV control -->
    <div class="flex items-center gap-2">
      <span class="text-xs text-white/50 w-12 shrink-0">酒精度</span>
      <input
        type="range"
        :value="drink.abv"
        @input="$emit('update:drink', { ...drink, abv: Number($event.target.value) })"
        min="0.1" max="75" step="0.1"
        class="flex-1 accent-purple-300"
      />
      <span class="text-xs text-white w-14 text-right">{{ drink.abv }}{{ drink.abvUnit || '%' }}</span>
    </div>

    <!-- Volume control -->
    <div class="flex items-center gap-2">
      <span class="text-xs text-white/50 w-12 shrink-0">容量</span>
      <input
        type="range"
        :value="drink.volume"
        @input="$emit('update:drink', { ...drink, volume: Number($event.target.value) })"
        min="10" max="5000" step="10"
        class="flex-1 accent-purple-300"
      />
      <span class="text-xs text-white w-14 text-right">{{ drink.volume }}ml</span>
    </div>

    <!-- Quantity control -->
    <div class="flex items-center justify-center gap-4">
      <button
        @click="changeQty(-0.5)"
        :disabled="quantity <= 0.5"
        class="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 disabled:opacity-30"
      >−</button>
      <span class="text-2xl font-bold text-white min-w-[3rem] text-center">{{ quantity }}</span>
      <button
        @click="changeQty(0.5)"
        :disabled="quantity >= 99"
        class="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 disabled:opacity-30"
      >+</button>
      <span class="text-sm text-white/60">{{ drink.unit || '瓶' }}</span>
    </div>
  </div>
</template>

<script setup>
import { PRESET_DRINKS, DRINK_CATEGORIES } from '../data/drinks.js'
import { getCustomDrinks } from '../utils/storage.js'
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, default: '' },
  drink: { type: Object, required: true },
  quantity: { type: Number, required: true },
  showCustom: { type: Boolean, default: false },
})

const emit = defineEmits(['update:drink', 'update:quantity', 'addCustom'])

const drinkGroups = computed(() => {
  const groups = {}
  for (const d of PRESET_DRINKS) {
    const label = DRINK_CATEGORIES[d.category] || '其他'
    if (!groups[label]) groups[label] = { label, drinks: [] }
    groups[label].drinks.push(d)
  }
  if (props.showCustom) {
    const custom = getCustomDrinks()
    if (custom.length > 0) {
      groups['自定义'] = { label: '自定义', drinks: custom }
    }
  }
  return Object.values(groups)
})

function onDrinkChange(id) {
  if (id === '__custom__') {
    emit('addCustom')
    return
  }
  const allDrinks = [...PRESET_DRINKS, ...getCustomDrinks()]
  const found = allDrinks.find(d => d.id === id)
  if (found) emit('update:drink', { ...found })
}

function changeQty(delta) {
  const next = Math.max(0.5, Math.min(99, props.quantity + delta))
  emit('update:quantity', next)
}
</script>
