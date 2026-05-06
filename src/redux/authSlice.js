import { createSlice } from '@reduxjs/toolkit'

const saved = localStorage.getItem('user')

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: saved ? JSON.parse(saved) : null,
    loggedIn: !!saved,
  },
  reducers: {
    login(state, action) {
      state.user = action.payload
      state.loggedIn = true
      localStorage.setItem('user', JSON.stringify(action.payload))
    },
    logout(state) {
      state.user = null
      state.loggedIn = false
      localStorage.removeItem('user')
    },
  }
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
