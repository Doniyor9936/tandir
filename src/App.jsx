import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import MenuPage from './pages/MenuPage'
import CheckoutPage from './pages/CheckoutPage'
import ConfirmPage from './pages/ConfirmPage'
import TrackPage from './pages/TrackPage'
import AdminPage from './pages/AdminPage'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'

export default function App() {
  return (
    <CartProvider>
      <ToastProvider>
        <Header />
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirm/:orderId" element={<ConfirmPage />} />
          <Route path="/track" element={<TrackPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
        <CartDrawer />
        <footer>© 2026 Tandir Pizza — Urganch. Bu MVP demo platforma.</footer>
      </ToastProvider>
    </CartProvider>
  )
}
