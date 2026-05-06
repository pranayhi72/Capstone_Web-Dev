import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/authSlice'
import { toggleTheme } from '../redux/themeSlice'

export default function Navbar() {
  const totalItems = useSelector(s => s.cart.totalItems)
  const loggedIn = useSelector(s => s.auth.loggedIn)
  const user = useSelector(s => s.auth.user)
  const theme = useSelector(s => s.theme.mode)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleLogout() {
    dispatch(logout())
    navigate('/')
  }

  return (
    <div className="navbar">
      <Link to="/" className="navbar-logo">🛍️ ShopEasy</Link>

      <div className="navbar-right">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>

        <button
          className="btn-outline"
          style={{ fontSize: '18px', padding: '5px 10px' }}
          onClick={() => dispatch(toggleTheme())}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <Link to="/cart" style={{ position: 'relative' }}>
          <button className="btn-outline">
            🛒 Cart {totalItems > 0 && <span style={{ background: 'red', color: 'white', borderRadius: '50%', padding: '2px 7px', fontSize: '12px', marginLeft: '5px' }}>{totalItems}</span>}
          </button>
        </Link>

        {loggedIn ? (
          <span>
            <span style={{ color: 'white', marginRight: '10px', fontSize: '14px' }}>👤 {user?.name}</span>
            <button className="btn-outline" onClick={handleLogout}>Logout</button>
          </span>
        ) : (
          <Link to="/login"><button className="btn-orange">Login</button></Link>
        )}
      </div>
    </div>
  )
}
