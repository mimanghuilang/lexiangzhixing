<template>
  <view class="map-marker" :class="{ selected }" :style="markerStyle" @tap.stop="emit('select')">
    <text class="map-marker__text">{{ displayText }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MapPoint } from '@/types/station'

const props = defineProps<{
  point: MapPoint
  color: string
  icon: string
  selected?: boolean
}>()

const emit = defineEmits<{
  select: []
}>()

const statusColor = computed(() => {
  if (props.point.status === 'open') return props.color
  if (props.point.status === 'busy') return '#ff9500'
  return '#8e8e93'
})

const hasGuns = computed(() => props.point.avail !== undefined && props.point.total !== undefined)

const displayText = computed(() => {
  if (props.point.status === 'closed') return '✕'
  if (hasGuns.value) return `${props.point.avail}/${props.point.total}`
  if (props.point.count !== undefined) return String(props.point.count)
  return props.icon
})

const markerStyle = computed(() => ({
  left: `${props.point.x}%`,
  top: `${props.point.y}%`,
  background: statusColor.value,
  width: hasGuns.value ? (props.selected ? '88rpx' : '72rpx') : (props.selected ? '64rpx' : '52rpx'),
  height: hasGuns.value ? (props.selected ? '44rpx' : '36rpx') : (props.selected ? '64rpx' : '52rpx'),
  borderRadius: hasGuns.value ? '999rpx' : '50%',
  transform: `translate(-50%, -50%) scale(${props.selected ? 1.12 : 1})`,
}))
</script>

<style scoped lang="scss">
.map-marker {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4rpx solid #fff;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.28);
  transition: transform 0.15s ease;

  &__text {
    color: #fff;
    font-size: 20rpx;
    font-weight: 700;
    line-height: 1;
  }
}
</style>
