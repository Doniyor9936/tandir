import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { saveOrder, genOrderId } from '../utils/orderStorage'

function money(n) {
  return n.toLocaleString('ru-RU').replace(/,/g, ' ') + " so'm"
}

export default function CheckoutPage() {
  const { items, total, clearCart, deliveryType, setDeliveryType } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function placeOrder() {
    if (!name.trim() || !phone.trim()) {
      showToast('Ism va telefon raqamini kiriting')
      return
    }
    if (deliveryType === 'Yetkazib berish' && !address.trim()) {
      showToast('Yetkazib berish manzilini kiriting')
      return
    }
    if (items.length === 0) {
      showToast('Savat bo\'sh')
      navigate('/')
      return
    }

    setSubmitting(true)
    const orderId = genOrderId()
    const now = new Date().toISOString()
    const order = {
      id: orderId,
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      deliveryType,
      comment: comment.trim(),
      items: items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total,
      status: 'Yangi',
      createdAt: now,
      statusHistory: [{ status: 'Yangi', time: now }],
    }

    try {
      saveOrder(order)
      clearCart()
      navigate(`/confirm/${orderId}`)
    } catch (e) {
      showToast("Xatolik yuz berdi, qayta urinib ko'ring")
    }
    setSubmitting(false)
  }

  return (
    <div className="section" style={{ maxWidth: 560, margin: '0 auto' }}>
      <Link className="back-link" to="/">
        ← Menyuga qaytish
      </Link>
      <h2 style={{ marginBottom: 20 }}>Buyurtmani rasmiylashtirish</h2>

      <div className="form-group">
        <label>Ismingiz</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Masalan: Aziz Karimov" />
      </div>
      <div className="form-group">
        <label>Telefon raqami</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+998 90 123 45 67" />
      </div>

      <div className="form-group">
        <label>Buyurtma turi</label>
        <div className="radio-group">
          <div
            className={`radio-opt ${deliveryType === 'Yetkazib berish' ? 'active' : ''}`}
            onClick={() => setDeliveryType('Yetkazib berish')}
          >
            🚗 Yetkazib berish
          </div>
          <div
            className={`radio-opt ${deliveryType === 'Olib ketish' ? 'active' : ''}`}
            onClick={() => setDeliveryType('Olib ketish')}
          >
            🏠 Olib ketish
          </div>
        </div>
      </div>

      {deliveryType === 'Yetkazib berish' && (
        <div className="form-group">
          <label>Manzil</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Ko'cha, uy raqami, mo'ljal" />
        </div>
      )}

      <div className="form-group">
        <label>Izoh (ixtiyoriy)</label>
        <textarea
          rows={2}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Masalan: ziravorsiz, zangvarsiz"
        />
      </div>

      <div
        style={{
          background: 'var(--charcoal-2)',
          border: '1px solid var(--line)',
          borderRadius: 12,
          padding: 16,
          margin: '20px 0',
        }}
      >
        <div style={{ fontSize: 13, color: 'var(--smoke)', marginBottom: 10 }}>
          {items.map((it) => (
            <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span>
                {it.name} × {it.qty}
              </span>
              <span>{money(it.price * it.qty)}</span>
            </div>
          ))}
        </div>
        <div className="total-row">
          <span>Jami</span>
          <span>{money(total)}</span>
        </div>
      </div>

      <button className="full-btn" disabled={submitting} onClick={placeOrder}>
        {submitting ? 'Yuborilmoqda...' : 'Buyurtma berish'}
      </button>
    </div>
  )
}
