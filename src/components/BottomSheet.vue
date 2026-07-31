<template>
  <view
    class="bottom-sheet"
    :class="{ full: snap === 'full', dark }"
    :style="sheetStyle"
  >
    <view
      class="bottom-sheet__handle-zone"
      @touchstart="onTouchStart"
      @touchmove.stop.prevent="onTouchMove"
      @touchend="onTouchEnd"
    >
      <view class="bottom-sheet__handle" />
    </view>
    <view class="bottom-sheet__body">
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SheetSnap } from '@/types/station'

const SNAPS: Record<SheetSnap, number> = { peek: 89, half: 48, full: 9 }

const props = defineProps<{
  snap: SheetSnap
  dark?: boolean
}>()

const emit = defineEmits<{
  'update:snap': [value: SheetSnap]
}>()

const liveY = ref<number | null>(null)
const dragStart = ref<{ clientY: number; fromPct: number } | null>(null)

const topPct = computed(() => liveY.value ?? SNAPS[props.snap])

const sheetStyle = computed(() => ({
  top: `${topPct.value}%`,
  transition: liveY.value !== null ? 'none' : 'top 0.4s cubic-bezier(0.32, 0.72, 0, 1)',
}))

const onTouchStart = (e: TouchEvent) => {
  const t = e.touches[0]
  if (!t) return
  dragStart.value = { clientY: t.clientY, fromPct: SNAPS[props.snap] }
  liveY.value = SNAPS[props.snap]
}

const onTouchMove = (e: TouchEvent) => {
  if (!dragStart.value) return
  const t = e.touches[0]
  if (!t) return
  const sys = uni.getSystemInfoSync()
  const delta = ((t.clientY - dragStart.value.clientY) / sys.windowHeight) * 100
  liveY.value = Math.max(SNAPS.full, Math.min(SNAPS.peek, dragStart.value.fromPct + delta))
}

const onTouchEnd = (e: TouchEvent) => {
  if (!dragStart.value) return
  const t = e.changedTouches[0]
  if (!t) {
    liveY.value = null
    dragStart.value = null
    return
  }
  const sys = uni.getSystemInfoSync()
  const delta = ((t.clientY - dragStart.value.clientY) / sys.windowHeight) * 100
  const final = dragStart.value.fromPct + delta
  const nearest = (Object.entries(SNAPS) as [SheetSnap, number][]).reduce(
    (best, [k, v]) => (Math.abs(v - final) < Math.abs(SNAPS[best] - final) ? k : best),
    props.snap,
  )
  emit('update:snap', nearest)
  liveY.value = null
  dragStart.value = null
}

defineExpose({ topPct, liveY, SNAPS })
</script>

<style scoped lang="scss">
.bottom-sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 25;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border-radius: 40rpx 40rpx 0 0;
  box-shadow: 0 -8rpx 64rpx rgba(0, 0, 0, 0.14);

  &.full {
    border-radius: 0;
  }

  &.dark {
    background: #1c1c1e;

    .bottom-sheet__handle {
      background: rgba(235, 235, 245, 0.3);
    }
  }

  &__handle-zone {
    flex-shrink: 0;
    padding: 20rpx 28rpx 0;
  }

  &__handle {
    width: 72rpx;
    height: 8rpx;
    margin: 0 auto;
    border-radius: 4rpx;
    background: rgba(60, 60, 67, 0.25);
  }

  &__body {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
  }
}
</style>
