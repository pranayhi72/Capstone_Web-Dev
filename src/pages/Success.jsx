import React from 'react'
import { Link } from 'react-router-dom'

export default function Success() {
  const orderNum = 'ORD' + Math.floor(Math.random() * 900000 + 100000)

  return (
    <div className="success-box">
      <span className="big-icon">✅</span>
      <h1>Order Placed!</h1>
      <p style={{ color: '#888', marginTop: '8px' }}>Thank you! Your order is confirmed.</p>

      <div className="order-id">
        Order ID: <strong>{orderNum}</strong>
      </div>

      <p style={{ fontSize: '14px', color: '#888', lineHeight: '1.8', marginTop: '10px' }}>
        🚚 Expected delivery: 3–5 business days<br />
        📧 Confirmation sent to your email
      </p>

      <div style={{ marginTop: '25px' }}>
        <Link to="/products">
          <button className="btn-orange" style={{ padding: '12px 25px', fontSize: '16px' }}>
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  )
}
