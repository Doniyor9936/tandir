import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { count, setIsOpen } = useCart()

  return (
    <div className="topbar">
      <div className="logo">
        <svg className="flame" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C12 2 7 7 7 12.5C7 15.5 9.5 18 12 18C14.5 18 17 15.5 17 12.5C17 11 16 9.5 16 9.5C16 9.5 15.5 11 14 11C15 9 13.5 6.5 12 2Z"
            fill="#e0562c"
          />
          <path
            d="M12 18C10 18 9 16 9 14.5C9 13.5 9.5 12.5 9.5 12.5C9.5 12.5 10 13.5 11 13.5C10.5 12.5 11.5 11 12 9C12 9 14 12 14 14.5C14 16.5 13 18 12 18Z"
            fill="#f2a93b"
          />
        </svg>
        <div>
          TANDIR PIZZA
          <small>Olov ustida pishirilgan</small>
        </div>
      </div>

      <div className="nav-tabs">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Menyu
        </NavLink>
        <NavLink to="/track" className={({ isActive }) => (isActive ? 'active' : '')}>
          Buyurtmani kuzatish
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
          Admin
        </NavLink>
      </div>

      <button className="cart-btn" onClick={() => setIsOpen(true)}>
        🛒 Savat <span className="badge">{count}</span>
      </button>
    </div>
  )
}
