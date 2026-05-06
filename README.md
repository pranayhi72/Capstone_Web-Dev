# 🛍️ ShopEasy – BTech Capstone Project

## How to Run

```bash
# 1. Install packages  (only needed once)
npm install

# 2. Start the app
npm run dev

# 3. Open in browser
http://localhost:5173
```

## Tech Stack (from project PDF)
| Tool | Purpose |
|---|---|
| React 18 + Vite | Frontend |
| Redux Toolkit | State management |
| React Router v6 | Page navigation |
| Axios | API calls |
| CSS (one file) | Styling |

## Features Covered (from PDF)
- ✅ Search + Filter + Sort
- ✅ Pagination (8 per page)
- ✅ Dark mode toggle
- ✅ Debounced search (500ms)
- ✅ Error Boundary
- ✅ Lazy loading (performance)
- ✅ Authentication + Protected routes
- ✅ Multi-step form with validation
- ✅ CRUD cart operations

## File Structure
```
src/
├── main.jsx          ← entry point
├── App.jsx           ← routes
├── style.css         ← ALL styles in one file
│
├── redux/
│   ├── store.js
│   ├── cartSlice.js
│   ├── productsSlice.js
│   ├── authSlice.js
│   └── themeSlice.js
│
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   └── ErrorBoundary.jsx
│
└── pages/
    ├── Home.jsx
    ├── Products.jsx      ← search, filter, sort, pagination
    ├── ProductDetail.jsx
    ├── Cart.jsx          ← CRUD
    ├── Login.jsx         ← login + register
    ├── Checkout.jsx      ← 3-step form
    └── Success.jsx
```

## API Used
FakeStore API (free, no key needed)
→ https://fakestoreapi.com/products
