<template>
  <view class="mask" @tap="emit('close')">
    <view class="panel" :class="{ dark }" @tap.stop>
      <view class="panel__title-row">
        <text class="panel__title">服务切换</text>
        <view class="panel__close" @tap="emit('close')">
          <text>×</text>
        </view>
      </view>
      <view class="panel__grid">
        <view
          v-for="svc in SERVICE_ITEMS"
          :key="svc.id"
          class="svc"
          @tap="onSelect(svc.id)"
        >
          <view class="svc__icon" :class="{ active: active === svc.id }">
            <text>{{ svc.icon }}</text>
          </view>
          <text class="svc__label" :class="{ active: active === svc.id }">{{ svc.label }}</text>
        </view>
      </view>
      <view class="panel__attr">
        <text class="panel__attr-main">🗺️ 腾讯地图</text>
        <text class="panel__attr-sub">位置服务由腾讯地图提供</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { SERVICE_ITEMS } from '@/data/stations'
import type { ServiceId } from '@/types/station'

const props = defineProps<{
  activeService: ServiceId
  dark?: boolean
}>()

const emit = defineEmits<{
  close: []
  select: [id: ServiceId]
}>()

const active = ref(props.activeService)
watch(() => props.activeService, (v) => { active.value = v })

const onSelect = (id: ServiceId) => {
  active.value = id
  emit('select', id)
}
</script>

<style scoped lang="scss">
.mask {
  position: absolute;
  inset: 0;
  z-index: 60;
}

.panel {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding-bottom: calc(36rpx + env(safe-area-inset-bottom));
  background: #fff;
  border-radius: 40rpx 40rpx 0 0;
  box-shadow: 0 -8rpx 64rpx rgba(0, 0, 0, 0.18);

  &.dark {
    background: #1c1c1e;

    .panel__title {
      color: #fff;
    }

    .panel__close {
      background: #3a3a3c;
      color: #8e8e93;
    }

    .svc__icon:not(.active) {
      background: #2c2c2e;
    }
  }

  &__title-row {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 36rpx 40rpx 0;
  }

  &__title {
    font-size: 34rpx;
    font-weight: 600;
    color: #1c1c1e;
  }

  &__close {
    position: absolute;
    top: 28rpx;
    right: 32rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    background: #e5e5ea;
    color: #636366;
    font-size: 30rpx;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16rpx;
    padding: 48rpx 32rpx 40rpx;
  }

  &__attr {
    padding-top: 8rpx;
    text-align: center;
  }

  &__attr-main {
    display: block;
    font-size: 24rpx;
    color: #8e8e93;
  }

  &__attr-sub {
    display: block;
    margin-top: 4rpx;
    font-size: 22rpx;
    color: #aeaeb2;
  }
}

.svc {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  align-items: center;

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 124rpx;
    height: 124rpx;
    font-size: 56rpx;
    background: #f2f2f7;
    border-radius: 50%;

    &.active {
      background: linear-gradient(135deg, #007aff, #0055d4);
      box-shadow: 0 8rpx 32rpx rgba(0, 122, 255, 0.35);
    }
  }

  &__label {
    font-size: 24rpx;
    color: #636366;
    white-space: nowrap;

    &.active {
      font-weight: 600;
      color: #007aff;
    }
  }
}
</style>
