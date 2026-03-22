<template>
  <div class="max-w-[480px] mx-auto px-4 py-6 text-white min-h-screen">
    <ModeSwitch v-model="mode" />

    <div id="share-target" class="rounded-2xl p-4" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <h1 class="text-2xl font-bold text-center mb-1">🍻 明哥酒量换算器</h1>
      <p class="text-center text-white/50 text-xs mb-4">各种酒之间，按酒精含量换算瓶数</p>

      <!-- Compare mode -->
      <CompareView
        v-if="mode === 'compare'"
        :leftDrink="leftDrink"
        :leftQty="leftQty"
        :rightDrink="rightDrink"
        :rightQty="rightQty"
        :weightFactor="weightFactor"
        @update:leftDrink="leftDrink = $event"
        @update:leftQty="leftQty = $event"
        @update:rightDrink="rightDrink = $event"
        @update:rightQty="rightQty = $event"
        @addCustom="showCustomModal = true"
      />

      <!-- One-to-many mode -->
      <OneToManyView
        v-else
        :inputDrink="leftDrink"
        :inputQty="leftQty"
        :weightFactor="weightFactor"
        :maxResults="sharing ? 5 : 0"
        @update:inputDrink="leftDrink = $event"
        @update:inputQty="leftQty = $event"
        @selectDrink="onSelectFromList"
      />

      <!-- Alcohol info + weight -->
      <div class="mt-4 glass rounded-xl p-3 text-center">
        <div class="text-xs text-white/50">纯酒精摄入量</div>
        <div class="text-xl font-bold text-white">{{ alcoholMl }} ml</div>
        <div class="text-xs text-white/40 mt-1">体重系数 {{ weightFactor }}x</div>
      </div>

      <!-- Watermark -->
      <div class="text-center text-white/30 text-xs mt-3">明哥酒量换算器</div>
    </div>

    <!-- Weight selector -->
    <div class="mt-4">
      <WeightSelector v-model="weightTier" />
    </div>

    <!-- Share button -->
    <div class="mt-4">
      <ShareButton targetId="share-target" @before-share="sharing = true" @after-share="sharing = false" />
    </div>

    <!-- Custom drink modal -->
    <CustomDrinkModal
      :visible="showCustomModal"
      @close="showCustomModal = false"
      @saved="onCustomSaved"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ModeSwitch from './components/ModeSwitch.vue'
import CompareView from './components/CompareView.vue'
import OneToManyView from './components/OneToManyView.vue'
import WeightSelector from './components/WeightSelector.vue'
import ShareButton from './components/ShareButton.vue'
import CustomDrinkModal from './components/CustomDrinkModal.vue'
import { PRESET_DRINKS } from './data/drinks.js'
import { calcAlcoholMl, getWeightFactor, convertDrinks } from './utils/calculator.js'

const mode = ref('compare')
const leftDrink = ref({ ...PRESET_DRINKS[0] })
const leftQty = ref(3)
const rightDrink = ref({ ...PRESET_DRINKS[1] })
const rightQty = ref(convertDrinks(PRESET_DRINKS[0], 3, PRESET_DRINKS[1], 1.0))
const weightTier = ref(70)
const showCustomModal = ref(false)
const sharing = ref(false)

const weightFactor = computed(() => getWeightFactor(weightTier.value))

const alcoholMl = computed(() => {
  return Math.round(calcAlcoholMl(leftDrink.value.volume, leftDrink.value.abv, leftQty.value) * 10) / 10
})

function onSelectFromList(drink) {
  rightDrink.value = { ...drink }
  rightQty.value = convertDrinks(leftDrink.value, leftQty.value, drink, weightFactor.value)
  mode.value = 'compare'
}

function onCustomSaved(drink) {
  rightDrink.value = { ...drink }
  rightQty.value = convertDrinks(leftDrink.value, leftQty.value, drink, weightFactor.value)
}
</script>
