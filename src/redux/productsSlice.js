import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const res = await axios.get('https://fakestoreapi.com/products')
  return res.data
})

export const fetchCategories = createAsyncThunk('products/cats', async () => {
  const res = await axios.get('https://fakestoreapi.com/products/categories')
  return res.data
})

function applyFilters(state) {
  let list = [...state.allProducts]

  if (state.category !== 'all') {
    list = list.filter(p => p.category === state.category)
  }

  if (state.search.trim() !== '') {
    const q = state.search.toLowerCase()
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }

  if (state.sort === 'low')    list.sort((a, b) => a.price - b.price)
  if (state.sort === 'high')   list.sort((a, b) => b.price - a.price)
  if (state.sort === 'rating') list.sort((a, b) => b.rating.rate - a.rating.rate)
  if (state.sort === 'name')   list.sort((a, b) => a.title.localeCompare(b.title))

  state.filtered = list
}

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    allProducts: [],
    filtered: [],
    categories: [],
    loading: false,
    error: null,
    search: '',
    category: 'all',
    sort: 'default',
    page: 1,
    perPage: 8,
  },
  reducers: {
    setSearch(state, action)   { state.search   = action.payload; state.page = 1; applyFilters(state) },
    setCategory(state, action) { state.category = action.payload; state.page = 1; applyFilters(state) },
    setSort(state, action)     { state.sort     = action.payload;                 applyFilters(state) },
    setPage(state, action)     { state.page     = action.payload },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchProducts.pending,   s => { s.loading = true; s.error = null })
      .addCase(fetchProducts.fulfilled, (s, a) => {
        s.loading = false
        s.allProducts = a.payload
        s.filtered = a.payload
      })
      .addCase(fetchProducts.rejected,  s => { s.loading = false; s.error = 'Could not load products.' })
      .addCase(fetchCategories.fulfilled, (s, a) => { s.categories = a.payload })
  }
})

export const { setSearch, setCategory, setSort, setPage } = productsSlice.actions
export default productsSlice.reducer
