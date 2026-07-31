<template>
  <view class="page" :class="{ dark }" @tap="showSortMenu = false">
    <view class="nav">
      <view class="nav__row">
        <view class="nav__back" @tap="emit('close')">
          <text>‹</text>
        </view>
        <text class="nav__title">乐行长租车</text>
      </view>
      <text class="nav__addr">距您1.2km · 北京市朝阳区{{ areaName }}附近商务楼</text>
      <text class="nav__hours">营业时间：周一至周日 00:00–23:59</text>
      <view class="sort" @tap.stop="showSortMenu = !showSortMenu">
        <text class="sort__label">选择排序</text>
        <text class="sort__value">{{ sortLabel }}</text>
      </view>
      <view v-if="showSortMenu" class="sort-menu" @tap.stop>
        <view class="sort-menu__item" @tap="setSort('battery')">按电量↓</view>
        <view class="sort-menu__item" @tap="setSort('range')">按可骑行距离↓</view>
      </view>
    </view>

    <scroll-view scroll-y class="list">
      <view v-for="v in vehicles" :key="v.plate" class="card">
        <view class="card__head">
          <text class="card__plate">{{ v.plate }}</text>
          <text class="card__bat" :style="{ color: batColor(v.battery) }">电量 {{ v.battery }}%</text>
        </view>
        <text class="card__range">可骑行约 {{ v.range }}km</text>
        <view class="card__actions">
          <view class="btn ghost" @tap="onRing(v.plate)">
            <text>{{ ringId === v.plate ? '响铃中…' : '🔔 寻车铃' }}</text>
          </view>
          <view class="btn primary" @tap="onOrder(v)">
            <text>下单租用</text>
          </view>
        </view>
      </view>
      <view v-if="!vehicles.length" class="empty">
        <text>暂无可租车辆</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RIDE_STATION_VEHICLES } from '@/data/stations'
import type { MapPoint } from '@/types/station'

const props = defineProps<{
  point: MapPoint
  dark?: boolean
}>()

const emit = defineEmits<{ close: [] }>()

const sortMode = ref<'battery' | 'range'>('battery')
const showSortMenu = ref(false)
const ringId = ref<string | null>(null)

const areaName = computed(() => props.point.name.replace('长租站', '').replace('取车点', ''))
const sortLabel = computed(() => (sortMode.value === 'battery' ? '按电量↓' : '按可骑行距离↓'))

const vehicles = computed(() => {
  const raw = [...(RIDE_STATION_VEHICLES[props.point.id] || [])]
  return raw.sort((a, b) => (sortMode.value === 'battery' ? b.battery - a.battery : b.range - a.range))
})

const batColor = (b: number) => (b >= 60 ? '#34c759' : b >= 30 ? '#ff9500' : '#ff3b30')

const setSort = (mode: 'battery' | 'range') => {
  sortMode.value = mode
  showSortMenu.value = false
}

const onRing = (plate: string) => {
  ringId.value = plate
  setTimeout(() => {
    ringId.value = null
  }, 2000)
}

const onOrder = (v: { plate: string; range: number; battery: number }) => {
  uni.showToast({ title: `已选择 ${v.plate}`, icon: 'none' })
}
</script>

<style scoped lang="scss">
.page {
  position: absolute;
  inset: 0;
  z-index: 75;
  display: flex;
  flex-direction: column;
  background: #f2f2f7;

  &.dark {
    background: #111;

    .nav,
    .card,
    .sort-menu {
      background: #1c1c1e;
    }

    .nav__title,
    .nav__back,
    .card__plate,
    .sort__value {
      color: #fff;
    }

    .nav__addr,
    .nav__hours,
    .card__range {
      color: #8e8e93;
    }

    .sort,
    .btn.ghost {
      background: #2c2c2e;
    }
  }
}

.nav {
  position: relative;
  flex-shrink: 0;
  padding: calc(54px + env(safe-area-inset-top) - 40px) 32rpx 24rpx;
  background: #fff;
  border-bottom: 1rpx solid #e5e5ea;

  &__row {
    display: flex;
    gap: 16rpx;
    align-items: center;
  }

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64rpx;
    height: 64rpx;
    font-size: 48rpx;
  }

  &__title {
    font-size: 34rpx;
    font-weight: 600;
  }

  &__addr,
  &__hours {
    display: block;
    margin-top: 8rpx;
    font-size: 24rpx;
    color: #636366;
  }
}

.sort {
  display: inline-flex;
  gap: 12rpx;
  align-items: center;
  margin-top: 20rpx;
  padding: 12rpx 28rpx;
  background: #f2f2f7;
  border-radius: 40rpx;

  &__label {
    font-size: 26rpx;
    font-weight: 600;
    color: #007aff;
  }

  &__value {
    font-size: 24rpx;
    color: #1c1c1e;
  }
}

.sort-menu {
  position: absolute;
  top: 100%;
  left: 32rpx;
  z-index: 2;
  margin-top: -12rpx;
  overflow: hidden;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);

  &__item {
    padding: 24rpx 32rpx;
    font-size: 28rpx;
    color: #007aff;
    border-bottom: 1rpx solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }
  }
}

.list {
  flex: 1;
  height: 0;
  padding: 24rpx 28rpx;
  box-sizing: border-box;
}

.card {
  margin-bottom: 24rpx;
  padding: 28rpx;
  background: #fff;
  border-radius: 24rpx;

  &__head {
    display: flex;
    justify-content: space-between;
  }

  &__plate {
    font-size: 32rpx;
    font-weight: 700;
  }

  &__bat {
    font-size: 26rpx;
    font-weight: 600;
  }

  &__range {
    display: block;
    margin-top: 12rpx;
    font-size: 24rpx;
    color: #636366;
  }

  &__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16rpx;
    margin-top: 24rpx;
  }
}

.btn {
  padding: 22rpx;
  font-size: 28rpx;
  font-weight: 600;
  text-align: center;
  border-radius: 20rpx;

  &.primary {
    color: #fff;
    background: #34c759;
  }

  &.ghost {
    color: #007aff;
    background: #f2f2f7;
  }
}

.empty {
  padding: 80rpx;
  font-size: 28rpx;
  color: #8e8e93;
  text-align: center;
}
</style>
