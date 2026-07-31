<template>
  <view class="home" :class="{ dark: theme.dark }">
    <MapCanvas
      ref="mapRef"
      :points="points"
      :color="meta.color"
      :pin="meta.pin"
      :selected-id="selectedId"
      @select="onSelectPoint"
    />

    <view v-if="!navigating" class="info-card" :style="{ background: theme.glass }">
      <view class="info-card__row">
        <text class="info-card__icon">{{ meta.icon }}</text>
        <text class="info-card__label" :style="{ color: meta.color }">{{ meta.label }}</text>
      </view>
      <text class="info-card__line" :style="{ color: theme.sub }">
        附近 <text class="em" :style="{ color: theme.label }">{{ openCount }}</text> 个可用
      </text>
      <text v-if="activeService === 'swap'" class="info-card__line" :style="{ color: theme.sub }">
        共 <text class="em" :style="{ color: theme.label }">{{ totalAvail }}</text> 块电池可换
      </text>
      <text v-else-if="nearestOpen" class="info-card__line" :style="{ color: theme.sub }">
        最近 {{ nearestOpen.distance }}
      </text>
    </view>

    <view v-if="navigating" class="nav-banner">
      <text class="nav-banner__icon">🧭</text>
      <view>
        <text class="nav-banner__title">正在导航中…</text>
        <text class="nav-banner__sub">前往 {{ detail?.name || selectedPoint?.name }}</text>
      </view>
    </view>

    <view class="fab" :style="{ bottom: `calc(${100 - snapTop}% + 28rpx)` }">
      <view class="fab__btn" :style="{ background: theme.glass }" @tap="showServiceSwitch = true">
        <text class="fab__grid">▦</text>
      </view>
      <view class="fab__btn" :style="{ background: theme.glass }" @tap="theme.toggle()">
        <text>{{ theme.dark ? '☀️' : '🌙' }}</text>
      </view>
      <view class="fab__btn" :style="{ background: theme.glass }" @tap="onLocate">
        <text class="fab__loc">➤</text>
      </view>
    </view>

    <BottomSheet v-model:snap="snap" :dark="theme.dark">
      <view class="search-row">
        <view class="search" :class="{ dark: theme.dark }">
          <text class="search__qr" @tap="onScanCode">▣</text>
          <input
            v-model="searchText"
            class="search__input"
            :style="{ color: theme.label }"
            placeholder="扫描二维码或输入设备编码"
            placeholder-class="search__ph"
          />
          <text class="search__mic" @tap="onMic">🎙</text>
        </view>
        <view class="avatar" @tap="showProfile = true">
          <text>🧑‍💼</text>
        </view>
      </view>

      <scroll-view v-if="snap !== 'peek'" scroll-y class="sheet-scroll">
        <view class="section">
          <view class="section__head">
            <text class="section__title" :style="{ color: theme.label }">服务</text>
            <text class="section__more" :style="{ color: theme.sub }">›</text>
          </view>
          <view class="services">
            <view
              v-for="item in HOME_SERVICES"
              :key="item.key"
              class="services__item"
              @tap="onHomeService(item.key)"
            >
              <view class="services__icon" :style="{ background: item.bg }">
                <text>{{ item.icon }}</text>
              </view>
              <text class="services__label" :style="{ color: theme.sub }">{{ item.label }}</text>
            </view>
          </view>
        </view>

        <view class="gap" :style="{ background: theme.sectionBg }" />

        <view class="section">
          <view class="section__head">
            <text class="section__title" :style="{ color: theme.label }">推荐福利</text>
            <text class="section__more" :style="{ color: theme.sub }">›</text>
          </view>
          <view class="banner primary">
            <view>
              <text class="banner__sub">发现优惠活动</text>
              <text class="banner__title">优惠福利精彩多多</text>
              <text class="banner__desc">大额优惠快来领</text>
            </view>
            <view class="banner__go">
              <text>GO</text>
            </view>
          </view>
          <view class="banner green" :class="{ dark: theme.dark }">
            <view class="banner__tag">
              <text>限时</text>
            </view>
            <text class="banner__big">绿通换电福利群</text>
            <text class="banner__desc2">专属客服 福利好礼 更多精彩等你来</text>
          </view>
        </view>

        <view class="gap" :style="{ background: theme.sectionBg }" />

        <view class="section packages">
          <view class="section__head">
            <text class="section__title" :style="{ color: theme.label }">推荐套餐</text>
            <text class="section__more" :style="{ color: theme.sub }">›</text>
          </view>
          <scroll-view scroll-x class="packages__scroll">
            <view v-for="pkg in PACKAGES" :key="pkg.title" class="pkg" :class="{ dark: theme.dark }">
              <text class="pkg__emoji">{{ pkg.emoji }}</text>
              <text class="pkg__title" :style="{ color: theme.label }">{{ pkg.title }}</text>
              <view class="pkg__price">
                <text class="pkg__yen">¥</text>
                <text class="pkg__num">{{ pkg.price }}</text>
                <text class="pkg__unit">{{ pkg.unit }}</text>
              </view>
              <view class="pkg__tag" :style="{ background: `${pkg.tagColor}22`, color: pkg.tagColor }">
                <text>{{ pkg.tag }}</text>
              </view>
            </view>
          </scroll-view>
        </view>
      </scroll-view>
    </BottomSheet>

    <StationDetailSheet
      v-if="detail"
      :station="detail"
      :dark="theme.dark"
      @close="closeDetail"
      @navigate="onNavigate"
    />
    <PointCallout
      v-if="selectedPoint && activeService !== 'swap'"
      :point="selectedPoint"
      :color="meta.color"
      :icon="meta.icon"
      :dark="theme.dark"
      @close="selectedPoint = null"
    />
    <ServiceSwitchSheet
      v-if="showServiceSwitch"
      :active-service="activeService"
      :dark="theme.dark"
      @close="showServiceSwitch = false"
      @select="switchService"
    />
    <MyProfileSheet v-if="showProfile" :dark="theme.dark" @close="showProfile = false" />
    <BatteryManagerSheet v-if="showBatteryMgr" :dark="theme.dark" @close="showBatteryMgr = false" />
    <VehicleManagerSheet v-if="showVehicleMgr" :dark="theme.dark" @close="showVehicleMgr = false" />
    <TestRideSheet v-if="showTestRide" :dark="theme.dark" @close="showTestRide = false" />
    <RiderRecruitSheet v-if="showRiderRecruit" :dark="theme.dark" @close="showRiderRecruit = false" />
    <RideStationSheet
      v-if="rideStationPoint"
      :point="rideStationPoint"
      :dark="theme.dark"
      @close="closeRideStation"
    />
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BatteryManagerSheet from '@/components/BatteryManagerSheet.vue'
import BottomSheet from '@/components/BottomSheet.vue'
import MapCanvas from '@/components/MapCanvas.vue'
import MyProfileSheet from '@/components/MyProfileSheet.vue'
import PointCallout from '@/components/PointCallout.vue'
import RideStationSheet from '@/components/RideStationSheet.vue'
import RiderRecruitSheet from '@/components/RiderRecruitSheet.vue'
import ServiceSwitchSheet from '@/components/ServiceSwitchSheet.vue'
import StationDetailSheet from '@/components/StationDetailSheet.vue'
import TestRideSheet from '@/components/TestRideSheet.vue'
import VehicleManagerSheet from '@/components/VehicleManagerSheet.vue'
import {
  HOME_SERVICES,
  PACKAGES,
  SERVICE_META,
  SERVICE_POINTS,
  STATIONS,
} from '@/data/stations'
import { useThemeStore } from '@/stores'
import type { MapPoint, ServiceId, SheetSnap, Station } from '@/types/station'

const SNAPS: Record<SheetSnap, number> = { peek: 89, half: 48, full: 9 }

const theme = useThemeStore()
const snap = ref<SheetSnap>('peek')
const snapTop = computed(() => SNAPS[snap.value])
const mapRef = ref<{ moveToUser: () => void } | null>(null)

const activeService = ref<ServiceId>('swap')
const selectedId = ref<string | null>(null)
const detail = ref<Station | null>(null)
const selectedPoint = ref<MapPoint | null>(null)
const rideStationPoint = ref<MapPoint | null>(null)
const searchText = ref('')
const navigating = ref(false)

const showServiceSwitch = ref(false)
const showProfile = ref(false)
const showBatteryMgr = ref(false)
const showVehicleMgr = ref(false)
const showTestRide = ref(false)
const showRiderRecruit = ref(false)

const meta = computed(() => SERVICE_META[activeService.value])
const points = computed(() => SERVICE_POINTS[activeService.value])
const openCount = computed(() => points.value.filter((p) => p.status !== 'closed').length)
const totalAvail = computed(() => STATIONS.reduce((s, st) => s + st.available, 0))
const nearestOpen = computed(() =>
  [...STATIONS].filter((s) => s.available > 0).sort((a, b) => a.distanceM - b.distanceM)[0],
)

watch(navigating, (v) => {
  if (!v) return
  setTimeout(() => {
    navigating.value = false
  }, 3000)
})

const switchService = (id: ServiceId) => {
  activeService.value = id
  selectedId.value = null
  selectedPoint.value = null
  detail.value = null
  rideStationPoint.value = null
  showServiceSwitch.value = false
}

const onSelectPoint = (p: MapPoint) => {
  selectedId.value = p.id
  selectedPoint.value = null
  if (activeService.value === 'swap') {
    detail.value = STATIONS.find((s) => s.id === p.id) || null
  } else if (activeService.value === 'ride' && p.longRent) {
    rideStationPoint.value = p
  } else {
    selectedPoint.value = p
  }
}

const closeDetail = () => {
  detail.value = null
  selectedId.value = null
}

const closeRideStation = () => {
  rideStationPoint.value = null
  selectedId.value = null
}

const onNavigate = () => {
  navigating.value = true
  detail.value = null
}

const onLocate = () => {
  mapRef.value?.moveToUser()
}

const onScanCode = () => {
  uni.scanCode({
    onlyFromCamera: false,
    scanType: ['qrCode', 'barCode'],
    success: (res) => {
      const code = (res.result || '').trim()
      if (!code) {
        uni.showToast({ title: '未识别到有效内容', icon: 'none' })
        return
      }
      searchText.value = code
      uni.showToast({ title: '扫码成功', icon: 'success' })
    },
    fail: (err) => {
      const msg = err.errMsg || ''
      if (msg.includes('cancel') || msg.includes('取消')) return
      uni.showToast({ title: '扫码失败', icon: 'none' })
    },
  })
}

const onMic = () => {
  uni.showToast({ title: '语音输入暂不支持', icon: 'none' })
}

const onHomeService = (key: string) => {
  if (key === 'testride') showTestRide.value = true
  else if (key === 'battery') showBatteryMgr.value = true
  else if (key === 'vehicle') showVehicleMgr.value = true
  else if (key === 'recruit') showRiderRecruit.value = true
}
</script>

<style scoped lang="scss">
.home {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #f2f2f7;

  &.dark {
    background: #111;
  }
}

.info-card {
  position: absolute;
  top: calc(52px + env(safe-area-inset-top) - 20px);
  left: 32rpx;
  z-index: 20;
  min-width: 260rpx;
  padding: 20rpx 28rpx;
  border-radius: 28rpx;
  box-shadow: 0 4rpx 32rpx rgba(0, 0, 0, 0.12);

  &__row {
    display: flex;
    gap: 12rpx;
    align-items: center;
    margin-bottom: 8rpx;
  }

  &__icon {
    font-size: 32rpx;
  }

  &__label {
    font-size: 26rpx;
    font-weight: 700;
  }

  &__line {
    display: block;
    font-size: 22rpx;
    line-height: 1.5;
  }
}

.em {
  font-weight: 600;
}

.nav-banner {
  position: absolute;
  top: calc(52px + env(safe-area-inset-top) - 20px);
  right: 32rpx;
  left: 32rpx;
  z-index: 30;
  display: flex;
  gap: 20rpx;
  align-items: center;
  padding: 24rpx 32rpx;
  background: #34c759;
  border-radius: 28rpx;
  box-shadow: 0 8rpx 40rpx rgba(52, 199, 89, 0.4);

  &__icon {
    font-size: 40rpx;
  }

  &__title {
    display: block;
    font-size: 30rpx;
    font-weight: 600;
    color: #fff;
  }

  &__sub {
    display: block;
    margin-top: 4rpx;
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.85);
  }
}

.fab {
  position: absolute;
  right: 28rpx;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  transition: bottom 0.4s cubic-bezier(0.32, 0.72, 0, 1);

  &__btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72rpx;
    height: 72rpx;
    font-size: 32rpx;
    border-radius: 50%;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.16);
  }

  &__grid {
    font-size: 28rpx;
    color: #1c1c1e;
  }

  &__loc {
    font-size: 28rpx;
    color: #007aff;
    transform: rotate(-45deg);
  }
}

.search-row {
  display: flex;
  flex-shrink: 0;
  gap: 20rpx;
  align-items: center;
  padding: 20rpx 28rpx 0;
}

.search {
  display: flex;
  flex: 1;
  gap: 16rpx;
  align-items: center;
  min-width: 0;
  padding: 18rpx 24rpx;
  background: rgba(242, 242, 247, 0.92);
  border: 1rpx solid rgba(60, 60, 67, 0.1);
  border-radius: 28rpx;
  box-shadow: 0 4rpx 24rpx rgba(0, 0, 0, 0.08);

  &.dark {
    background: rgba(44, 44, 46, 0.9);
    border-color: rgba(255, 255, 255, 0.08);
  }

  &__qr,
  &__mic {
    flex-shrink: 0;
    font-size: 34rpx;
    color: #8e8e93;
  }

  &__input {
    flex: 1;
    min-width: 0;
    font-size: 30rpx;
  }

  &__ph {
    color: #8e8e93;
  }
}

.avatar {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 92rpx;
  height: 92rpx;
  font-size: 48rpx;
  background: linear-gradient(135deg, #007aff, #5856d6);
  border-radius: 50%;
  box-shadow: 0 6rpx 20rpx rgba(88, 86, 214, 0.35);
}

.sheet-scroll {
  flex: 1;
  height: 0;
}

.section {
  padding-bottom: 8rpx;

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 36rpx 24rpx;
  }

  &__title {
    font-size: 32rpx;
    font-weight: 600;
  }

  &__more {
    font-size: 26rpx;
  }

  &.packages {
    padding-bottom: 64rpx;
  }
}

.gap {
  height: 16rpx;
}

.services {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8rpx;
  padding: 0 20rpx 40rpx;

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
    width: 116rpx;
    height: 116rpx;
    font-size: 48rpx;
    border-radius: 50%;
  }

  &__label {
    font-size: 24rpx;
    white-space: nowrap;
  }
}

.banner {
  margin: 0 28rpx 20rpx;
  overflow: hidden;
  border-radius: 28rpx;

  &.primary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 28rpx 32rpx;
    background: linear-gradient(120deg, #7b4dff 0%, #4a90d9 50%, #43b89c 100%);
  }

  &.green {
    padding: 28rpx 32rpx;
    background: #e8f5e9;

    &.dark {
      background: #1a2a1a;
    }
  }

  &__sub {
    display: block;
    margin-bottom: 8rpx;
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.85);
  }

  &__title {
    display: block;
    margin-bottom: 12rpx;
    font-size: 34rpx;
    font-weight: 700;
    color: #fff;
  }

  &__desc {
    display: block;
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.75);
  }

  &__go {
    padding: 16rpx 32rpx;
    font-size: 28rpx;
    font-weight: 700;
    color: #fff;
    background: #ff9500;
    border-radius: 40rpx;
  }

  &__tag {
    display: inline-flex;
    margin-bottom: 8rpx;
    padding: 2rpx 12rpx;
    font-size: 22rpx;
    font-weight: 600;
    color: #fff;
    background: #ff3b30;
    border-radius: 8rpx;
  }

  &__big {
    display: block;
    margin-bottom: 8rpx;
    font-size: 38rpx;
    font-weight: 800;
    color: #1b5e20;
  }

  &__desc2 {
    display: block;
    font-size: 24rpx;
    color: #388e3c;
  }
}

.packages__scroll {
  white-space: nowrap;
  padding: 0 28rpx;
}

.pkg {
  display: inline-flex;
  flex-direction: column;
  width: 280rpx;
  margin-right: 24rpx;
  padding: 24rpx;
  vertical-align: top;
  background: #f8f8fa;
  border-radius: 24rpx;
  white-space: normal;

  &.dark {
    background: #2c2c2e;
  }

  &__emoji {
    font-size: 40rpx;
  }

  &__title {
    margin: 12rpx 0;
    font-size: 26rpx;
    font-weight: 600;
    line-height: 1.35;
  }

  &__price {
    display: flex;
    align-items: baseline;
  }

  &__yen {
    font-size: 24rpx;
    color: #ff3b30;
  }

  &__num {
    font-size: 40rpx;
    font-weight: 800;
    color: #ff3b30;
  }

  &__unit {
    margin-left: 4rpx;
    font-size: 22rpx;
    color: #8e8e93;
  }

  &__tag {
    display: inline-flex;
    align-self: flex-start;
    margin-top: 12rpx;
    padding: 6rpx 14rpx;
    font-size: 22rpx;
    font-weight: 600;
    border-radius: 12rpx;
  }
}
</style>
