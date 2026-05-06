import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { removeFromCart, increase, decrease, clearCart } from '../redux/cartSlice'

export default function Cart() {
  const { items, totalItems, totalPrice } = useSelector(s => s.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const shipping = totalPrice > 50 ? 0 : 5.99
  const grandTotal = (totalPrice + shipping).toFixed(2)

  // Empty cart
  if (items.length === 0) {
    return (
      <div className="empty-box">
        <div className="big-icon">🛒</div>
        <h2>Your cart is empty!</h2>
        <p style={{ color: '#888', margin: '12px 0 24px' }}>Add some products first.</p>
        <Link to="/products"><button className="btn-orange">Browse Products</button></Link>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Your Cart ({totalItems} items)</h1>

      <div className="cart-layout">

        {/* Cart items */}
        <div className="cart-items">
          <button
            className="btn-outline"
            style={{ marginBottom: '15px', fontSize: '13px' }}
            onClick={() => {
              if (window.confirm('Clear the entire cart?')) dispatch(clearCart())
            }}
          >
            🗑️ Clear Cart
          </button>

          {items.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <div className="name">{item.title}</div>
                <div className="price">${item.price} each</div>
                <div className="cart-item-qty">
                  <button onClick={() => dispatch(decrease(item.id))}>−</button>
                  <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                  <button onClick={() => dispatch(increase(item.id))}>+</button>
                </div>
              </div>

              <div className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="summary-box">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
          </div>

          {shipping > 0 && (
            <p style={{ fontSize: '13px', color: 'green', marginBottom: '8px' }}>
              Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
            </p>
          )}

          <div className="summary-row total">
            <span>Total</span>
            <span>${grandTotal}</span>
          </div>

          <button
            className="btn-orange"
            style={{ width: '100%', padding: '14px', fontSize: '16px', marginTop: '20px' }}
            onClick={() => navigate('/checkout')}
          >
            Checkout →
          </button>

          <div style={{ textAlign: 'center', marginTop: '12px' }}>
            <Link to="/products" style={{ color: '#888', fontSize: '14px' }}>
              ← Continue Shopping
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}
