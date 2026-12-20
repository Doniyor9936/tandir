import { useState, useMemo, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { STATUSES, STATUS_CLASS, STATUS_ICON } from '../data/menu'
import { useOrdersWatch } from '../hooks/useOrdersWatch'
import { useToast } from '../context/ToastContext'

function money(n) {
  return n.toLocaleString('ru-RU').replace(/,/g, ' ') + " so'm"
}

function OrderCard({ order }) {
  const isCancelled = order.status === 'Bekor qilindi'
  const stepIndex = STATUSES.indexOf(order.status)

  return (
    <div className="order-card">
      <div className="order-card-head">
        <div className="order-id">{order.id}</div>
        <div className={`status-pill ${STATUS_CLASS[order.status]}`}>{order.status}</div>
      </div>
      <div style={{ fontSize: 12, color: 'var(--smoke)' }}>
        {order.customerName} • {order.deliveryType}
        {order.address ? ` — ${order.address}` : ''}
      </div>

      {!isCancelled && (
        <div className="timeline">
          {STATUSES.map((s, i) => (
            <div className={`tl-step ${i <= stepIndex ? 'done' : ''}`} key={s}>
              <div className="tl-dot">{STATUS_ICON[s]}</div>
              <div className="tl-label">{s}</div>
            </div>
          ))}
        </div>
      )}

      <div className="order-items-list">
        {order.items.map((it, idx) => (
          <div key={idx}>
            <span>
              {it.name} × {it.qty}
            </span>
            <span>{money(it.price * it.qty)}</span>
          </div>
        ))}
        <div className="order-total">
          <span>Jami</span>
          <span>{money(order.total)}</span>
        </div>
      </div>
    </div>
  )
}

export default function TrackPage() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [submittedQuery, setSubmittedQuery] = useState(searchParams.get('q') || '')
  const { showToast } = useToast()
  const matchedIds = useRef(new Set())

  const orders = useOrdersWatch({
    intervalMs: 8000,
    onStatusChange: (order) => {
      if (matchedIds.current.has(order.id)) {
        showToast(`Buyurtma ${order.id}: yangi holat — "${order.status}" ${STATUS_ICON[order.status] || ''}`)
      }
    },
  })

  const matches = useMemo(() => {
    const q = submittedQuery.trim()
    if (!q) return []
    if (q.toUpperCase().startsWith('TP-')) {
      return orders.filter((o) => o.id === q.toUpperCase())
    }
    const cleaned = q.replace(/\s|-/g, '')
    return orders.filter((o) => o.phone.replace(/\s|-/g, '').includes(cleaned))
  }, [orders, submittedQuery])

  useEffect(() => {
    matchedIds.current = new Set(matches.map((o) => o.id))
  }, [matches])

  function handleSearch() {
    setSubmittedQuery(query)
  }

  return (
    <div className="section">
      <div className="track-box">
        <h2 style={{ textAlign: 'center', marginBottom: 6 }}>Buyurtmani kuzatish</h2>
        <p style={{ textAlign: 'center', color: 'var(--smoke)', fontSize: 13, marginBottom: 24 }}>
          Buyurtma raqami yoki telefon raqamingizni kiriting
        </p>
        <div className="track-search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="TP-240710-1234 yoki +998901234567"
          />
          <button className="btn-primary" onClick={handleSearch}>
            Qidirish
          </button>
        </div>

        {submittedQuery && matches.length === 0 && (
          <div className="no-results">Buyurtma topilmadi. Raqamni tekshirib qayta urinib ko'ring.</div>
        )}

        {matches.map((o) => (
          <OrderCard order={o} key={o.id} />
        ))}
      </div>
    </div>
  )
}
