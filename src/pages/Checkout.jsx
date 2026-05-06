import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart } from '../redux/cartSlice'

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items, totalPrice } = useSelector(s => s.cart)

  const [step, setStep] = useState(1)

  // Step 1: shipping info
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [pin, setPin] = useState('')
  const [phone, setPhone] = useState('')

  // Step 2: payment info
  const [card, setCard] = useState('')
  const [holder, setHolder] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')

  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)

  const shipping = totalPrice > 50 ? 0 : 5.99
  const grandTotal = (totalPrice + shipping).toFixed(2)

  function validateStep1() {
    const e = {}
    if (!name.trim()) e.name = 'Required'
    if (!address.trim()) e.address = 'Required'
    if (!city.trim()) e.city = 'Required'
    if (!pin.trim()) e.pin = 'Required'
    if (!phone.trim()) e.phone = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateStep2() {
    const e = {}
    if (card.replace(/\s/g, '').length < 16) e.card = 'Enter 16-digit card number'
    if (!holder.trim()) e.holder = 'Required'
    if (!expiry.trim()) e.expiry = 'Required'
    if (cvv.length < 3) e.cvv = 'Enter 3-digit CVV'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleNext() {
    if (step === 1 && validateStep1()) {
      setErrors({})
      setStep(2)
    }
    if (step === 2 && validateStep2()) {
      setErrors({})
      setStep(3)
    }
  }

  function placeOrder() {
    setPlacing(true)
    setTimeout(() => {
      dispatch(clearCart())
      navigate('/success')
    }, 1500)
  }

  return (
    <div className="page checkout-box">
      <h1 style={{ marginBottom: '25px' }}>Checkout</h1>

      {/* Step progress */}
      <div className="steps">
        <div className={`step ${step === 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
          <div className="step-circle">{step > 1 ? '✓' : '1'}</div>
          <div className="step-label">Shipping</div>
        </div>
        <div className={`step ${step === 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
          <div className="step-circle">{step > 2 ? '✓' : '2'}</div>
          <div className="step-label">Payment</div>
        </div>
        <div className={`step ${step === 3 ? 'active' : ''}`}>
          <div className="step-circle">3</div>
          <div className="step-label">Review</div>
        </div>
      </div>

      <div className="form-card">

        {/* Step 1: Shipping */}
        {step === 1 && (
          <div>
            <h2>📦 Shipping Address</h2>

            <div className="form-row" style={{ marginTop: '20px' }}>
              <div className="field">
                <label>Full Name *</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Rahul Sharma"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <div className="error-text">{errors.name}</div>}
              </div>
              <div className="field">
                <label>Phone *</label>
                <input
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <div className="error-text">{errors.phone}</div>}
              </div>
            </div>

            <div className="field">
              <label>Street Address *</label>
              <input
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="123 Main Street"
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <div className="error-text">{errors.address}</div>}
            </div>

            <div className="form-row">
              <div className="field">
                <label>City *</label>
                <input
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="Mumbai"
                  className={errors.city ? 'error' : ''}
                />
                {errors.city && <div className="error-text">{errors.city}</div>}
              </div>
              <div className="field">
                <label>Pincode *</label>
                <input
                  value={pin}
                  onChange={e => setPin(e.target.value)}
                  placeholder="400001"
                  className={errors.pin ? 'error' : ''}
                />
                {errors.pin && <div className="error-text">{errors.pin}</div>}
              </div>
            </div>

            <div className="btn-row">
              <button className="btn-orange" onClick={handleNext}>
                Continue to Payment →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div>
            <h2>💳 Payment Details</h2>
            <p className="hint" style={{ marginBottom: '20px' }}>🔒 Demo only – use any fake numbers</p>

            <div className="field">
              <label>Card Number *</label>
              <input
                value={card}
                onChange={e => setCard(e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength={16}
                className={errors.card ? 'error' : ''}
              />
              {errors.card && <div className="error-text">{errors.card}</div>}
            </div>

            <div className="field">
              <label>Card Holder Name *</label>
              <input
                value={holder}
                onChange={e => setHolder(e.target.value)}
                placeholder="RAHUL SHARMA"
                className={errors.holder ? 'error' : ''}
              />
              {errors.holder && <div className="error-text">{errors.holder}</div>}
            </div>

            <div className="form-row">
              <div className="field">
                <label>Expiry *</label>
                <input
                  value={expiry}
                  onChange={e => setExpiry(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  className={errors.expiry ? 'error' : ''}
                />
                {errors.expiry && <div className="error-text">{errors.expiry}</div>}
              </div>
              <div className="field">
                <label>CVV *</label>
                <input
                  value={cvv}
                  onChange={e => setCvv(e.target.value)}
                  placeholder="123"
                  maxLength={3}
                  type="password"
                  className={errors.cvv ? 'error' : ''}
                />
                {errors.cvv && <div className="error-text">{errors.cvv}</div>}
              </div>
            </div>

            <div className="btn-row">
              <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-orange" onClick={handleNext}>Review Order →</button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div>
            <h2>✅ Review Your Order</h2>

            {items.map(item => (
              <div key={item.id} className="review-item">
                <img src={item.image} alt="" />
                <div style={{ flex: 1, fontSize: '14px' }}>
                  <div style={{ fontWeight: 'bold' }}>{item.title}</div>
                  <div style={{ color: '#888' }}>Qty: {item.quantity} × ${item.price}</div>
                </div>
                <div style={{ fontWeight: 'bold', color: '#ff6600' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}

            <div style={{ background: '#f5f5f5', padding: '14px', borderRadius: '6px', margin: '16px 0', fontSize: '14px', lineHeight: '1.7' }}>
              <strong>📦 Ship to:</strong><br />
              {name} | {phone}<br />
              {address}, {city} – {pin}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px', margin: '12px 0 20px' }}>
              <span>Total</span>
              <span style={{ color: '#ff6600' }}>${grandTotal}</span>
            </div>

            <div className="btn-row">
              <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
              <button
                className="btn-orange"
                style={{ flex: 1, padding: '13px', fontSize: '16px' }}
                onClick={placeOrder}
                disabled={placing}
              >
                {placing ? '⏳ Placing order...' : `Place Order – $${grandTotal}`}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
