<template>
  <div>
    <div class="flex gap-2 items-start">
      <div class="flex-1">
        <DrinkCard label="从" :drink="leftDrink" :quantity="leftQty" :showCustom="true" @update:drink="onLeftDrinkChange" @update:quantity="onLeftQtyChange" @addCustom="$emit('addCustom')" />
      </div>
      <div class="flex items-center pt-16 text-white/60 text-xl">⇄</div>
      <div class="flex-1">
        <DrinkCard label="到" :drink="rightDrink" :quantity="rightQty" :showCustom="true" @update:drink="onRightDrinkChange" @update:quantity="onRightQtyChange" @addCustom="$emit('addCustom')" />
      </div>
    </div>
    <div v-if="bloatingWarning" class="mt-3 glass rounded-lg p-3 text-yellow-200 text-xs text-center">⚠️ {{ bloatingWarning }}</div>
    <ResultTags :inputDrink="leftDrink" :inputQty="leftQty" :weightFactor="weightFactor" :excludeId="rightDrink.id" class="mt-4" />
  </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import DrinkCard from './DrinkCard.vue'
import ResultTags from './ResultTags.vue'
import { convertDrinks, getBloatingWarning } from '../utils/calculator.js'

const props = defineProps({
  leftDrink: { type: Object, required: true },
  leftQty: { type: Number, required: true },
  rightDrink: { type: Object, required: true },
  rightQty: { type: Number, required: true },
  weightFactor: { type: Number, required: true },
})

const emit = defineEmits(['update:leftDrink', 'update:leftQty', 'update:rightDrink', 'update:rightQty', 'addCustom'])

const bloatingWarning = computed(() => getBloatingWarning(props.rightDrink, props.rightQty))

let syncing = false

function onLeftDrinkChange(drink) {
  emit('update:leftDrink', drink)
  const result = convertDrinks(drink, props.leftQty, props.rightDrink, props.weightFactor)
  emit('update:rightQty', result)
}

function onLeftQtyChange(qty) {
  if (syncing) return
  syncing = true
  emit('update:leftQty', qty)
  const result = convertDrinks(props.leftDrink, qty, props.rightDrink, props.weightFactor)
  emit('update:rightQty', result)
  syncing = false
}

function onRightQtyChange(qty) {
  if (syncing) return
  syncing = true
  emit('update:rightQty', qty)
  const result = convertDrinks(props.rightDrink, qty, props.leftDrink, props.weightFactor)
  emit('update:leftQty', result)
  syncing = false
}

function onRightDrinkChange(drink) {
  emit('update:rightDrink', drink)
  const result = convertDrinks(props.leftDrink, props.leftQty, drink, props.weightFactor)
  emit('update:rightQty', result)
}

watch(() => props.weightFactor, () => {
  const result = convertDrinks(props.leftDrink, props.leftQty, props.rightDrink, props.weightFactor)
  emit('update:rightQty', result)
})
</script>
