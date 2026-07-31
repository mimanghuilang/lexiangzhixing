<template>
  <view class="qr">
    <view class="qr__top">
      <view class="qr__btn" @tap="emit('close')">
        <text>取消</text>
      </view>
      <text class="qr__title">扫码换电</text>
      <view class="qr__btn" @tap="onAlbum">
        <text>相册</text>
      </view>
    </view>

    <view class="qr__frame">
      <view class="qr__corner tl" />
      <view class="qr__corner tr" />
      <view class="qr__corner bl" />
      <view class="qr__corner br" />
      <view class="qr__line" :class="{ done: scanned }" />
    </view>

    <text class="qr__hint">{{ scanned ? '识别成功，请确认换电' : '将二维码放入框内，即可自动扫描' }}</text>
    <view v-if="scanned" class="qr__ok" @tap="emit('close')">
      <text>完成</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const emit = defineEmits<{ close: [] }>()
const scanned = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  timer = setTimeout(() => {
    scanned.value = true
  }, 2200)
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})

const onAlbum = () => {
  uni.showToast({ title: '相册扫码示意', icon: 'none' })
}
</script>

<style scoped lang="scss">
.qr {
  position: absolute;
  inset: 0;
  z-index: 70;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #0d1117;

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: calc(52px + env(safe-area-inset-top)) 40rpx 32rpx;
    box-sizing: border-box;
  }

  &__btn {
    padding: 16rpx 32rpx;
    font-size: 30rpx;
    color: #fff;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 40rpx;
  }

  &__title {
    font-size: 32rpx;
    font-weight: 600;
    color: #fff;
  }

  &__frame {
    position: relative;
    width: 440rpx;
    height: 440rpx;
    margin-top: 120rpx;
  }

  &__corner {
    position: absolute;
    width: 48rpx;
    height: 48rpx;
    border: 6rpx solid #007aff;

    &.tl {
      top: 0;
      left: 0;
      border-right: none;
      border-bottom: none;
    }

    &.tr {
      top: 0;
      right: 0;
      border-bottom: none;
      border-left: none;
    }

    &.bl {
      bottom: 0;
      left: 0;
      border-top: none;
      border-right: none;
    }

    &.br {
      right: 0;
      bottom: 0;
      border-top: none;
      border-left: none;
    }
  }

  &__line {
    position: absolute;
    top: 0;
    left: 20rpx;
    right: 20rpx;
    height: 4rpx;
    background: linear-gradient(90deg, transparent, #007aff, transparent);
    animation: scan 2s linear infinite;

    &.done {
      animation: none;
      top: 50%;
      background: #34c759;
    }
  }

  &__hint {
    margin-top: 48rpx;
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.75);
  }

  &__ok {
    margin-top: 40rpx;
    padding: 20rpx 64rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #fff;
    background: #34c759;
    border-radius: 40rpx;
  }
}

@keyframes scan {
  0% { top: 8%; }
  100% { top: 90%; }
}
</style>
