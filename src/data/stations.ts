import type { MapPoint, OrderItem, ServiceId, Station, UserBattery, UserVehicle } from '@/types/station'

export const STATIONS: Station[] = [
  { id: 's1', name: '朝阳门换电站', address: '朝阳区朝阳门外大街1号', distance: '280m', distanceM: 280, available: 8, total: 12, batteryLevel: 91, waitTime: '无需等待', hours: '24小时', rating: 4.9, reviews: 312, latitude: 39.92491, longitude: 116.43458, tags: ['24h', '快速换电'] },
  { id: 's2', name: '国贸换电站', address: '朝阳区建国门外大街1号', distance: '640m', distanceM: 640, available: 3, total: 10, batteryLevel: 78, waitTime: '约5分钟', hours: '06:00–22:00', rating: 4.7, reviews: 198, latitude: 39.90872, longitude: 116.46025, tags: ['停车方便'] },
  { id: 's3', name: '三里屯换电站', address: '朝阳区工人体育场北路4号', distance: '1.1km', distanceM: 1100, available: 11, total: 14, batteryLevel: 96, waitTime: '无需等待', hours: '24小时', rating: 4.8, reviews: 421, latitude: 39.93735, longitude: 116.45427, tags: ['24h', '容量大'] },
  { id: 's4', name: '东直门换电站', address: '东城区东直门外大街2号', distance: '1.5km', distanceM: 1500, available: 0, total: 8, batteryLevel: 0, waitTime: '暂时关闭', hours: '07:00–21:00', rating: 4.5, reviews: 87, latitude: 39.94115, longitude: 116.43398, tags: ['维护中'] },
  { id: 's5', name: '望京换电站', address: '朝阳区望京街道阜通东大街6号', distance: '2.3km', distanceM: 2300, available: 6, total: 10, batteryLevel: 85, waitTime: '无需等待', hours: '24小时', rating: 4.6, reviews: 156, latitude: 39.99598, longitude: 116.48055, tags: ['24h'] },
  { id: 's6', name: '团结湖换电站', address: '朝阳区团结湖中路甲10号', distance: '900m', distanceM: 900, available: 5, total: 8, batteryLevel: 82, waitTime: '约2分钟', hours: '06:30–22:30', rating: 4.7, reviews: 203, latitude: 39.93348, longitude: 116.46148, tags: ['停车方便'] },
]

export const SERVICE_POINTS: Record<ServiceId, MapPoint[]> = {
  swap: [
    { id: 's1', name: '朝阳门换电站', sub: '8块可用', latitude: 39.92491, longitude: 116.43458, status: 'open', count: 8 },
    { id: 's2', name: '国贸换电站', sub: '3块可用', latitude: 39.90872, longitude: 116.46025, status: 'busy', count: 3 },
    { id: 's3', name: '三里屯换电站', sub: '11块可用', latitude: 39.93735, longitude: 116.45427, status: 'open', count: 11 },
    { id: 's4', name: '东直门换电站', sub: '维护中', latitude: 39.94115, longitude: 116.43398, status: 'closed', count: 0 },
    { id: 's5', name: '望京换电站', sub: '6块可用', latitude: 39.99598, longitude: 116.48055, status: 'open', count: 6 },
    { id: 's6', name: '团结湖换电站', sub: '5块可用', latitude: 39.93348, longitude: 116.46148, status: 'busy', count: 5 },
  ],
  charge: [
    { id: 'c1', name: '三元桥快充站', sub: '12/16桩空闲', latitude: 39.9612, longitude: 116.4569, status: 'open', avail: 12, total: 16 },
    { id: 'c2', name: '建国门快充站', sub: '4/12桩空闲', latitude: 39.9085, longitude: 116.4355, status: 'busy', avail: 4, total: 12 },
    { id: 'c3', name: '东直门快充站', sub: '8/10桩空闲', latitude: 39.9415, longitude: 116.436, status: 'open', avail: 8, total: 10 },
    { id: 'c4', name: '朝外快充站', sub: '满载', latitude: 39.9235, longitude: 116.443, status: 'closed', avail: 0, total: 8 },
    { id: 'c5', name: '酒仙桥快充站', sub: '16/20桩空闲', latitude: 39.9788, longitude: 116.4895, status: 'open', avail: 16, total: 20 },
  ],
  ride: [
    { id: 'r1', name: '三里屯长租站', sub: '5辆可借', latitude: 39.936, longitude: 116.452, status: 'open', count: 5, longRent: true },
    { id: 'r2', name: '工体北路取车点', sub: '2辆可借', latitude: 39.933, longitude: 116.447, status: 'busy', count: 2 },
    { id: 'r3', name: '国贸桥长租站', sub: '8辆可借', latitude: 39.91, longitude: 116.462, status: 'open', count: 8, longRent: true },
    { id: 'r4', name: '望京SOHO取车点', sub: '3辆可借', latitude: 39.9965, longitude: 116.481, status: 'open', count: 3 },
    { id: 'r5', name: '东直门取车点', sub: '暂停服务', latitude: 39.94, longitude: 116.4345, status: 'closed', count: 0 },
    { id: 'r6', name: '朝阳公园长租站', sub: '6辆可借', latitude: 39.946, longitude: 116.482, status: 'open', count: 6, longRent: true },
  ],
  club: [
    { id: 'b1', name: '朝阳驿站', sub: '今日活动', latitude: 39.926, longitude: 116.443, status: 'open' },
    { id: 'b2', name: '国贸骑手站', sub: '招募中', latitude: 39.909, longitude: 116.461, status: 'open' },
    { id: 'b3', name: '望京服务中心', sub: '培训中', latitude: 39.997, longitude: 116.479, status: 'busy' },
    { id: 'b4', name: '东城服务站', sub: '已关闭', latitude: 39.938, longitude: 116.422, status: 'closed' },
  ],
}

export const SERVICE_META: Record<ServiceId, { color: string; icon: string; label: string; pin: string }> = {
  swap: { color: '#007aff', icon: '🔋', label: '换电补能', pin: '/static/markers/pin-blue.png' },
  charge: { color: '#ff9500', icon: '⚡', label: '快充补能', pin: '/static/markers/pin-orange.png' },
  ride: { color: '#34c759', icon: '🏍️', label: '智享乐行', pin: '/static/markers/pin-green.png' },
  club: { color: '#af52de', icon: '🛋️', label: '骑手驿站', pin: '/static/markers/pin-purple.png' },
}

export const SERVICE_ITEMS: { id: ServiceId; icon: string; label: string }[] = [
  { id: 'swap', icon: '🔋', label: '换电补能' },
  { id: 'charge', icon: '⚡', label: '快充补能' },
  { id: 'ride', icon: '🏍️', label: '智享乐行' },
  { id: 'club', icon: '🛋️', label: '骑手驿站' },
]

export const ORDERS: OrderItem[] = [
  { id: 'o1', station: '朝阳门换电站', date: '2026-07-22 14:32', cost: '¥2.50', status: '已完成' },
  { id: 'o2', station: '三里屯换电站', date: '2026-07-20 09:11', cost: '¥2.50', status: '已完成' },
  { id: 'o3', station: '国贸换电站', date: '2026-07-17 18:45', cost: '¥2.50', status: '已完成' },
  { id: 'o4', station: '团结湖换电站', date: '2026-07-14 12:03', cost: '¥2.50', status: '已完成' },
]

export const RIDE_STATION_VEHICLES: Record<string, Array<{ plate: string; range: number; battery: number }>> = {
  r1: [
    { plate: 'QH4092', range: 47, battery: 86 },
    { plate: 'AVN310', range: 41, battery: 76 },
    { plate: 'BK8821', range: 55, battery: 92 },
  ],
  r3: [
    { plate: 'GT1102', range: 38, battery: 68 },
    { plate: 'NM5540', range: 62, battery: 95 },
    { plate: 'PX2291', range: 29, battery: 51 },
    { plate: 'WL7788', range: 44, battery: 80 },
  ],
  r6: [
    { plate: 'CY3011', range: 50, battery: 88 },
    { plate: 'HY6602', range: 33, battery: 59 },
  ],
}

export const USER_BATTERIES: UserBattery[] = [
  { id: 'b1', sn: 'BT-2024-001847', model: 'X1 Pro 72V 40Ah', type: 'owned', purchaseDate: '2024-03-15', price: '¥3,200', status: 'in_use', level: 82, location: '朝阳门换电站', cycleCount: 318, health: 96, lastSwap: '今天 09:42', warrantyExpire: '2027-03-15' },
  { id: 'b2', sn: 'BT-2025-003291', model: 'S3 60V 30Ah', type: 'rented', rentStart: '2025-01-10', monthlyFee: '¥68/月', status: 'charging', level: 45, location: '三里屯换电站', cycleCount: 87, health: 99, lastSwap: '昨天 18:20', nextBillDate: '2025-08-10' },
  { id: 'b3', sn: 'BT-2023-009054', model: 'Z2 48V 20Ah', type: 'owned', purchaseDate: '2023-11-02', price: '¥1,800', status: 'idle', level: 100, location: '未绑定设备', cycleCount: 621, health: 88, lastSwap: '07-20 14:05', warrantyExpire: '2026-11-02' },
  { id: 'b4', sn: 'BT-2024-007713', model: 'X1 72V 40Ah', type: 'rented', rentStart: '2024-09-01', monthlyFee: '¥58/月', status: 'maintenance', level: 0, location: '维护中心', cycleCount: 204, health: 71, lastSwap: '07-15 11:30', nextBillDate: '2025-09-01' },
]

export const BATTERY_STATUS_META: Record<string, { label: string; color: string; bg: string }> = {
  in_use: { label: '使用中', color: '#34c759', bg: 'rgba(52,199,89,0.12)' },
  charging: { label: '充电中', color: '#007aff', bg: 'rgba(0,122,255,0.12)' },
  idle: { label: '闲置', color: '#ff9500', bg: 'rgba(255,149,0,0.12)' },
  maintenance: { label: '维护中', color: '#ff3b30', bg: 'rgba(255,59,48,0.12)' },
}

export const USER_VEHICLES: UserVehicle[] = [
  { id: 'v1', plate: '京A·EV2381', model: 'X1 Pro 智能旗舰版', color: '星空黑', type: 'owned', purchaseDate: '2024-01-20', price: '¥12,800', status: 'online', mileage: 4821, range: 78, lastLocation: '朝阳区安定路附近', lastOnline: '今天 10:15', warrantyExpire: '2027-01-20', insurance: '2026-01-20', vin: 'LXYZ2024X1P001847' },
  { id: 'v2', plate: '京B·EV7754', model: 'S3 运动版', color: '极光白', type: 'rented', rentStart: '2025-03-01', monthlyFee: '¥399/月', status: 'parked', mileage: 1203, range: 55, lastLocation: '三里屯太古里停车场', lastOnline: '昨天 21:40', nextBillDate: '2025-08-01', vin: 'LXYZ2025S3R003291' },
  { id: 'v3', plate: '京C·EV0093', model: 'Z2 城市通勤版', color: '晨曦蓝', type: 'owned', purchaseDate: '2023-06-08', price: '¥7,500', status: 'offline', mileage: 9374, range: 12, lastLocation: '东城区簋街附近', lastOnline: '07-22 18:55', warrantyExpire: '2026-06-08', insurance: '2025-12-08', vin: 'LXYZ2023Z2O009054' },
]

export const VEHICLE_STATUS_META: Record<string, { label: string; color: string; dot: string }> = {
  online: { label: '行驶中', color: '#34c759', dot: '#34c759' },
  parked: { label: '已停放', color: '#007aff', dot: '#007aff' },
  offline: { label: '离线', color: '#8e8e93', dot: '#8e8e93' },
  fault: { label: '故障', color: '#ff3b30', dot: '#ff3b30' },
}

export const TESTRIDE_LOCATIONS = [
  { id: 't1', name: '朝阳区安定路体验中心（总店）', dist: '距您 200m' },
  { id: 't2', name: '朝阳区北苑路智能出行展厅', dist: '距您 450m' },
  { id: 't3', name: '朝阳区望京SOHO体验店', dist: '距您 1.2km' },
  { id: 't4', name: '东城区簋街电动车体验馆', dist: '距您 2.1km' },
  { id: 't5', name: '海淀区中关村科技展示中心', dist: '距您 3.8km' },
]

export const VEHICLE_MODELS = [
  { id: 'vm1', name: 'X1 Pro 智能版', tag: '热门', color: '#007aff' },
  { id: 'vm2', name: 'S3 运动版', tag: '新款', color: '#34c759' },
  { id: 'vm3', name: 'Z2 城市版', tag: '', color: '#ff9500' },
]

export const NEARBY_LOCATIONS = [
  { id: 'l1', tag: '位置', name: '北京市朝阳区安定路1-21号', dist: '距您 120m' },
  { id: 'l2', tag: '附近', name: '朝阳区安定路小哈换电站门口', dist: '距您 180m' },
  { id: 'l3', tag: '附近', name: '北京市朝阳区北苑路与安定路交叉口', dist: '距您 340m' },
  { id: 'l4', tag: '附近', name: '北京市朝阳区安定路康慈友聚康复训练中心', dist: '距您 510m' },
  { id: 'l5', tag: '附近', name: '朝阳区北苑路56号院西门停车场', dist: '距您 620m' },
]

export const PACKAGES = [
  { emoji: '🛵', title: '双月无限次换电套餐', price: '388', unit: '/双月', tag: '双月省278元', tagColor: '#ff9500' },
  { emoji: '🔋', title: '单月换电补能套餐', price: '128', unit: '/月', tag: '次月免押金', tagColor: '#34c759' },
  { emoji: '⚡', title: '季度畅换电套餐', price: '560', unit: '/季', tag: '立省168元', tagColor: '#007aff' },
]

export const HOME_SERVICES = [
  { key: 'testride', bg: 'linear-gradient(135deg,#1a1a2e,#16213e)', icon: '🛵', label: '试驾预约' },
  { key: 'battery', bg: 'linear-gradient(135deg,#0066cc,#004499)', icon: '⚡', label: '智享电池' },
  { key: 'vehicle', bg: 'linear-gradient(135deg,#00897b,#00695c)', icon: '🏍️', label: '乐行车辆' },
  { key: 'recruit', bg: 'linear-gradient(135deg,#388e3c,#2e7d32)', icon: '👤', label: '骑手招募' },
] as const
