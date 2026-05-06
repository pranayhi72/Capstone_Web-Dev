import React from 'react'
import { Link } from 'react-router-dom'

const CATEGORIES = [
  { name: 'electronics',      emoji: '💻', label: 'Electronics' },
  { name: 'jewelery',         emoji: '💍', label: 'Jewellery' },
  { name: "men's clothing",   emoji: '👔', label: "Men's Clothing" },
  { name: "women's clothing", emoji: '👗', label: "Women's Clothing" },
]

export default function Home() {
  return (
    <div className="page">

      {/* Hero section */}
      <div className="hero">
        <h1>Welcome to ShopEasy 🛍️</h1>
        <p>Discover great products at great prices.</p>
        <div className="hero-buttons">
          <Link to="/products">Shop Now</Link>
          <Link to="/products">Browse All</Link>
        </div>
      </div>

      {/* Categories */}
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {CATEGORIES.map(c => (
          <Link key={c.name} to={`/products?cat=${c.name}`} className="category-card">
            <span className="emoji">{c.emoji}</span>
            {c.label}
          </Link>
        ))}
      </div>

    </div>
  )
}
