import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { fetchProducts, fetchCategories, setSearch, setCategory, setSort, setPage } from '../redux/productsSlice'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const dispatch = useDispatch()
  const { filtered, categories, loading, error, page, perPage } = useSelector(s => s.products)
  const [searchParams] = useSearchParams()
  const [inputValue, setInputValue] = useState('')

  // Load products when page opens
  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [])

  // If URL has ?cat=... set the category filter
  useEffect(() => {
    const cat = searchParams.get('cat')
    if (cat) dispatch(setCategory(cat))
  }, [searchParams])

  // Debounce search: wait 500ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(inputValue))
    }, 500)
    return () => clearTimeout(timer)
  }, [inputValue])

  // Pagination
  const start = (page - 1) * perPage
  const end = start + perPage
  const pageProducts = filtered.slice(start, end)
  const totalPages = Math.ceil(filtered.length / perPage)

  if (loading) return <div className="loading">⏳ Loading products...</div>
  if (error) return <div className="error-msg">{error}</div>

  return (
    <div className="page">
      <h1>All Products ({filtered.length} found)</h1>

      {/* Search, filter, sort */}
      <div className="controls">
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
        />

        <select onChange={e => dispatch(setCategory(e.target.value))}>
          <option value="all">All Categories</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select onChange={e => dispatch(setSort(e.target.value))}>
          <option value="default">Sort: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Best Rated</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      {/* Products grid */}
      {pageProducts.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
          No products found. Try a different search.
        </p>
      ) : (
        <div className="product-grid">
          {pageProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => dispatch(setPage(page - 1))} disabled={page === 1}>
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
            <button
              key={n}
              className={n === page ? 'active' : ''}
              onClick={() => dispatch(setPage(n))}
            >
              {n}
            </button>
          ))}

          <button onClick={() => dispatch(setPage(page + 1))} disabled={page === totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  )
}
