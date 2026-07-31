<template>
  <view class="page" :class="{ dark }">
    <view class="nav">
      <view class="nav__back" @tap="emit('close')">
        <text>‹</text>
      </view>
      <text class="nav__title">骑手招募</text>
      <view class="nav__action" @tap="onSubmit">
        <text>申请</text>
      </view>
    </view>

    <scroll-view scroll-y class="body">
      <view class="card form">
        <view class="form__left">
          <view class="field">
            <text class="field__label">真实姓名</text>
            <input v-model="name" class="field__input" :class="{ scanning }" placeholder="输入真实姓名/上传身份证" />
          </view>
          <view class="field">
            <text class="field__label">证件号</text>
            <input v-model="idNum" class="field__input" :class="{ scanning }" placeholder="输入证件号/上传身份证" />
          </view>
        </view>
        <view class="camera" :class="{ scanning }" @tap="onScan">
          <text>{{ scanning ? '识别中' : '📷' }}</text>
        </view>
      </view>

      <view class="card">
        <text class="card__title">服务地点</text>
        <view
          v-for="loc in NEARBY_LOCATIONS"
          :key="loc.id"
          class="option"
          :class="{ active: selectedLoc === loc.id }"
          @tap="selectedLoc = loc.id"
        >
          <view>
            <text class="tag">{{ loc.tag }}</text>
            <text class="option__name">{{ loc.name }}</text>
            <text class="option__sub">{{ loc.dist }}</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { NEARBY_LOCATIONS } from '@/data/stations'

defineProps<{ dark?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const name = ref('')
const idNum = ref('')
const selectedLoc = ref(NEARBY_LOCATIONS[0].id)
const scanning = ref(false)

const onScan = () => {
  scanning.value = true
  setTimeout(() => {
    name.value = '王建国'
    idNum.value = '110105198806124517'
    scanning.value = false
  }, 1800)
}

const onSubmit = () => {
  uni.showToast({ title: '申请已提交（示意）', icon: 'none' })
  emit('close')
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
    .card__title,
    .option__name,
    .field__input {
      color: #fff;
    }

    .field__label,
    .option__sub {
      color: #8e8e93;
    }

    .option {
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
  border-bottom: 1rpx solid #e5e5ea;

  &__back {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72rpx;
    height: 72rpx;
    font-size: 48rpx;
  }

  &__title {
    font-size: 34rpx;
    font-weight: 600;
  }

  &__action {
    padding: 16rpx 44rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #fff;
    background: linear-gradient(135deg, #388e3c, #2e7d32);
    border-radius: 40rpx;
  }
}

.body {
  flex: 1;
  height: 0;
}

.card {
  margin-top: 24rpx;
  padding: 0 32rpx 24rpx;
  background: #fff;

  &__title {
    display: block;
    padding: 28rpx 0 16rpx;
    font-size: 30rpx;
    font-weight: 600;
  }

  &.form {
    position: relative;
  }
}

.form__left {
  padding-right: 180rpx;
}

.field {
  padding: 28rpx 0;
  border-bottom: 1rpx solid #e5e5ea;

  &:last-child {
    border-bottom: none;
  }

  &__label {
    display: block;
    margin-bottom: 12rpx;
    font-size: 26rpx;
    color: #636366;
  }

  &__input {
    width: 100%;
    font-size: 30rpx;

    &.scanning {
      color: #007aff;
    }
  }
}

.camera {
  position: absolute;
  top: 50%;
  right: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 144rpx;
  height: 144rpx;
  font-size: 40rpx;
  color: #fff;
  background: linear-gradient(135deg, #388e3c, #2e7d32);
  border-radius: 50%;
  transform: translateY(-50%);

  &.scanning {
    background: linear-gradient(135deg, #ff9500, #ff6b00);
  }
}

.option {
  margin-bottom: 16rpx;
  padding: 24rpx;
  background: #f2f2f7;
  border: 2rpx solid transparent;
  border-radius: 20rpx;

  &.active {
    background: rgba(56, 142, 60, 0.1);
    border-color: #34c759;
  }

  &__name {
    display: block;
    margin-top: 8rpx;
    font-size: 28rpx;
  }

  &__sub {
    display: block;
    margin-top: 6rpx;
    font-size: 22rpx;
    color: #8e8e93;
  }
}

.tag {
  display: inline-block;
  padding: 2rpx 12rpx;
  font-size: 20rpx;
  color: #fff;
  background: #34c759;
  border-radius: 8rpx;
}
</style>
