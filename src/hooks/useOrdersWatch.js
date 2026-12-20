import { useEffect, useRef, useState } from 'react'
import { getAllOrders, subscribeOrders } from '../utils/orderStorage'

// Barcha buyurtmalarni o'qiydi, o'zgarishlarni tinglaydi va
// har `intervalMs` millisekundda avtomatik yangilab turadi (polling).
// onStatusChange(order) — biror buyurtma statusi o'zgarganda chaqiriladi.
export function useOrdersWatch({ intervalMs = 8000, onStatusChange } = {}) {
  const [orders, setOrders] = useState(() => getAllOrders())
  const prevStatuses = useRef({})

  useEffect(() => {
    function refresh() {
      const all = getAllOrders()
      all.forEach((o) => {
        const prev = prevStatuses.current[o.id]
        if (prev && prev !== o.status && onStatusChange) {
          onStatusChange(o)
        }
        prevStatuses.current[o.id] = o.status
      })
      setOrders(all)
    }

    refresh()
    const unsubscribe = subscribeOrders(refresh)
    const timer = setInterval(refresh, intervalMs)

    return () => {
      unsubscribe()
      clearInterval(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intervalMs])

  return orders
}
