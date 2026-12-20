import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

function money(n) {
  return n.toLocaleString('ru-RU').replace(/,/g, ' ') + " so'm"
}

export default function CartDrawer() {
  const { items, total, changeQty, removeFromCart, isOpen, setIsOpen, count } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  function goCheckout() {
    if (count === 0) {
      showToast("Avval savatga taom qo'shing")
      return
    }
    setIsOpen(false)
    navigate('/checkout')
  }

  return (
    <>
      <div className={`overlay ${isOpen ? 'show' : ''}`} onClick={() => setIsOpen(false)} />
      <div className={`drawer ${isOpen ? 'show' : ''}`}>
        <div className="drawer-head">
          <h3>Savat</h3>
          <button className="close-x" onClick={() => setIsOpen(false)}>
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty-cart">
              Savat bo'sh.
              <br />
              Menyudan taom tanlang 🍕
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-row" key={item.id}>
                <div className="em">{item.emoji}</div>
                <div className="cart-row-info">
                  <div className="nm">{item.name}</div>
                  <div className="pr">{money(item.price)}</div>
                </div>
                <div className="qty-ctrl">
                  <button onClick={() => changeQty(item.id, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => changeQty(item.id, 1)}>+</button>
                </div>
                <button className="rm-btn" onClick={() => removeFromCart(item.id)}>
                  o'chirish
                </button>
              </div>
            ))
          )}
        </div>

        <div className="drawer-foot">
          <div className="total-row">
            <span>Jami</span>
            <span>{money(total)}</span>
          </div>
          <button className="full-btn" onClick={goCheckout}>
            Buyurtma berish
          </button>
        </div>
      </div>
    </>
  )
}
