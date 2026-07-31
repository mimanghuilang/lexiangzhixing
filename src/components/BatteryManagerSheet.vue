<template>
  <view class="page" :class="{ dark }">
    <view class="nav">
      <view class="nav__back" @tap="emit('close')">
        <text>‹</text>
      </view>
      <text class="nav__title">智享电池</text>
      <view class="nav__placeholder" />
    </view>

    <scroll-view scroll-y class="list">
      <view v-for="b in USER_BATTERIES" :key="b.id" class="card">
        <view class="card__head">
          <view>
            <text class="card__model">{{ b.model }}</text>
            <text class="card__sn">{{ b.sn }}</text>
          </view>
          <view class="card__badge" :style="{ color: meta(b.status).color, background: meta(b.status).bg }">
            <text>{{ meta(b.status).label }}</text>
          </view>
        </view>
        <view class="bar">
          <view class="bar__track">
            <view class="bar__fill" :style="{ width: `${b.level}%`, background: meta(b.status).color }" />
          </view>
          <text class="bar__pct" :style="{ color: meta(b.status).color }">{{ b.level }}%</text>
        </view>
        <view class="card__meta">
          <text>位置 {{ b.location }}</text>
          <text>健康 {{ b.health }}% · 循环 {{ b.cycleCount }}</text>
          <text>最近换电 {{ b.lastSwap }}</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { BATTERY_STATUS_META, USER_BATTERIES } from '@/data/stations'

defineProps<{ dark?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const meta = (status: string) => BATTERY_STATUS_META[status] || BATTERY_STATUS_META.idle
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
    .card__model {
      color: #fff;
    }

    .card__sn,
    .card__meta text {
      color: #8e8e93;
    }

    .bar__track {
      background: #3a3a3c;
    }
  }
}

.nav {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  padding: calc(54px + env(safe-area-inset-top) - 40px) 32rpx 24rpx;
  background: #fff;
  border-bottom: 1rpx solid #e5e5ea;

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
    color: #1c1c1e;
  }

  &__title {
    font-size: 34rpx;
    font-weight: 600;
    color: #1c1c1e;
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
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 20rpx;
  }

  &__model {
    display: block;
    font-size: 30rpx;
    font-weight: 600;
    color: #1c1c1e;
  }

  &__sn {
    display: block;
    margin-top: 6rpx;
    font-size: 22rpx;
    color: #8e8e93;
  }

  &__badge {
    padding: 6rpx 16rpx;
    font-size: 22rpx;
    font-weight: 600;
    border-radius: 20rpx;
  }

  &__meta {
    display: flex;
    flex-direction: column;
    gap: 8rpx;
    margin-top: 16rpx;
    font-size: 24rpx;
    color: #636366;
  }
}

.bar {
  display: flex;
  gap: 16rpx;
  align-items: center;

  &__track {
    flex: 1;
    height: 12rpx;
    overflow: hidden;
    background: #e5e5ea;
    border-radius: 6rpx;
  }

  &__fill {
    height: 100%;
    border-radius: 6rpx;
  }

  &__pct {
    min-width: 68rpx;
    font-size: 26rpx;
    font-weight: 600;
    text-align: right;
  }
}
</style>
