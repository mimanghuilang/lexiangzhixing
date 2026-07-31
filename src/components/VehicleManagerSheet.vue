<template>
  <view class="page" :class="{ dark }">
    <view class="nav">
      <view class="nav__back" @tap="emit('close')">
        <text>‹</text>
      </view>
      <text class="nav__title">乐行车辆</text>
      <view class="nav__placeholder" />
    </view>

    <view class="summary">
      <view class="summary__item">
        <text class="summary__emoji">🏍️</text>
        <view>
          <text class="summary__k">购买车辆</text>
          <text class="summary__v">{{ totalOwned }} 辆</text>
        </view>
      </view>
      <view class="summary__item">
        <text class="summary__emoji">🔄</text>
        <view>
          <text class="summary__k">租用车辆</text>
          <text class="summary__v">{{ totalRented }} 辆</text>
        </view>
      </view>
      <view class="summary__item">
        <text class="summary__emoji">📍</text>
        <view>
          <text class="summary__k">总里程</text>
          <text class="summary__v">{{ totalMileage }}km</text>
        </view>
      </view>
    </view>

    <view class="tabs">
      <view
        v-for="t in tabs"
        :key="t.key"
        class="tabs__item"
        :class="{ active: activeTab === t.key }"
        @tap="activeTab = t.key"
      >
        <text>{{ t.name }}</text>
      </view>
    </view>

    <scroll-view scroll-y class="list">
      <view v-for="v in filtered" :key="v.id" class="card" @tap="expandedId = expandedId === v.id ? null : v.id">
        <view class="card__head">
          <view>
            <text class="card__plate">{{ v.plate }}</text>
            <text class="card__model">{{ v.model }} · {{ v.color }}</text>
          </view>
          <view class="card__status">
            <view class="dot" :style="{ background: vMeta(v.status).dot }" />
            <text :style="{ color: vMeta(v.status).color }">{{ vMeta(v.status).label }}</text>
          </view>
        </view>
        <view class="card__range">
          <text>续航 {{ v.range }}km</text>
          <text>里程 {{ v.mileage }}km</text>
        </view>
        <view v-if="expandedId === v.id" class="card__extra">
          <text>位置 {{ v.lastLocation }}</text>
          <text>在线 {{ v.lastOnline }}</text>
          <text>VIN {{ v.vin }}</text>
          <view class="lock" @tap.stop="toggleLock(v.id)">
            <text>{{ lockingId === v.id ? '操作中…' : (lockedMap[v.id] ? '🔓 解锁车辆' : '🔒 锁定车辆') }}</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { USER_VEHICLES, VEHICLE_STATUS_META } from '@/data/stations'

defineProps<{ dark?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const activeTab = ref<'all' | 'owned' | 'rented'>('all')
const expandedId = ref<string | null>('v1')
const lockedMap = reactive<Record<string, boolean>>({ v1: true, v2: false, v3: true })
const lockingId = ref<string | null>(null)

const tabs = [
  { key: 'all' as const, name: '全部' },
  { key: 'owned' as const, name: '购买车辆' },
  { key: 'rented' as const, name: '租用车辆' },
]

const filtered = computed(() =>
  USER_VEHICLES.filter((v) => activeTab.value === 'all' || v.type === activeTab.value),
)

const totalOwned = computed(() => USER_VEHICLES.filter((v) => v.type === 'owned').length)
const totalRented = computed(() => USER_VEHICLES.filter((v) => v.type === 'rented').length)
const totalMileage = computed(() => USER_VEHICLES.reduce((s, v) => s + v.mileage, 0))

const vMeta = (status: string) => VEHICLE_STATUS_META[status] || VEHICLE_STATUS_META.offline

const toggleLock = (id: string) => {
  lockingId.value = id
  setTimeout(() => {
    lockedMap[id] = !lockedMap[id]
    lockingId.value = null
  }, 800)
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
    .card {
      background: #1c1c1e;
    }

    .nav__title,
    .nav__back,
    .card__plate,
    .summary__v {
      color: #fff;
    }

    .card__model,
    .card__range,
    .card__extra,
    .summary__k,
    .tabs__item {
      color: #8e8e93;
    }

    .summary__item,
    .lock {
      background: #2c2c2e;
    }
  }
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc(54px + env(safe-area-inset-top) - 40px) 32rpx 24rpx;
  background: #fff;

  &__back,
  &__placeholder {
    width: 72rpx;
    height: 72rpx;
  }

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 48rpx;
  }

  &__title {
    font-size: 34rpx;
    font-weight: 600;
  }
}

.summary {
  display: flex;
  gap: 16rpx;
  padding: 0 28rpx 20rpx;
  background: #fff;

  &__item {
    display: flex;
    flex: 1;
    gap: 12rpx;
    align-items: center;
    padding: 16rpx;
    background: rgba(30, 58, 95, 0.08);
    border-radius: 20rpx;
  }

  &__emoji {
    font-size: 36rpx;
  }

  &__k {
    display: block;
    font-size: 20rpx;
    color: #636366;
  }

  &__v {
    display: block;
    font-size: 26rpx;
    font-weight: 700;
    color: #1e3a5f;
  }
}

.tabs {
  display: flex;
  background: #fff;
  border-bottom: 1rpx solid #e5e5ea;

  &__item {
    flex: 1;
    padding: 20rpx 0;
    font-size: 28rpx;
    color: #636366;
    text-align: center;
    border-bottom: 4rpx solid transparent;

    &.active {
      font-weight: 600;
      color: #1e3a5f;
      border-bottom-color: #1e3a5f;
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
    display: block;
    font-size: 32rpx;
    font-weight: 700;
    color: #1c1c1e;
  }

  &__model {
    display: block;
    margin-top: 6rpx;
    font-size: 24rpx;
    color: #636366;
  }

  &__status {
    display: flex;
    gap: 8rpx;
    align-items: center;
    font-size: 24rpx;
  }

  &__range {
    display: flex;
    gap: 24rpx;
    margin-top: 16rpx;
    font-size: 24rpx;
    color: #636366;
  }

  &__extra {
    display: flex;
    flex-direction: column;
    gap: 10rpx;
    margin-top: 20rpx;
    padding-top: 20rpx;
    font-size: 24rpx;
    color: #636366;
    border-top: 1rpx solid #f0f0f0;
  }
}

.dot {
  width: 14rpx;
  height: 14rpx;
  border-radius: 50%;
}

.lock {
  margin-top: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  font-weight: 600;
  color: #007aff;
  text-align: center;
  background: #f2f2f7;
  border-radius: 20rpx;
}
</style>
