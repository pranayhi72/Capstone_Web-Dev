import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const loggedIn = useSelector(s => s.auth.loggedIn)

  function handleAdd() {
    if (!loggedIn) {
      alert('Please login first!')
      return
    }
    dispatch(addToCart(product))
  }

  const stars = '★'.repeat(Math.floor(product.rating?.rate || 0)) + '☆'.repeat(5 - Math.floor(product.rating?.rate || 0))

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src={product.image} alt={product.title} />
        <div className="category">{product.category}</div>
        <div className="name">{product.title}</div>
      </Link>

      <div className="rating">
        {stars} <span style={{ color: '#888', fontSize: '12px' }}>({product.rating?.count})</span>
      </div>

      <div className="product-card-bottom">
        <div className="price">${product.price}</div>
        <button className="btn-orange" style={{ padding: '8px 14px', fontSize: '13px' }} onClick={handleAdd}>
          + Add
        </button>
      </div>
    </div>
  )
}
