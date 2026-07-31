import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const dark = ref(false)

  const toggle = () => {
    dark.value = !dark.value
  }

  const label = computed(() => (dark.value ? '#ffffff' : '#1c1c1e'))
  const sub = computed(() => (dark.value ? '#8e8e93' : '#636366'))
  const sheetBg = computed(() => (dark.value ? '#1c1c1e' : '#ffffff'))
  const sectionBg = computed(() => (dark.value ? '#111111' : '#f2f2f7'))
  const card = computed(() => (dark.value ? '#2c2c2e' : '#f2f2f7'))
  const border = computed(() => (dark.value ? '#3a3a3c' : '#e5e5ea'))
  const glass = computed(() => (dark.value ? 'rgba(28,28,30,0.92)' : 'rgba(255,255,255,0.92)'))

  return {
    dark,
    toggle,
    label,
    sub,
    sheetBg,
    sectionBg,
    card,
    border,
    glass,
  }
})
