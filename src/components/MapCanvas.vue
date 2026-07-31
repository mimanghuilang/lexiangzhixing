<template>
  <view class="map-canvas" :class="{ dark }">
    <view class="map-canvas__park park-a" />
    <view class="map-canvas__park park-b" />
    <view class="map-canvas__water" />

    <view
      v-for="(b, i) in buildings"
      :key="i"
      class="map-canvas__building"
      :style="{ left: `${b[0]}%`, top: `${b[1]}%`, width: `${b[2]}%`, height: `${b[3]}%` }"
    />

    <view v-for="(y, i) in majorH" :key="`mh-${i}`" class="map-canvas__road major-h" :style="{ top: `${y}%` }" />
    <view v-for="(y, i) in minorH" :key="`nh-${i}`" class="map-canvas__road minor-h" :style="{ top: `${y}%` }" />
    <view v-for="(x, i) in majorV" :key="`mv-${i}`" class="map-canvas__road major-v" :style="{ left: `${x}%` }" />
    <view v-for="(x, i) in minorV" :key="`nv-${i}`" class="map-canvas__road minor-v" :style="{ left: `${x}%` }" />

    <view class="map-canvas__user">
      <view class="map-canvas__user-ring ring-lg" />
      <view class="map-canvas__user-ring ring-md" />
      <view class="map-canvas__user-dot" />
    </view>

    <MapMarker
      v-for="p in points"
      :key="p.id"
      :point="p"
      :color="color"
      :icon="icon"
      :selected="selectedId === p.id"
      @select="emit('select', p)"
    />
  </view>
</template>

<script setup lang="ts">
import MapMarker from '@/components/MapMarker.vue'
import type { MapPoint } from '@/types/station'

defineProps<{
  dark: boolean
  points: MapPoint[]
  color: string
  icon: string
  selectedId?: string | null
}>()

const emit = defineEmits<{
  select: [point: MapPoint]
}>()

const buildings: number[][] = [
  [8, 8, 10, 8], [20, 8, 8, 8], [30, 8, 14, 8], [46, 8, 8, 8],
  [8, 20, 8, 10], [18, 20, 10, 10], [30, 20, 8, 6], [40, 20, 12, 6],
  [8, 34, 14, 8], [24, 32, 14, 10], [40, 34, 8, 8], [56, 8, 8, 10],
  [66, 8, 10, 10], [78, 28, 8, 10], [56, 22, 12, 8], [70, 22, 8, 8],
  [56, 34, 8, 8], [66, 34, 10, 8], [8, 46, 10, 8], [20, 46, 8, 8],
  [30, 48, 14, 6], [46, 46, 8, 10], [56, 46, 10, 8], [68, 46, 8, 10],
  [8, 58, 14, 8], [24, 60, 8, 6], [36, 58, 8, 8], [46, 60, 8, 8],
  [58, 60, 10, 6], [70, 60, 8, 6], [8, 70, 10, 6], [20, 70, 8, 6],
  [30, 72, 12, 6], [46, 70, 10, 6], [58, 70, 8, 6], [8, 80, 10, 8],
  [20, 80, 14, 8], [36, 80, 8, 8], [48, 80, 10, 8], [60, 80, 8, 8], [70, 80, 12, 8],
]

const majorH = [17, 43, 78]
const minorH = [30, 56, 68]
const majorV = [17, 44, 67]
const minorV = [28, 55, 79]
</script>

<style scoped lang="scss">
.map-canvas {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #f2f2f7;

  &.dark {
    background: #111;

    .map-canvas__building {
      background: #2c2c2e;
      border-color: #3a3a3c;
    }

    .map-canvas__road.major-h,
    .map-canvas__road.major-v {
      background: #3a3a3c;
    }

    .map-canvas__road.minor-h,
    .map-canvas__road.minor-v {
      background: #2c2c2e;
    }

    .map-canvas__park {
      background: #1e3a2a;
    }

    .map-canvas__water {
      background: #0d2233;
    }
  }

  &__park {
    position: absolute;
    border-radius: 8rpx;
    background: #c8e6c9;
    opacity: 0.85;

    &.park-a {
      left: 5%;
      top: 60%;
      width: 18%;
      height: 14%;
    }

    &.park-b {
      left: 70%;
      top: 5%;
      width: 12%;
      height: 18%;
    }
  }

  &__water {
    position: absolute;
    left: 72%;
    top: 66%;
    width: 20%;
    height: 12%;
    border-radius: 50%;
    background: #bbdefb;
    opacity: 0.9;
  }

  &__building {
    position: absolute;
    box-sizing: border-box;
    border: 1rpx solid #d1d1d6;
    border-radius: 4rpx;
    background: #e5e5ea;
  }

  &__road {
    position: absolute;
    background: #d1d1d6;

    &.major-h {
      left: 0;
      width: 100%;
      height: 2.5%;
      background: #c7c7cc;
    }

    &.minor-h {
      left: 0;
      width: 100%;
      height: 2%;
    }

    &.major-v {
      top: 0;
      width: 2.5%;
      height: 100%;
      background: #c7c7cc;
    }

    &.minor-v {
      top: 0;
      width: 2%;
      height: 100%;
    }
  }

  &__user {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 0;
    height: 0;
  }

  &__user-dot {
    position: absolute;
    left: -10rpx;
    top: -10rpx;
    width: 20rpx;
    height: 20rpx;
    border-radius: 50%;
    background: #007aff;
  }

  &__user-ring {
    position: absolute;
    border-radius: 50%;
    background: rgba(0, 122, 255, 0.15);

    &.ring-md {
      left: -20rpx;
      top: -20rpx;
      width: 40rpx;
      height: 40rpx;
    }

    &.ring-lg {
      left: -36rpx;
      top: -36rpx;
      width: 72rpx;
      height: 72rpx;
      background: rgba(0, 122, 255, 0.08);
    }
  }
}
</style>
