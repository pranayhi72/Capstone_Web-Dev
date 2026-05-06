import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalItems: 0,
    totalPrice: 0,
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload
      const found = state.items.find(i => i.id === product.id)

      if (found) {
        found.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }

      state.totalItems += 1
      state.totalPrice = +(state.totalPrice + product.price).toFixed(2)
    },

    removeFromCart(state, action) {
      const id = action.payload
      const item = state.items.find(i => i.id === id)
      if (!item) return

      state.totalItems -= item.quantity
      state.totalPrice = +(state.totalPrice - item.price * item.quantity).toFixed(2)
      state.items = state.items.filter(i => i.id !== id)
    },

    increase(state, action) {
      const item = state.items.find(i => i.id === action.payload)
      if (!item) return
      item.quantity += 1
      state.totalItems += 1
      state.totalPrice = +(state.totalPrice + item.price).toFixed(2)
    },

    decrease(state, action) {
      const item = state.items.find(i => i.id === action.payload)
      if (!item) return

      if (item.quantity === 1) {
        state.items = state.items.filter(i => i.id !== action.payload)
      } else {
        item.quantity -= 1
      }
      state.totalItems -= 1
      state.totalPrice = +(state.totalPrice - item.price).toFixed(2)
    },

    clearCart(state) {
      state.items = []
      state.totalItems = 0
      state.totalPrice = 0
    },
  }
})

export const { addToCart, removeFromCart, increase, decrease, clearCart } = cartSlice.actions
export default cartSlice.reducer
