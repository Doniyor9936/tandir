import { createContext, useContext, useState, useMemo } from 'react'
import { MENU } from '../data/menu'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState({}) // { itemId: qty }
  const [deliveryType, setDeliveryType] = useState('Yetkazib berish')
  const [isOpen, setIsOpen] = useState(false)

  function addToCart(id) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  }
  function changeQty(id, delta) {
    setCart((prev) => {
      const next = { ...prev }
      next[id] = (next[id] || 0) + delta
      if (next[id] <= 0) delete next[id]
      return next
    })
  }
  function removeFromCart(id) {
    setCart((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }
  function clearCart() {
    setCart({})
  }

  const items = useMemo(
    () =>
      Object.entries(cart).map(([id, qty]) => {
        const item = MENU.find((m) => m.id === id)
        return { ...item, qty }
      }),
    [cart]
  )
  const count = useMemo(() => items.reduce((a, i) => a + i.qty, 0), [items])
  const total = useMemo(() => items.reduce((a, i) => a + i.price * i.qty, 0), [items])

  const value = {
    cart,
    items,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    deliveryType,
    setDeliveryType,
    isOpen,
    setIsOpen,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart CartProvider ichida ishlatilishi kerak')
  return ctx
}
