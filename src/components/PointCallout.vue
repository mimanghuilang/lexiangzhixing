<template>
  <view class="callout-mask" @tap="emit('close')">
    <view class="callout" :class="{ dark }" @tap.stop>
      <view class="callout__row">
        <view class="callout__icon" :style="{ background: `${color}22` }">
          <text>{{ icon }}</text>
        </view>
        <view class="callout__main">
          <text class="callout__name">{{ point.name }}</text>
          <text class="callout__sub">{{ point.sub }}</text>
          <view class="callout__badge" :style="{ color: statusColor(point.status), background: `${statusColor(point.status)}22` }">
            <text>{{ statusLabel(point.status) }}</text>
          </view>
        </view>
        <view class="callout__close" @tap="emit('close')">
          <text>×</text>
        </view>
      </view>
      <view class="callout__actions">
        <view class="btn primary" :style="{ background: color }" @tap="onNav">
          <text>🧭 导航前往</text>
        </view>
        <view class="btn ghost" @tap="onDetail">
          <text>了解详情</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { MapPoint } from '@/types/station'
import { statusColor, statusLabel } from '@/utils/color'

defineProps<{
  point: MapPoint
  color: string
  icon: string
  dark?: boolean
}>()

const emit = defineEmits<{ close: [] }>()

const onNav = () => {
  uni.showToast({ title: '开始导航示意', icon: 'none' })
  emit('close')
}

const onDetail = () => {
  uni.showToast({ title: '详情示意', icon: 'none' })
}
</script>

<style scoped lang="scss">
.callout-mask {
  position: absolute;
  inset: 0;
  z-index: 50;
}

.callout {
  position: absolute;
  right: 32rpx;
  bottom: 240rpx;
  left: 32rpx;
  padding: 32rpx 36rpx;
  background: #fff;
  border-radius: 36rpx;
  box-shadow: 0 16rpx 64rpx rgba(0, 0, 0, 0.2);

  &.dark {
    background: #1c1c1e;

    .callout__name,
    .btn.ghost text {
      color: #fff;
    }

    .callout__sub {
      color: #8e8e93;
    }

    .callout__close,
    .btn.ghost {
      background: #2c2c2e;
    }
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 24rpx;
  }

  &__icon {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 92rpx;
    height: 92rpx;
    font-size: 48rpx;
    border-radius: 28rpx;
  }

  &__main {
    flex: 1;
    min-width: 0;
  }

  &__name {
    display: block;
    font-size: 32rpx;
    font-weight: 600;
    color: #1c1c1e;
  }

  &__sub {
    display: block;
    margin-top: 4rpx;
    font-size: 26rpx;
    color: #636366;
  }

  &__badge {
    display: inline-flex;
    margin-top: 8rpx;
    padding: 4rpx 20rpx;
    font-size: 22rpx;
    font-weight: 600;
    border-radius: 40rpx;
  }

  &__close {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    background: #f2f2f7;
    color: #8e8e93;
  }

  &__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20rpx;
    margin-top: 28rpx;
  }
}

.btn {
  padding: 24rpx;
  font-size: 28rpx;
  font-weight: 600;
  text-align: center;
  border-radius: 24rpx;

  &.primary {
    color: #fff;
  }

  &.ghost {
    color: #1c1c1e;
    background: #f2f2f7;
  }
}
</style>
