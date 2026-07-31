<template>
  <view class="page" :class="{ dark }">
    <view class="nav">
      <view class="nav__back" @tap="emit('close')">
        <text>‹</text>
      </view>
      <text class="nav__title">试驾预约</text>
      <view class="nav__action" @tap="onSubmit">
        <text>预约</text>
      </view>
    </view>

    <scroll-view scroll-y class="body">
      <view class="card form">
        <view class="form__left">
          <view class="field">
            <text class="field__label">联系人姓名</text>
            <input v-model="contactName" class="field__input" :class="{ scanning }" placeholder="输入姓名/扫描驾驶证识别" />
          </view>
          <view class="field">
            <text class="field__label">手机号码</text>
            <input v-model="phone" class="field__input" :class="{ scanning }" type="number" placeholder="输入手机号/扫描驾驶证识别" />
          </view>
        </view>
        <view class="camera" :class="{ scanning }" @tap="onScan">
          <text>{{ scanning ? '识别中' : '📷' }}</text>
        </view>
      </view>

      <view class="card">
        <text class="card__title">车型</text>
        <view v-for="m in VEHICLE_MODELS" :key="m.id" class="option" :class="{ active: selectedModel === m.id }" @tap="selectedModel = m.id">
          <text>{{ m.name }}</text>
          <text v-if="m.tag" class="tag" :style="{ color: m.color }">{{ m.tag }}</text>
        </view>
      </view>

      <view class="card">
        <text class="card__title">体验门店</text>
        <view v-for="loc in TESTRIDE_LOCATIONS" :key="loc.id" class="option" :class="{ active: selectedLoc === loc.id }" @tap="selectedLoc = loc.id">
          <view>
            <text class="option__name">{{ loc.name }}</text>
            <text class="option__sub">{{ loc.dist }}</text>
          </view>
        </view>
      </view>

      <view class="card">
        <text class="card__title">预约日期</text>
        <scroll-view scroll-x class="dates">
          <view
            v-for="(d, i) in dates"
            :key="i"
            class="date"
            :class="{ active: selectedDate === i }"
            @tap="selectedDate = i"
          >
            <text class="date__week">周{{ d.weekday }}</text>
            <text class="date__day">{{ d.label }}</text>
          </view>
        </scroll-view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TESTRIDE_LOCATIONS, VEHICLE_MODELS } from '@/data/stations'

defineProps<{ dark?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const contactName = ref('')
const phone = ref('')
const selectedLoc = ref(TESTRIDE_LOCATIONS[0].id)
const selectedModel = ref(VEHICLE_MODELS[0].id)
const selectedDate = ref(0)
const scanning = ref(false)

const today = new Date()
const dates = Array.from({ length: 5 }, (_, i) => {
  const d = new Date(today)
  d.setDate(today.getDate() + i + 1)
  return {
    label: i === 0 ? '明天' : `${d.getMonth() + 1}/${d.getDate()}`,
    weekday: ['日', '一', '二', '三', '四', '五', '六'][d.getDay()],
  }
})

const onScan = () => {
  scanning.value = true
  setTimeout(() => {
    contactName.value = '李明'
    phone.value = '13812345678'
    scanning.value = false
  }, 1800)
}

const onSubmit = () => {
  uni.showToast({ title: '预约已提交（示意）', icon: 'none' })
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
    .option__sub,
    .date__week {
      color: #8e8e93;
    }

    .option,
    .date {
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
    background: linear-gradient(135deg, #1a1a2e, #16213e);
    border-radius: 40rpx;
  }
}

.body {
  flex: 1;
  height: 0;
}

.card {
  margin: 24rpx 0 0;
  padding: 0 32rpx 24rpx;
  background: #fff;

  &__title {
    display: block;
    padding: 28rpx 0 16rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #1c1c1e;
  }

  &.form {
    position: relative;
    display: flex;
    padding-right: 32rpx;
  }
}

.form__left {
  flex: 1;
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
    color: #1c1c1e;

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
  background: linear-gradient(135deg, #1a1a2e, #3a3a6e);
  border-radius: 50%;
  box-shadow: 0 8rpx 32rpx rgba(26, 26, 46, 0.35);
  transform: translateY(-50%);

  &.scanning {
    background: linear-gradient(135deg, #ff9500, #ff6b00);
  }
}

.option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
  padding: 24rpx;
  background: #f2f2f7;
  border: 2rpx solid transparent;
  border-radius: 20rpx;

  &.active {
    background: rgba(0, 122, 255, 0.08);
    border-color: #007aff;
  }

  &__name {
    display: block;
    font-size: 28rpx;
    color: #1c1c1e;
  }

  &__sub {
    display: block;
    margin-top: 6rpx;
    font-size: 22rpx;
    color: #8e8e93;
  }
}

.tag {
  font-size: 22rpx;
  font-weight: 600;
}

.dates {
  white-space: nowrap;
}

.date {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  width: 120rpx;
  margin-right: 16rpx;
  padding: 20rpx 0;
  background: #f2f2f7;
  border-radius: 20rpx;

  &.active {
    color: #fff;
    background: #007aff;

    .date__week {
      color: rgba(255, 255, 255, 0.8);
    }
  }

  &__week {
    font-size: 22rpx;
    color: #8e8e93;
  }

  &__day {
    margin-top: 8rpx;
    font-size: 28rpx;
    font-weight: 600;
  }
}
</style>
