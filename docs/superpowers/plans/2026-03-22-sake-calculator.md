# 明哥酒量换算器 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first web app that converts between different alcohol types based on alcohol content, with weight coefficient support and share functionality.

**Architecture:** Vue 3 SPA with component-based UI. Data layer (`drinks.js`, `calculator.js`) is pure JS with no framework dependency. Components split by feature: mode switch, drink card, compare view, one-to-many view, weight selector, share. State managed via Vue 3 reactivity (ref/reactive) in App.vue — no Vuex/Pinia needed for this scale.

**Tech Stack:** Vue 3 + Vite, Tailwind CSS, html2canvas, Vitest for testing

---

## File Map

| File | Responsibility |
|------|---------------|
| `src/data/drinks.js` | Preset drink database with category, abv, volume, emoji, unit labels |
| `src/utils/calculator.js` | Pure functions: alcohol amount, conversion, weight coefficient, bloating check |
| `src/utils/share.js` | Generate share image via html2canvas |
| `src/utils/storage.js` | localStorage wrapper for custom drinks |
| `src/components/ModeSwitch.vue` | Toggle between one-to-many and compare modes |
| `src/components/DrinkCard.vue` | Drink selector + abv/volume/quantity controls |
| `src/components/CompareView.vue` | Two-drink comparison layout with bidirectional sync |
| `src/components/OneToManyView.vue` | Single input + results list for all preset drinks |
| `src/components/ResultTags.vue` | Bottom tags showing other drink equivalents (compare mode only) |
| `src/components/WeightSelector.vue` | Weight tier selector (4 tiers) |
| `src/components/ShareButton.vue` | Share button + image preview modal |
| `src/components/CustomDrinkModal.vue` | Modal for adding/editing custom drinks |
| `src/App.vue` | Root component, state management, mode routing |
| `src/main.js` | Vue app entry point |
| `src/style.css` | Tailwind imports + custom gradient/glass styles |
| `index.html` | HTML shell with viewport meta for mobile |
| `package.json` | Dependencies and scripts |
| `vite.config.js` | Vite config |
| `tailwind.config.js` | Tailwind config |
| `tests/calculator.test.js` | Unit tests for calculator logic |
| `tests/storage.test.js` | Unit tests for localStorage wrapper |

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.js`, `src/App.vue`, `src/style.css`

- [ ] **Step 1: Initialize project with package.json**

```json
{
  "name": "sake-app",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "vue": "^3.5.0",
    "html2canvas": "^1.4.1"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "vite": "^6.0.0",
    "vitest": "^3.0.0",
    "jsdom": "^26.0.0"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run: `cd E:/Workspace/claude/sake-app && npm install`
Expected: node_modules created, no errors

- [ ] **Step 3: Create vite.config.js**

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
  },
})
```

- [ ] **Step 4: Create tailwind.config.js and postcss.config.js**

`tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

`postcss.config.js`:
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 5: Create index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>明哥酒量换算器</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍻</text></svg>">
</head>
<body class="min-h-screen">
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

- [ ] **Step 6: Create src/style.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.glass {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.glass-strong {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}
```

- [ ] **Step 7: Create src/main.js and src/App.vue skeleton**

`src/main.js`:
```js
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

createApp(App).mount('#app')
```

`src/App.vue`:
```vue
<template>
  <div class="max-w-[480px] mx-auto px-4 py-6 text-white min-h-screen">
    <h1 class="text-2xl font-bold text-center mb-4">🍻 明哥酒量换算器</h1>
    <p class="text-center opacity-70">开发中...</p>
  </div>
</template>
```

- [ ] **Step 8: Verify dev server starts**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds, dist/ directory created

- [ ] **Step 9: Commit**

```bash
cd E:/Workspace/claude/sake-app && git init && git add -A && git commit -m "feat: project scaffolding with Vue 3 + Vite + Tailwind"
```

---
## Task 2: Drink Data & Calculator Logic

**Files:**
- Create: `src/data/drinks.js`, `src/utils/calculator.js`, `tests/calculator.test.js`

- [ ] **Step 1: Write calculator tests**

Create `tests/calculator.test.js`:
```js
import { describe, it, expect } from 'vitest'
import {
  calcAlcoholMl,
  convertDrinks,
  getWeightFactor,
  getBloatingWarning,
} from '../src/utils/calculator.js'

describe('calcAlcoholMl', () => {
  it('calculates pure alcohol in ml', () => {
    // 500ml × 4% = 20ml alcohol per bottle, 3 bottles = 60ml
    expect(calcAlcoholMl(500, 4, 3)).toBeCloseTo(60)
  })

  it('handles baijiu degrees as percentage', () => {
    // 500ml × 52% = 260ml per bottle, 1 bottle
    expect(calcAlcoholMl(500, 52, 1)).toBeCloseTo(260)
  })
})

describe('convertDrinks', () => {
  it('converts beer to baijiu', () => {
    // 3 beers (500ml, 4%) = 60ml alcohol
    // baijiu (500ml, 52%) = 260ml per bottle
    // 60 / 260 = 0.2 (rounded to 1 decimal)
    const result = convertDrinks(
      { volume: 500, abv: 4 }, 3,
      { volume: 500, abv: 52 },
      1.0
    )
    expect(result).toBe(0.2)
  })

  it('applies weight factor', () => {
    const result = convertDrinks(
      { volume: 500, abv: 4 }, 3,
      { volume: 500, abv: 52 },
      1.2
    )
    // 60 / 260 * 1.2 = 0.3 (rounded)
    expect(result).toBe(0.3)
  })

  it('returns 0 when output abv is 0', () => {
    const result = convertDrinks(
      { volume: 500, abv: 4 }, 3,
      { volume: 500, abv: 0 },
      1.0
    )
    expect(result).toBe(0)
  })
})

describe('getWeightFactor', () => {
  it('returns 0.8 for <60kg', () => {
    expect(getWeightFactor(50)).toBe(0.8)
  })
  it('returns 1.0 for 60-80kg', () => {
    expect(getWeightFactor(70)).toBe(1.0)
  })
  it('returns 1.2 for 80-100kg', () => {
    expect(getWeightFactor(90)).toBe(1.2)
  })
  it('returns 1.35 for >100kg', () => {
    expect(getWeightFactor(110)).toBe(1.35)
  })
  it('returns 1.0 for boundary 60kg', () => {
    expect(getWeightFactor(60)).toBe(1.0)
  })
  it('returns 1.2 for boundary 80kg', () => {
    expect(getWeightFactor(80)).toBe(1.2)
  })
  it('returns 1.35 for boundary 100kg', () => {
    expect(getWeightFactor(100)).toBe(1.35)
  })
})

describe('getBloatingWarning', () => {
  it('returns warning for beer > 2 bottles', () => {
    const drink = { name: '青岛啤酒', category: 'beer', volume: 500 }
    const warning = getBloatingWarning(drink, 3)
    expect(warning).toContain('1500ml')
  })
  it('returns null for beer <= 2 bottles', () => {
    const drink = { name: '啤酒', category: 'beer', volume: 500 }
    expect(getBloatingWarning(drink, 2)).toBeNull()
  })
  it('returns null for non-beer', () => {
    const drink = { name: '白酒', category: 'baijiu', volume: 500 }
    expect(getBloatingWarning(drink, 5)).toBeNull()
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd E:/Workspace/claude/sake-app && npx vitest run`
Expected: All tests FAIL (modules not found)

- [ ] **Step 3: Create src/data/drinks.js**

```js
export const DRINK_CATEGORIES = {
  beer: '啤酒类',
  baijiu: '白酒类',
  wine: '葡萄酒类',
  huangjiu: '黄酒类',
  sake: '清酒类',
  soju: '韩国烧酒',
  spirit: '洋酒类',
}

export const PRESET_DRINKS = [
  // 常见酒类
  { id: 'beer', name: '啤酒', emoji: '🍺', category: 'beer', abv: 4, volume: 500, unit: '瓶', abvUnit: '%' },
  { id: 'baijiu', name: '白酒', emoji: '🥃', category: 'baijiu', abv: 52, volume: 500, unit: '瓶', abvUnit: '°' },
  { id: 'wine', name: '红酒', emoji: '🍷', category: 'wine', abv: 13, volume: 750, unit: '瓶', abvUnit: '%' },
  { id: 'huangjiu', name: '黄酒', emoji: '🍶', category: 'huangjiu', abv: 14, volume: 500, unit: '瓶', abvUnit: '%' },
  { id: 'sake', name: '清酒', emoji: '🍶', category: 'sake', abv: 15, volume: 300, unit: '瓶', abvUnit: '%' },

  // 具体品牌
  { id: 'tsingtao', name: '青岛啤酒', emoji: '🍺', category: 'beer', abv: 4, volume: 500, unit: '瓶', abvUnit: '%' },
  { id: 'snow', name: '雪花啤酒', emoji: '🍺', category: 'beer', abv: 3.3, volume: 500, unit: '瓶', abvUnit: '%' },
  { id: 'budweiser', name: '百威', emoji: '🍺', category: 'beer', abv: 5, volume: 500, unit: '瓶', abvUnit: '%' },
  { id: 'maotai', name: '茅台', emoji: '🥃', category: 'baijiu', abv: 53, volume: 500, unit: '瓶', abvUnit: '°' },
  { id: 'wuliangye', name: '五粮液', emoji: '🥃', category: 'baijiu', abv: 52, volume: 500, unit: '瓶', abvUnit: '°' },
  { id: 'jiangxiaobai', name: '江小白', emoji: '🥃', category: 'baijiu', abv: 40, volume: 100, unit: '瓶', abvUnit: '°' },
  { id: 'niulanshan', name: '牛栏山', emoji: '🥃', category: 'baijiu', abv: 42, volume: 500, unit: '瓶', abvUnit: '°' },
  { id: 'erguotou', name: '二锅头', emoji: '🥃', category: 'baijiu', abv: 56, volume: 500, unit: '瓶', abvUnit: '°' },

  // 韩国烧酒
  { id: 'jinro', name: '真露', emoji: '🍸', category: 'soju', abv: 16.5, volume: 360, unit: '瓶', abvUnit: '%' },
  { id: 'chamisul', name: '初饮初乐', emoji: '🍸', category: 'soju', abv: 12, volume: 360, unit: '瓶', abvUnit: '%' },

  // 洋酒
  { id: 'whisky', name: '威士忌', emoji: '🥃', category: 'spirit', abv: 40, volume: 700, unit: '瓶', abvUnit: '%' },
  { id: 'vodka', name: '伏特加', emoji: '🍸', category: 'spirit', abv: 40, volume: 700, unit: '瓶', abvUnit: '%' },
  { id: 'rum', name: '朗姆酒', emoji: '🍹', category: 'spirit', abv: 40, volume: 700, unit: '瓶', abvUnit: '%' },
  { id: 'gin', name: '金酒', emoji: '🍸', category: 'spirit', abv: 40, volume: 700, unit: '瓶', abvUnit: '%' },
]
```

- [ ] **Step 4: Create src/utils/calculator.js**

```js
export function calcAlcoholMl(volumeMl, abvPercent, quantity) {
  return volumeMl * (abvPercent / 100) * quantity
}

export function convertDrinks(inputDrink, inputQty, outputDrink, weightFactor) {
  const inputAlcohol = calcAlcoholMl(inputDrink.volume, inputDrink.abv, inputQty)
  const outputPerUnit = calcAlcoholMl(outputDrink.volume, outputDrink.abv, 1)
  if (outputPerUnit === 0) return 0
  const raw = (inputAlcohol / outputPerUnit) * weightFactor
  return Math.round(raw * 10) / 10
}

export function getWeightFactor(weightKg) {
  if (weightKg < 60) return 0.8
  if (weightKg < 80) return 1.0
  if (weightKg < 100) return 1.2
  return 1.35
}

export function getBloatingWarning(drink, quantity) {
  if (drink.category !== 'beer' || quantity <= 2) return null
  const totalMl = Math.round(drink.volume * quantity)
  return `${quantity}瓶${drink.name}=${totalMl}ml液体，胃部压力较大`
}
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `cd E:/Workspace/claude/sake-app && npx vitest run`
Expected: All tests PASS

- [ ] **Step 6: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: drink database and calculator logic with tests"
```

---

## Task 3: localStorage Wrapper for Custom Drinks

**Files:**
- Create: `src/utils/storage.js`, `tests/storage.test.js`

- [ ] **Step 1: Write storage tests**

Create `tests/storage.test.js`:
```js
import { describe, it, expect, beforeEach } from 'vitest'
import { getCustomDrinks, saveCustomDrink, deleteCustomDrink } from '../src/utils/storage.js'

beforeEach(() => {
  localStorage.clear()
})

describe('custom drinks storage', () => {
  it('returns empty array when no custom drinks', () => {
    expect(getCustomDrinks()).toEqual([])
  })

  it('saves and retrieves a custom drink', () => {
    const drink = { id: 'custom-1', name: '精酿IPA', abv: 6.5, volume: 330, unit: '瓶' }
    saveCustomDrink(drink)
    const drinks = getCustomDrinks()
    expect(drinks).toHaveLength(1)
    expect(drinks[0].name).toBe('精酿IPA')
  })

  it('updates existing custom drink', () => {
    const drink = { id: 'custom-1', name: '精酿IPA', abv: 6.5, volume: 330, unit: '瓶' }
    saveCustomDrink(drink)
    saveCustomDrink({ ...drink, abv: 7.0 })
    const drinks = getCustomDrinks()
    expect(drinks).toHaveLength(1)
    expect(drinks[0].abv).toBe(7.0)
  })

  it('deletes a custom drink', () => {
    saveCustomDrink({ id: 'custom-1', name: 'A', abv: 5, volume: 500, unit: '瓶' })
    saveCustomDrink({ id: 'custom-2', name: 'B', abv: 10, volume: 300, unit: '瓶' })
    deleteCustomDrink('custom-1')
    const drinks = getCustomDrinks()
    expect(drinks).toHaveLength(1)
    expect(drinks[0].id).toBe('custom-2')
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd E:/Workspace/claude/sake-app && npx vitest run tests/storage.test.js`
Expected: FAIL

- [ ] **Step 3: Implement storage.js**

```js
const STORAGE_KEY = 'sake-app-custom-drinks'

export function getCustomDrinks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveCustomDrink(drink) {
  const drinks = getCustomDrinks()
  const index = drinks.findIndex(d => d.id === drink.id)
  if (index >= 0) {
    drinks[index] = drink
  } else {
    drinks.push(drink)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drinks))
}

export function deleteCustomDrink(id) {
  const drinks = getCustomDrinks().filter(d => d.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drinks))
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd E:/Workspace/claude/sake-app && npx vitest run tests/storage.test.js`
Expected: All PASS

- [ ] **Step 5: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: localStorage wrapper for custom drinks with tests"
```

---
## Task 4: ModeSwitch & WeightSelector Components

**Files:**
- Create: `src/components/ModeSwitch.vue`, `src/components/WeightSelector.vue`

- [ ] **Step 1: Create ModeSwitch.vue**

```vue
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
```

- [ ] **Step 2: Create WeightSelector.vue**

```vue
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
```

- [ ] **Step 3: Verify build**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: ModeSwitch and WeightSelector components"
```

---

## Task 5: DrinkCard Component

**Files:**
- Create: `src/components/DrinkCard.vue`

- [ ] **Step 1: Create DrinkCard.vue**

This is the core input component used in both modes. It shows: drink selector dropdown, abv slider/input, volume slider/input, quantity +/- controls.

```vue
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
```

- [ ] **Step 2: Verify build**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: DrinkCard component with drink selector, abv/volume/quantity controls"
```

---

## Task 6: CompareView Component (Two-Drink Comparison)

**Files:**
- Create: `src/components/CompareView.vue`, `src/components/ResultTags.vue`

- [ ] **Step 1: Create CompareView.vue**

```vue
<template>
  <div>
    <!-- Left-right comparison -->
    <div class="flex gap-2 items-start">
      <div class="flex-1">
        <DrinkCard
          label="从"
          :drink="leftDrink"
          :quantity="leftQty"
          :showCustom="true"
          @update:drink="onLeftDrinkChange"
          @update:quantity="onLeftQtyChange"
          @addCustom="$emit('addCustom')"
        />
      </div>

      <div class="flex items-center pt-16 text-white/60 text-xl">⇄</div>

      <div class="flex-1">
        <DrinkCard
          label="到"
          :drink="rightDrink"
          :quantity="rightQty"
          :showCustom="true"
          @update:drink="onRightDrinkChange"
          @update:quantity="onRightQtyChange"
          @addCustom="$emit('addCustom')"
        />
      </div>
    </div>

    <!-- Bloating warning -->
    <div v-if="bloatingWarning" class="mt-3 glass rounded-lg p-3 text-yellow-200 text-xs text-center">
      ⚠️ {{ bloatingWarning }}
    </div>

    <!-- Result tags for other drinks -->
    <ResultTags
      :inputDrink="leftDrink"
      :inputQty="leftQty"
      :weightFactor="weightFactor"
      :excludeId="rightDrink.id"
      class="mt-4"
    />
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

const emit = defineEmits([
  'update:leftDrink', 'update:leftQty',
  'update:rightDrink', 'update:rightQty',
  'addCustom',
])

const bloatingWarning = computed(() => getBloatingWarning(props.rightDrink, props.rightQty))

let syncing = false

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

function onLeftDrinkChange(drink) {
  emit('update:leftDrink', drink)
  const result = convertDrinks(drink, props.leftQty, props.rightDrink, props.weightFactor)
  emit('update:rightQty', result)
}

function onRightDrinkChange(drink) {
  emit('update:rightDrink', drink)
  const result = convertDrinks(props.leftDrink, props.leftQty, drink, props.weightFactor)
  emit('update:rightQty', result)
}

// Recalculate right qty when weight factor changes
watch(() => props.weightFactor, () => {
  const result = convertDrinks(props.leftDrink, props.leftQty, props.rightDrink, props.weightFactor)
  emit('update:rightQty', result)
})
</script>
```

- [ ] **Step 2: Create ResultTags.vue**

```vue
<template>
  <div v-if="results.length" class="space-y-2">
    <div class="text-xs text-white/50">其他酒类换算</div>
    <div class="flex flex-wrap gap-2">
      <button
        v-for="r in results"
        :key="r.drink.id"
        @click="$emit('select', r.drink)"
        class="glass rounded-lg px-3 py-1.5 text-xs text-white/80 hover:bg-white/20 transition-all"
      >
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
    .map(d => ({
      drink: d,
      amount: convertDrinks(props.inputDrink, props.inputQty, d, props.weightFactor),
    }))
    .filter(r => r.amount > 0)
})
</script>
```

- [ ] **Step 3: Verify build**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: CompareView and ResultTags components"
```

---
## Task 7: OneToManyView Component

**Files:**
- Create: `src/components/OneToManyView.vue`

- [ ] **Step 1: Create OneToManyView.vue**

```vue
<template>
  <div>
    <!-- Input card -->
    <DrinkCard
      label="我喝了"
      :drink="inputDrink"
      :quantity="inputQty"
      @update:drink="$emit('update:inputDrink', $event)"
      @update:quantity="$emit('update:inputQty', $event)"
    />

    <!-- Results list -->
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

      <!-- Bloating warnings -->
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
```

- [ ] **Step 2: Verify build**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: OneToManyView component with results list"
```

---

## Task 8: CustomDrinkModal Component

**Files:**
- Create: `src/components/CustomDrinkModal.vue`

- [ ] **Step 1: Create CustomDrinkModal.vue**

```vue
<template>
  <div v-if="visible" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="$emit('close')">
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
    <div class="relative glass-strong rounded-2xl p-6 w-full max-w-sm space-y-4">
      <h3 class="text-lg font-bold text-white">{{ editing ? '编辑酒类' : '添加自定义酒类' }}</h3>

      <div class="space-y-3">
        <div>
          <label class="text-xs text-white/60">酒名</label>
          <input v-model="form.name" class="w-full bg-white/10 text-white rounded-lg px-3 py-2 text-sm outline-none mt-1" placeholder="如：精酿IPA" />
        </div>
        <div>
          <label class="text-xs text-white/60">酒精度 (%)</label>
          <input v-model.number="form.abv" type="number" min="0.1" max="75" step="0.1" class="w-full bg-white/10 text-white rounded-lg px-3 py-2 text-sm outline-none mt-1" />
        </div>
        <div>
          <label class="text-xs text-white/60">容量 (ml)</label>
          <input v-model.number="form.volume" type="number" min="10" max="5000" step="10" class="w-full bg-white/10 text-white rounded-lg px-3 py-2 text-sm outline-none mt-1" />
        </div>
      </div>

      <div class="flex gap-2">
        <button @click="$emit('close')" class="flex-1 py-2 rounded-lg bg-white/10 text-white/70 text-sm">取消</button>
        <button v-if="editing" @click="onDelete" class="py-2 px-4 rounded-lg bg-red-500/30 text-red-200 text-sm">删除</button>
        <button @click="onSave" :disabled="!isValid" class="flex-1 py-2 rounded-lg bg-white/30 text-white text-sm font-medium disabled:opacity-30">保存</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'
import { saveCustomDrink, deleteCustomDrink } from '../utils/storage.js'

const props = defineProps({
  visible: { type: Boolean, default: false },
  editDrink: { type: Object, default: null },
})

const emit = defineEmits(['close', 'saved', 'deleted'])

const editing = computed(() => !!props.editDrink)

const form = reactive({ name: '', abv: 5, volume: 500 })

watch(() => props.visible, (v) => {
  if (v && props.editDrink) {
    form.name = props.editDrink.name
    form.abv = props.editDrink.abv
    form.volume = props.editDrink.volume
  } else if (v) {
    form.name = ''
    form.abv = 5
    form.volume = 500
  }
})

const isValid = computed(() => form.name.trim() && form.abv > 0 && form.volume > 0)

function onSave() {
  if (!isValid.value) return
  const drink = {
    id: props.editDrink?.id || `custom-${Date.now()}`,
    name: form.name.trim(),
    emoji: '🍺',
    category: 'custom',
    abv: form.abv,
    volume: form.volume,
    unit: '瓶',
    abvUnit: '%',
  }
  saveCustomDrink(drink)
  emit('saved', drink)
  emit('close')
}

function onDelete() {
  if (props.editDrink) {
    deleteCustomDrink(props.editDrink.id)
    emit('deleted', props.editDrink.id)
    emit('close')
  }
}
</script>
```

- [ ] **Step 2: Verify build**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds

- [ ] **Step 3: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: CustomDrinkModal for adding/editing/deleting custom drinks"
```

---

## Task 9: ShareButton & Share Image Generation

**Files:**
- Create: `src/utils/share.js`, `src/components/ShareButton.vue`

- [ ] **Step 1: Create src/utils/share.js**

```js
import html2canvas from 'html2canvas'

export async function generateShareImage(elementId) {
  const el = document.getElementById(elementId)
  if (!el) return null
  const canvas = await html2canvas(el, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
  })
  return canvas.toDataURL('image/png')
}
```

- [ ] **Step 2: Create ShareButton.vue**

```vue
<template>
  <div>
    <button
      @click="onShare"
      :disabled="generating"
      class="w-full py-3 rounded-xl bg-white/20 text-white font-medium hover:bg-white/30 transition-all disabled:opacity-50"
    >
      {{ generating ? '生成中...' : '📤 分享结果' }}
    </button>

    <!-- Preview modal -->
    <div v-if="imageUrl" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="imageUrl = null">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div class="relative max-w-sm w-full space-y-3">
        <img :src="imageUrl" class="w-full rounded-xl shadow-2xl" alt="分享图片" />
        <div class="text-center text-white/60 text-xs">长按图片保存到相册</div>
        <button @click="imageUrl = null" class="w-full py-2 rounded-xl bg-white/20 text-white text-sm">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { generateShareImage } from '../utils/share.js'

const props = defineProps({
  targetId: { type: String, required: true },
})

const emit = defineEmits(['before-share', 'after-share'])

const generating = ref(false)
const imageUrl = ref(null)

async function onShare() {
  generating.value = true
  emit('before-share')
  try {
    await new Promise(r => setTimeout(r, 100)) // wait for DOM update
    imageUrl.value = await generateShareImage(props.targetId)
  } finally {
    generating.value = false
    emit('after-share')
  }
}
</script>
```

- [ ] **Step 3: Verify build**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: ShareButton with image generation and preview modal"
```

---

## Task 10: Wire Everything in App.vue

**Files:**
- Modify: `src/App.vue`

- [ ] **Step 1: Implement full App.vue**

```vue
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

      <!-- Watermark (visible in share image) -->
      <div class="text-center text-white/30 text-xs mt-3">明哥酒量换算器</div>
    </div>

    <!-- Weight selector (outside share target for interactive use) -->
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
const leftDrink = ref({ ...PRESET_DRINKS[0] })  // 啤酒
const leftQty = ref(3)
const rightDrink = ref({ ...PRESET_DRINKS[1] }) // 白酒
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
```

- [ ] **Step 2: Verify build**

Run: `cd E:/Workspace/claude/sake-app && npx vite build`
Expected: Build succeeds

- [ ] **Step 3: Run all tests**

Run: `cd E:/Workspace/claude/sake-app && npx vitest run`
Expected: All tests pass

- [ ] **Step 4: Commit**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "feat: wire all components in App.vue, app fully functional"
```

---

## Task 11: Deploy to Server

**Files:**
- No new files

- [ ] **Step 1: Build production bundle**

Run: `cd E:/Workspace/claude/sake-app && npm run build`
Expected: `dist/` directory created with index.html and assets

- [ ] **Step 2: Push to GitHub**

```bash
cd E:/Workspace/claude/sake-app
git remote add origin git@github.com:Akiratsutsucn/sake-app.git
git branch -M main
git push -u origin main
```

- [ ] **Step 3: Upload dist to server**

```bash
scp -i "E:/Workspace/claude/115.190.112.212 SSH Secret.pem" -r E:/Workspace/claude/sake-app/dist/* root@115.190.112.212:/var/www/sake-app/
```

- [ ] **Step 4: Configure Nginx on server**

SSH into server and create Nginx config:

```bash
ssh -i "E:/Workspace/claude/115.190.112.212 SSH Secret.pem" root@115.190.112.212 'cat > /etc/nginx/sites-available/sake-app << "EOF"
server {
    listen 3905;
    server_name _;
    root /var/www/sake-app;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
EOF'
```

Enable site and reload:
```bash
ssh -i "E:/Workspace/claude/115.190.112.212 SSH Secret.pem" root@115.190.112.212 'ln -sf /etc/nginx/sites-available/sake-app /etc/nginx/sites-enabled/ && nginx -t && systemctl reload nginx'
```

- [ ] **Step 5: Verify deployment**

Open: http://115.190.112.212:3905
Expected: App loads with gradient background, title visible, functional

- [ ] **Step 6: Commit any deployment config changes**

```bash
cd E:/Workspace/claude/sake-app && git add -A && git commit -m "chore: deployment complete" 2>/dev/null || echo "Nothing to commit"
```



