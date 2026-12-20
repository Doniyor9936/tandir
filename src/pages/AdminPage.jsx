import { useState, useMemo } from 'react'
import { STATUSES, STATUS_CLASS, ADMIN_PASSWORD } from '../data/menu'
import { useOrdersWatch } from '../hooks/useOrdersWatch'
import { useToast } from '../context/ToastContext'
import { updateOrder } from '../utils/orderStorage'

function money(n) {
  return n.toLocaleString('ru-RU').replace(/,/g, ' ') + " so'm"
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pass, setPass] = useState('')
  const { showToast } = useToast()
  const [filterStatus, setFilterStatus] = useState('Barchasi')

  const orders = useOrdersWatch({ intervalMs: 10000 })

  const filtered = useMemo(() => {
    if (filterStatus === 'Barchasi') return orders
    return orders.filter((o) => o.status === filterStatus)
  }, [orders, filterStatus])

  function login() {
    if (pass === ADMIN_PASSWORD) {
      setAuthed(true)
    } else {
      showToast("Parol noto'g'ri")
    }
  }

  function advance(order) {
    const next = STATUSES[STATUSES.indexOf(order.status) + 1]
    if (!next) return
    const updated = {
      ...order,
      status: next,
      statusHistory: [...order.statusHistory, { status: next, time: new Date().toISOString() }],
    }
    updateOrder(updated)
  }

  function cancel(order) {
    const updated = {
      ...order,
      status: 'Bekor qilindi',
      statusHistory: [...order.statusHistory, { status: 'Bekor qilindi', time: new Date().toISOString() }],
    }
    updateOrder(updated)
  }

  if (!authed) {
    return (
      <div className="section">
        <div className="admin-login">
          <h2 style={{ marginBottom: 16 }}>Admin panel</h2>
          <div className="form-group">
            <label>Parol</label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && login()}
              placeholder="Parolni kiriting"
            />
          </div>
          <button className="btn-primary" style={{ width: '100%' }} onClick={login}>
            Kirish
          </button>
          <p style={{ color: 'var(--smoke)', fontSize: 11, marginTop: 10 }}>
            Demo parol: <b>tandir2026</b>
          </p>
        </div>
      </div>
    )
  }

  const filterOptions = ['Barchasi', ...STATUSES, 'Bekor qilindi']

  return (
    <div className="section">
      <div className="section-head">
        <h2>Buyurtmalar</h2>
        <div className="admin-filter">
          {filterOptions.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              style={{
                background: s === filterStatus ? 'var(--flame)' : 'var(--charcoal-2)',
                color: s === filterStatus ? 'var(--charcoal)' : 'var(--smoke)',
                border: '1px solid var(--line)',
                padding: '8px 14px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-list">
        {filtered.length === 0 && <div className="no-results">Buyurtmalar topilmadi</div>}
        {filtered.map((o) => {
          const nextStatus = STATUSES[STATUSES.indexOf(o.status) + 1]
          const canAdvance = STATUSES.includes(o.status) && nextStatus
          const canCancel = o.status !== 'Yetkazildi' && o.status !== 'Bekor qilindi'
          return (
            <div className="admin-card" key={o.id}>
              <div className="admin-card-head">
                <div>
                  <div className="order-id">{o.id}</div>
                  <div className="admin-meta">
                    {o.customerName} • {o.phone} • {o.deliveryType}
                    {o.address ? ` — ${o.address}` : ''}
                  </div>
                </div>
                <div className={`status-pill ${STATUS_CLASS[o.status]}`}>{o.status}</div>
              </div>
              <div className="admin-items">
                {o.items.map((it) => `${it.name} ×${it.qty}`).join(', ')}
                {o.comment ? ` • Izoh: ${o.comment}` : ''}
              </div>
              <div className="order-total">
                <span>Jami</span>
                <span>{money(o.total)}</span>
              </div>
              <div className="admin-actions">
                {canAdvance && (
                  <button className="primary" onClick={() => advance(o)}>
                    → {nextStatus}
                  </button>
                )}
                {canCancel && (
                  <button className="danger" onClick={() => cancel(o)}>
                    Bekor qilish
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
