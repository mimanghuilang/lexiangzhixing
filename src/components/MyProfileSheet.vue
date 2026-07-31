<template>
  <view class="mask" @tap="emit('close')">
    <view class="sheet" :class="{ dark }" @tap.stop>
      <view class="sheet__close-row">
        <view class="sheet__close" @tap="emit('close')">
          <text>×</text>
        </view>
      </view>

      <view class="profile">
        <view class="profile__avatar-wrap">
          <view class="profile__avatar">
            <text>🧑</text>
          </view>
          <view class="profile__badge" @tap="showVerify = true">
            <text>立即认证</text>
          </view>
        </view>
        <text class="profile__name">Robin han</text>
        <text class="profile__phone">13810322991</text>
      </view>

      <view class="block muted">
        <text class="block__title">常用功能</text>
        <view class="grid">
          <view v-for="item in common" :key="item.label" class="grid__item">
            <view class="grid__icon" :style="{ background: item.bg }">
              <text>{{ item.icon }}</text>
            </view>
            <text class="grid__label">{{ item.label }}</text>
          </view>
        </view>
      </view>

      <view class="block">
        <text class="block__title">我的钱包</text>
        <view class="wallet">
          <view v-for="(w, i) in wallet" :key="w.label" class="wallet__item" :class="{ last: i === wallet.length - 1 }">
            <text class="wallet__value">{{ w.value }}</text>
            <text class="wallet__label">{{ w.label }}</text>
          </view>
        </view>
      </view>

      <view class="block muted">
        <text class="block__title">其他功能</text>
        <view class="grid">
          <view v-for="item in others" :key="item.label" class="grid__item">
            <view class="grid__icon" :style="{ background: item.bg }">
              <text>{{ item.icon }}</text>
            </view>
            <text class="grid__label">{{ item.label }}</text>
          </view>
        </view>
      </view>

      <view class="block">
        <view class="block__head">
          <text class="block__title">换电记录</text>
          <text class="block__more">全部 ›</text>
        </view>
        <view v-for="o in ORDERS" :key="o.id" class="order">
          <view>
            <text class="order__name">{{ o.station }}</text>
            <text class="order__date">{{ o.date }}</text>
          </view>
          <view class="order__right">
            <text class="order__cost">{{ o.cost }}</text>
            <text class="order__status">{{ o.status }}</text>
          </view>
        </view>
      </view>
    </view>

    <view v-if="showVerify" class="verify" @tap.stop>
      <view class="verify__card" :class="{ dark }">
        <text class="verify__title">实名认证</text>
        <text class="verify__desc">请完成实名认证以使用换电与租车服务</text>
        <view class="verify__btn" @tap="onVerify">
          <text>去认证</text>
        </view>
        <view class="verify__cancel" @tap="showVerify = false">
          <text>取消</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ORDERS } from '@/data/stations'

defineProps<{ dark?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const showVerify = ref(false)

const common = [
  { bg: '#fff3e0', icon: '🧾', label: '我的订单' },
  { bg: '#fce4ec', icon: '🎁', label: '套餐代买' },
  { bg: '#e0f2f1', icon: '📋', label: '退租申请' },
  { bg: '#e8f5e9', icon: '🛵', label: '我的设备' },
]

const others = [
  { bg: '#e3f2fd', icon: '💬', label: '在线客服' },
  { bg: '#fce4ec', icon: '🔔', label: '消息通知' },
  { bg: '#f3e5f5', icon: '📜', label: '发票管理' },
  { bg: '#e8f5e9', icon: '⚙️', label: '设置' },
]

const wallet = [
  { value: '0.00', label: '卡包余额（元）' },
  { value: '0', label: '能源币' },
  { value: '0.00', label: '押金（元）' },
  { value: '0', label: '优惠券（张）' },
]

const onVerify = () => {
  showVerify.value = false
  uni.showToast({ title: '认证流程示意', icon: 'none' })
}
</script>

<style scoped lang="scss">
.mask {
  position: absolute;
  inset: 0;
  z-index: 55;
}

.sheet {
  position: absolute;
  top: 36%;
  right: 0;
  bottom: 0;
  left: 0;
  overflow-y: auto;
  background: #fff;
  border-radius: 48rpx 48rpx 0 0;
  box-shadow: 0 -8rpx 80rpx rgba(0, 0, 0, 0.18);

  &.dark {
    background: #1c1c1e;

    .profile__name,
    .block__title,
    .wallet__value,
    .order__name,
    .order__cost {
      color: #fff;
    }

    .profile__phone,
    .grid__label,
    .wallet__label,
    .order__date {
      color: #8e8e93;
    }

    .block.muted {
      background: #0a0a0a;
    }

    .sheet__close {
      background: #3a3a3c;
      color: #8e8e93;
    }
  }

  &__close-row {
    display: flex;
    justify-content: flex-end;
    padding: 28rpx 32rpx 0;
  }

  &__close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    background: #e5e5ea;
    color: #636366;
  }
}

.profile {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8rpx 0 40rpx;

  &__avatar-wrap {
    position: relative;
    margin-bottom: 24rpx;
  }

  &__avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 200rpx;
    height: 200rpx;
    font-size: 104rpx;
    background: linear-gradient(135deg, #7ec850, #4caf50);
    border: 6rpx solid #fff;
    border-radius: 50%;
    box-shadow: 0 8rpx 40rpx rgba(0, 0, 0, 0.15);
  }

  &__badge {
    position: absolute;
    bottom: -20rpx;
    left: 50%;
    padding: 8rpx 28rpx;
    font-size: 24rpx;
    font-weight: 600;
    color: #fff;
    white-space: nowrap;
    background: linear-gradient(90deg, #4cd964, #34c759);
    border-radius: 40rpx;
    box-shadow: 0 4rpx 16rpx rgba(52, 199, 89, 0.4);
    transform: translateX(-50%);
  }

  &__name {
    margin-bottom: 8rpx;
    font-size: 40rpx;
    font-weight: 700;
    color: #1c1c1e;
  }

  &__phone {
    font-size: 28rpx;
    color: #636366;
  }
}

.block {
  margin-bottom: 20rpx;
  background: #fff;

  &.muted {
    background: #f2f2f7;
  }

  &__title {
    display: block;
    padding: 28rpx 40rpx 20rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #1c1c1e;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-right: 40rpx;
  }

  &__more {
    font-size: 26rpx;
    color: #34c759;
  }
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8rpx;
  padding: 0 32rpx 36rpx;

  &__item {
    display: flex;
    flex-direction: column;
    gap: 12rpx;
    align-items: center;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 88rpx;
    height: 88rpx;
    font-size: 36rpx;
    border-radius: 24rpx;
  }

  &__label {
    font-size: 22rpx;
    color: #636366;
  }
}

.wallet {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 0 16rpx 36rpx;

  &__item {
    padding: 12rpx 8rpx;
    text-align: center;
    border-right: 1rpx solid #f0f0f0;

    &.last {
      border-right: none;
    }
  }

  &__value {
    display: block;
    font-size: 40rpx;
    font-weight: 700;
    color: #1c1c1e;
  }

  &__label {
    display: block;
    margin-top: 8rpx;
    font-size: 22rpx;
    line-height: 1.3;
    color: #636366;
  }
}

.order {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22rpx 40rpx;
  border-top: 1rpx solid #f0f0f0;

  &__name {
    display: block;
    font-size: 28rpx;
    font-weight: 500;
    color: #1c1c1e;
  }

  &__date {
    display: block;
    margin-top: 4rpx;
    font-size: 24rpx;
    color: #636366;
  }

  &__right {
    text-align: right;
  }

  &__cost {
    display: block;
    font-size: 28rpx;
    font-weight: 600;
    color: #1c1c1e;
  }

  &__status {
    display: block;
    margin-top: 4rpx;
    font-size: 24rpx;
    color: #34c759;
  }
}

.verify {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.35);

  &__card {
    width: 78%;
    padding: 40rpx;
    background: #fff;
    border-radius: 28rpx;

    &.dark {
      background: #2c2c2e;

      .verify__title {
        color: #fff;
      }
    }
  }

  &__title {
    display: block;
    font-size: 34rpx;
    font-weight: 700;
    color: #1c1c1e;
    text-align: center;
  }

  &__desc {
    display: block;
    margin: 16rpx 0 32rpx;
    font-size: 26rpx;
    color: #8e8e93;
    text-align: center;
  }

  &__btn {
    padding: 24rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #fff;
    text-align: center;
    background: #34c759;
    border-radius: 24rpx;
  }

  &__cancel {
    margin-top: 16rpx;
    font-size: 28rpx;
    color: #8e8e93;
    text-align: center;
  }
}
</style>
