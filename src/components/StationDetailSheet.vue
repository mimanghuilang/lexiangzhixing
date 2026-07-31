<template>
  <view class="mask" @tap="emit('close')">
    <view class="sheet" :class="{ dark }" @tap.stop>
      <view class="sheet__handle" />
      <view class="sheet__head">
        <view class="sheet__head-main">
          <text class="sheet__title">{{ station.name }}</text>
          <text class="sheet__addr">{{ station.address }}</text>
          <text class="sheet__meta">★ {{ station.rating }} · {{ station.reviews }}条评价 · {{ station.distance }}</text>
        </view>
        <view class="sheet__close" @tap="emit('close')">
          <text>×</text>
        </view>
      </view>

      <view class="sheet__stats">
        <view v-for="item in stats" :key="item.label" class="stat">
          <text class="stat__value" :style="{ color: item.color }">
            {{ item.value }}<text class="stat__unit">{{ item.unit }}</text>
          </text>
          <text class="stat__label">{{ item.label }}</text>
        </view>
      </view>

      <text class="sheet__section">电池仓位</text>
      <view class="packs">
        <view v-for="pack in packs" :key="pack.id" class="pack" :class="{ empty: !pack.available }">
          <view class="pack__battery">
            <view class="pack__body" :style="{ borderColor: pack.color }">
              <view class="pack__fill" :style="{ width: `${pack.level}%`, background: pack.color }" />
            </view>
            <view class="pack__cap" :style="{ background: pack.color }" />
          </view>
          <text class="pack__pct" :style="{ color: pack.available ? pack.color : '#8e8e93' }">
            {{ pack.available ? `${pack.level}%` : '空' }}
          </text>
        </view>
      </view>

      <view class="info">
        <view class="info__row">
          <text class="info__k">🕐 营业时间</text>
          <text class="info__v">{{ station.hours }}</text>
        </view>
        <view class="info__row">
          <text class="info__k">🔖 标签</text>
          <text class="info__v">{{ station.tags.join(' · ') }}</text>
        </view>
      </view>

      <view class="actions">
        <view class="btn primary" @tap="emit('navigate')">
          <text>🧭 导航前往</text>
        </view>
        <view class="btn ghost" @tap="onSwap">
          <text>⚡ 立即换电</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Station } from '@/types/station'
import { availColor, batteryColor } from '@/utils/color'

const props = defineProps<{
  station: Station
  dark?: boolean
}>()

const emit = defineEmits<{
  close: []
  navigate: []
}>()

const packs = computed(() =>
  Array.from({ length: props.station.total }, (_, i) => {
    const available = i < props.station.available
    const level = available
      ? Math.max(30, Math.min(100, Math.round(props.station.batteryLevel + ((i % 5) - 2) * 4)))
      : 0
    return {
      id: i,
      available,
      level,
      color: available ? batteryColor(level, 1) : (props.dark ? '#3a3a3c' : '#d1d1d6'),
    }
  }),
)

const stats = computed(() => {
  const waitNum = props.station.waitTime === '无需等待'
    ? '0'
    : props.station.waitTime.replace(/[^0-9]/g, '') || '--'
  const waitUnit = props.station.waitTime.includes('分钟') ? 'min' : '--'
  return [
    {
      label: '可用电池',
      value: `${props.station.available}`,
      unit: `/${props.station.total}`,
      color: availColor(props.station.available, props.station.total),
    },
    {
      label: '平均电量',
      value: `${props.station.batteryLevel}`,
      unit: '%',
      color: batteryColor(props.station.batteryLevel, props.station.available),
    },
    {
      label: '等待时间',
      value: waitNum,
      unit: waitUnit,
      color: '#007aff',
    },
  ]
})

const onSwap = () => {
  uni.showToast({ title: '请前往站点扫码换电', icon: 'none' })
}
</script>

<style scoped lang="scss">
.mask {
  position: absolute;
  inset: 0;
  z-index: 50;
  background: rgba(0, 0, 0, 0.25);
}

.sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 80%;
  padding: 20rpx 40rpx calc(44rpx + env(safe-area-inset-bottom));
  overflow-y: auto;
  background: #fff;
  border-radius: 48rpx 48rpx 0 0;

  &.dark {
    background: #1c1c1e;

    .sheet__title,
    .info__v,
    .btn.ghost text {
      color: #fff;
    }

    .sheet__addr,
    .sheet__meta,
    .info__k {
      color: #8e8e93;
    }

    .sheet__close,
    .stat,
    .pack,
    .info,
    .btn.ghost {
      background: #2c2c2e;
    }
  }

  &__handle {
    width: 72rpx;
    height: 10rpx;
    margin: 0 auto 40rpx;
    border-radius: 6rpx;
    background: rgba(60, 60, 67, 0.3);
  }

  &__head {
    display: flex;
    align-items: flex-start;
    margin-bottom: 32rpx;
  }

  &__head-main {
    flex: 1;
    min-width: 0;
    margin-right: 24rpx;
  }

  &__title {
    display: block;
    font-size: 44rpx;
    font-weight: 700;
    color: #1c1c1e;
  }

  &__addr,
  &__meta {
    display: block;
    margin-top: 8rpx;
    font-size: 26rpx;
    color: #636366;
  }

  &__close {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    background: #f2f2f7;
    color: #636366;
    font-size: 32rpx;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20rpx;
    margin-bottom: 32rpx;
  }

  &__section {
    display: block;
    margin-bottom: 20rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #1c1c1e;
  }
}

.stat {
  padding: 24rpx 16rpx;
  text-align: center;
  background: #f2f2f7;
  border-radius: 28rpx;

  &__value {
    font-size: 44rpx;
    font-weight: 700;
  }

  &__unit {
    font-size: 26rpx;
    font-weight: 500;
  }

  &__label {
    display: block;
    margin-top: 4rpx;
    font-size: 22rpx;
    color: #8e8e93;
  }
}

.packs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
  margin-bottom: 32rpx;
}

.pack {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
  align-items: center;
  padding: 20rpx 12rpx;
  background: #f2f2f7;
  border-radius: 20rpx;

  &.empty {
    opacity: 0.5;
  }

  &__battery {
    position: relative;
    width: 56rpx;
    height: 28rpx;
  }

  &__body {
    width: 56rpx;
    height: 28rpx;
    overflow: hidden;
    border: 3rpx solid;
    border-radius: 6rpx;
  }

  &__fill {
    height: 100%;
    border-radius: 3rpx;
  }

  &__cap {
    position: absolute;
    top: 50%;
    right: -8rpx;
    width: 6rpx;
    height: 14rpx;
    border-radius: 0 4rpx 4rpx 0;
    transform: translateY(-50%);
  }

  &__pct {
    font-size: 22rpx;
    font-weight: 600;
  }
}

.info {
  margin-bottom: 32rpx;
  padding: 0 28rpx;
  background: #f2f2f7;
  border-radius: 28rpx;

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24rpx 0;
    border-bottom: 1rpx solid #e5e5ea;

    &:last-child {
      border-bottom: none;
    }
  }

  &__k {
    font-size: 28rpx;
    color: #636366;
  }

  &__v {
    font-size: 28rpx;
    font-weight: 500;
    color: #1c1c1e;
  }
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28rpx;
  border-radius: 28rpx;
  font-size: 30rpx;
  font-weight: 600;

  &.primary {
    color: #fff;
    background: #007aff;
  }

  &.ghost {
    color: #1c1c1e;
    background: #f2f2f7;
  }
}
</style>
