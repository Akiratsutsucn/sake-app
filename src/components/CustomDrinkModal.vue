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
