import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { addToCart } from '../redux/cartSlice'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const loggedIn = useSelector(s => s.auth.loggedIn)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setLoading(true)
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        setProduct(res.data)
        setLoading(false)
      })
      .catch(() => {
        setError('Product not found!')
        setLoading(false)
      })
  }, [id])

  function handleAdd() {
    if (!loggedIn) {
      alert('Please login first!')
      navigate('/login')
      return
    }
    for (let i = 0; i < qty; i++) {
      dispatch(addToCart(product))
    }
    alert('Added to cart!')
  }

  if (loading) return <div className="loading">⏳ Loading...</div>
  if (error) return <div className="error-msg">{error}</div>

  const stars = '★'.repeat(Math.floor(product.rating?.rate || 0)) + '☆'.repeat(5 - Math.floor(product.rating?.rate || 0))

  return (
    <div className="page">
      <button className="btn-outline" style={{ marginBottom: '20px' }} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-layout">
        {/* Product image */}
        <img src={product.image} alt={product.title} />

        {/* Product info */}
        <div className="detail-info">
          <div style={{ color: '#ff6600', fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold' }}>
            {product.category}
          </div>

          <h1>{product.title}</h1>

          <div style={{ color: '#f59e0b', fontSize: '18px', margin: '10px 0' }}>
            {stars}
            <span style={{ color: '#888', fontSize: '13px', marginLeft: '8px' }}>
              {product.rating?.rate} / 5 ({product.rating?.count} reviews)
            </span>
          </div>

          <div className="price">${product.price}</div>

          <p className="description">{product.description}</p>

          {/* Quantity selector */}
          <div className="qty-row">
            <strong>Qty:</strong>
            <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{qty}</span>
            <button onClick={() => setQty(q => Math.min(10, q + 1))}>+</button>
          </div>

          <button
            className="btn-orange"
            style={{ width: '100%', padding: '14px', fontSize: '16px' }}
            onClick={handleAdd}
          >
            🛒 Add {qty} to Cart – ${(product.price * qty).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  )
}
