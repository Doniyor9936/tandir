// Buyurtmalarni brauzer localStorage'ida saqlash uchun yordamchi funksiyalar.
// Haqiqiy loyihada bu joyni backend API chaqiruviga almashtirish tavsiya etiladi.

const ORDERS_KEY = 'tandir_orders_v1'
const EVENT_NAME = 'tandir-orders-updated'

function readAll() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (e) {
    return {}
  }
}

function writeAll(all) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(all))
  // Bir xil tabda ochiq boshqa komponentlarga xabar berish
  window.dispatchEvent(new CustomEvent(EVENT_NAME))
}

export function genOrderId() {
  const d = new Date()
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, '')
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `TP-${ymd}-${rand}`
}

export function saveOrder(order) {
  const all = readAll()
  all[order.id] = order
  writeAll(all)
}

export function updateOrder(order) {
  saveOrder(order)
}

export function getOrder(id) {
  const all = readAll()
  return all[id?.toUpperCase()] || null
}

export function getAllOrders() {
  const all = readAll()
  return Object.values(all).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

// Boshqa tab (masalan admin panel) yoki shu tabdagi o'zgarishlarni tinglash
export function subscribeOrders(callback) {
  const handler = () => callback()
  window.addEventListener(EVENT_NAME, handler)
  window.addEventListener('storage', handler)
  return () => {
    window.removeEventListener(EVENT_NAME, handler)
    window.removeEventListener('storage', handler)
  }
}
