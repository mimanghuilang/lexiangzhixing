export function availColor(available: number, total: number) {
  if (available === 0) return '#ff3b30'
  const r = available / total
  if (r >= 0.6) return '#34c759'
  if (r >= 0.3) return '#ff9500'
  return '#ff3b30'
}

export function batteryColor(pct: number, available: number) {
  if (available === 0) return '#8e8e93'
  if (pct >= 80) return '#34c759'
  if (pct >= 50) return '#ff9500'
  return '#ff3b30'
}

export function statusLabel(status: 'open' | 'busy' | 'closed') {
  if (status === 'open') return '营业中'
  if (status === 'busy') return '较忙'
  return '已关闭'
}

export function statusColor(status: 'open' | 'busy' | 'closed') {
  if (status === 'open') return '#34c759'
  if (status === 'busy') return '#ff9500'
  return '#8e8e93'
}
