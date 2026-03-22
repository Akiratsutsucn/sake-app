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
    await new Promise(r => setTimeout(r, 100))
    imageUrl.value = await generateShareImage(props.targetId)
  } finally {
    generating.value = false
    emit('after-share')
  }
}
</script>
