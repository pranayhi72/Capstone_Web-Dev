import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login } from '../redux/authSlice'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loggedIn = useSelector(s => s.auth.loggedIn)

  if (loggedIn) {
    navigate('/')
    return null
  }

  const [isRegister, setIsRegister] = useState(false)
  const [loading, setLoading] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})

  function validate() {
    const e = {}
    if (isRegister && !name.trim()) e.name = 'Name is required'
    if (!email.includes('@')) e.email = 'Enter a valid email'
    if (password.length < 6) e.password = 'Password must be 6+ characters'
    if (isRegister && password !== confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setTimeout(() => {
      dispatch(login({
        name: isRegister ? name : email.split('@')[0],
        email: email,
      }))
      setLoading(false)
      navigate('/')
    }, 1000)
  }

  function switchMode() {
    setIsRegister(v => !v)
    setName('')
    setEmail('')
    setPassword('')
    setConfirm('')
    setErrors({})
  }

  return (
    <div className="login-box">
      <div style={{ fontSize: '32px', textAlign: 'center', marginBottom: '8px' }}>🛍️</div>
      <h1>{isRegister ? 'Create Account' : 'Welcome Back'}</h1>
      <p>{isRegister ? 'Sign up to start shopping' : 'Login to access your cart'}</p>

      <form onSubmit={handleSubmit}>

        {isRegister && (
          <div className="field">
            <label>Full Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Rahul Sharma"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <div className="error-text">{errors.name}</div>}
          </div>
        )}

        <div className="field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <div className="error-text">{errors.email}</div>}
        </div>

        <div className="field">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <div className="error-text">{errors.password}</div>}
        </div>

        {isRegister && (
          <div className="field">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              placeholder="Repeat password"
              className={errors.confirm ? 'error' : ''}
            />
            {errors.confirm && <div className="error-text">{errors.confirm}</div>}
          </div>
        )}

        <button
          type="submit"
          className="btn-orange"
          style={{ width: '100%', padding: '13px', fontSize: '16px', marginTop: '10px' }}
          disabled={loading}
        >
          {loading ? '⏳ Please wait...' : (isRegister ? 'Create Account' : 'Login')}
        </button>

      </form>

      <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '14px' }}>
        {isRegister ? 'Already have an account? ' : "Don't have an account? "}
        <button
          onClick={switchMode}
          style={{ background: 'none', border: 'none', color: '#ff6600', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', textDecoration: 'underline' }}
        >
          {isRegister ? 'Login' : 'Sign up'}
        </button>
      </p>

      <p className="hint" style={{ textAlign: 'center', marginTop: '12px' }}>
        💡 Any email + any 6-char password will work!
      </p>
    </div>
  )
}
