import { useState } from 'react'
import { MENU, CATEGORIES } from '../data/menu'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

function money(n) {
  return n.toLocaleString('ru-RU').replace(/,/g, ' ') + " so'm"
}

export default function MenuPage() {
  const [activeCat, setActiveCat] = useState('Barchasi')
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const items = activeCat === 'Barchasi' ? MENU : MENU.filter((m) => m.cat === activeCat)

  function handleAdd(id) {
    addToCart(id)
    showToast("Savatga qo'shildi ✓")
  }

  return (
    <>
      <div className="hero">
        <svg className="ember-orb" viewBox="0 0 200 200">
          <defs>
            <radialGradient id="g1">
              <stop offset="0%" stopColor="#f2a93b" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#e0562c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="100" fill="url(#g1)" />
        </svg>
        <div className="hero-inner">
          <div className="eyebrow">Urganch • Yetkazib berish 30 daqiqada</div>
          <h1>
            Tandirdan to'g'ridan-to'g'ri <span>stolingizga</span>
          </h1>
          <p>
            Xamiri qo'lda yoyilgan, o'tinli tandirda pishirilgan pitsalar. Buyurtma bering va tayyor
            bo'lishini real vaqtda kuzating.
          </p>
          <div className="hero-cta">
            <button
              className="btn-primary"
              onClick={() => document.getElementById('menuSection').scrollIntoView({ behavior: 'smooth' })}
            >
              Menyuni ko'rish
            </button>
          </div>
        </div>
      </div>

      <div className="section" id="menuSection">
        <div className="section-head">
          <h2>Menyu</h2>
          <div className="cat-filter">
            {CATEGORIES.map((c) => (
              <button key={c} className={c === activeCat ? 'active' : ''} onClick={() => setActiveCat(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {items.map((item) => (
            <div className="item-card" key={item.id}>
              <div className="item-top">
                <div className="item-emoji">{item.emoji}</div>
              </div>
              <div className="item-name">{item.name}</div>
              <div className="item-desc">{item.desc}</div>
              <div className="item-bottom">
                <div className="item-price">{money(item.price)}</div>
                <button className="add-btn" onClick={() => handleAdd(item.id)}>
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
