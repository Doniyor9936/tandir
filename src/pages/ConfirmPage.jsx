import { useParams, useNavigate } from 'react-router-dom'

export default function ConfirmPage() {
  const { orderId } = useParams()
  const navigate = useNavigate()

  return (
    <div className="confirm-box">
      <div className="confirm-icon">🍕🔥</div>
      <h2>Buyurtmangiz qabul qilindi!</h2>
      <p style={{ color: 'var(--smoke)', marginTop: 10 }}>Buyurtma raqamingiz:</p>
      <div className="confirm-id">{orderId}</div>
      <p style={{ color: 'var(--smoke)', fontSize: 13 }}>
        Ushbu raqamni yoki telefon raqamingizni "Buyurtmani kuzatish" bo'limida kiritib, holatni real
        vaqtda kuzatib borishingiz mumkin.
      </p>
      <button className="btn-primary" style={{ marginTop: 22 }} onClick={() => navigate(`/track?q=${orderId}`)}>
        Holatni kuzatish
      </button>
    </div>
  )
}
