<template>
  <view class="map-wrap">
    <map
      id="lx-map"
      class="map"
      :latitude="center.latitude"
      :longitude="center.longitude"
      :scale="center.scale"
      :markers="markers"
      :show-location="true"
      :enable-poi="true"
      :enable-traffic="false"
      provider="tencent"
      @markertap="onMarkerTap"
      @regionchange="onRegionChange"
    />
  </view>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { DEFAULT_MAP_CENTER } from '@/config/map'
import type { MapPoint, UniMapMarker } from '@/types/station'

const props = defineProps<{
  points: MapPoint[]
  color: string
  pin: string
  selectedId?: string | null
}>()

const emit = defineEmits<{
  select: [point: MapPoint]
}>()

const center = reactive({
  latitude: DEFAULT_MAP_CENTER.latitude,
  longitude: DEFAULT_MAP_CENTER.longitude,
  scale: DEFAULT_MAP_CENTER.scale,
})

const idToPoint = computed(() => {
  const map = new Map<number, MapPoint>()
  props.points.forEach((p, index) => {
    map.set(index + 1, p)
  })
  return map
})

const markers = computed<UniMapMarker[]>(() =>
  props.points.map((p, index) => {
    const selected = props.selectedId === p.id
    const closed = p.status === 'closed'
    const label =
      p.status === 'closed'
        ? '✕'
        : p.avail !== undefined && p.total !== undefined
          ? `${p.avail}/${p.total}`
          : p.count !== undefined
            ? String(p.count)
            : p.sub

    const bg = closed ? '#8e8e93' : p.status === 'busy' ? '#ff9500' : props.color

    return {
      id: index + 1,
      latitude: p.latitude,
      longitude: p.longitude,
      title: p.name,
      iconPath: closed ? '/static/markers/pin-gray.png' : props.pin,
      width: selected ? 40 : 32,
      height: selected ? 40 : 32,
      callout: {
        content: `${p.name}\n${label}`,
        display: selected ? 'ALWAYS' : 'BYCLICK',
        padding: 8,
        borderRadius: 8,
        fontSize: 12,
        color: '#ffffff',
        bgColor: bg,
      },
    }
  }),
)

watch(
  () => props.points,
  (list) => {
    if (!list.length) return
    const avgLat = list.reduce((s, p) => s + p.latitude, 0) / list.length
    const avgLng = list.reduce((s, p) => s + p.longitude, 0) / list.length
    center.latitude = avgLat
    center.longitude = avgLng
  },
  { immediate: true },
)

const onMarkerTap = (e: { detail?: { markerId?: number } }) => {
  const markerId = e.detail?.markerId
  if (markerId == null) return
  const point = idToPoint.value.get(markerId)
  if (point) emit('select', point)
}

const onRegionChange = () => {
  // reserved for later search-in-bounds
}

const moveToUser = () => {
  uni.getLocation({
    type: 'gcj02',
    success: (res) => {
      center.latitude = res.latitude
      center.longitude = res.longitude
      center.scale = 15
      const ctx = uni.createMapContext('lx-map')
      ctx.moveToLocation({})
    },
    fail: () => {
      uni.showToast({ title: '定位失败，请检查权限', icon: 'none' })
    },
  })
}

const resetCenter = () => {
  center.latitude = DEFAULT_MAP_CENTER.latitude
  center.longitude = DEFAULT_MAP_CENTER.longitude
  center.scale = DEFAULT_MAP_CENTER.scale
}

defineExpose({ moveToUser, resetCenter, center })
</script>

<style scoped lang="scss">
.map-wrap {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.map {
  width: 100%;
  height: 100%;
}
</style>
