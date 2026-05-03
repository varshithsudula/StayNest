# ShopLite — Full-Stack E-Commerce App

A clean, production-patterned MERN stack e-commerce application built to demonstrate full-stack development skills.

---

## Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18, React Router v6, Axios        |
| Backend    | Node.js, Express.js                     |
| Database   | MongoDB + Mongoose ODM                  |
| Auth       | JWT (jsonwebtoken) + bcryptjs           |
| Styling    | Plain CSS with CSS custom properties    |

---

## Features

- **User Authentication** — Signup, login, JWT-protected routes, persistent sessions via localStorage
- **Product Listing** — Grid view with live search and category filtering
- **Product Detail** — Full product page with image, rating, stock status, and quantity selector
- **Shopping Cart** — Add/remove items, update quantities, persisted to localStorage
- **Checkout** — Shipping address form, server-side price validation (prevents tampering)
- **Order History** — View all past orders with status tracking
- **Protected Routes** — Unauthenticated users are redirected to login

---

## Project Structure

```
shopify-lite/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT verification middleware
│   ├── models/
│   │   ├── User.js          # User schema (hashed password)
│   │   ├── Product.js       # Product schema
│   │   └── Order.js         # Order schema
│   ├── routes/
│   │   ├── auth.js          # POST /signup, POST /login, GET /me
│   │   ├── products.js      # GET /products, GET /products/:id
│   │   ├── cart.js          # POST /cart/validate
│   │   └── orders.js        # POST /orders, GET /orders/mine
│   ├── seed.js              # Populates DB with 12 sample products
│   ├── server.js            # Express app entry point
│   ├── .env.example         # Environment variable template
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── Navbar.js    # Sticky top nav with cart count
        │   └── ProductCard.js
        ├── context/
        │   └── AppContext.js # Global auth + cart state (React Context)
        ├── pages/
        │   ├── ProductsPage.js      # Shop listing
        │   ├── ProductDetailPage.js # Single product view
        │   ├── CartPage.js          # Cart management
        │   ├── CheckoutPage.js      # Shipping form + order placement
        │   ├── OrderSuccessPage.js  # Confirmation screen
        │   ├── OrdersPage.js        # Order history
        │   ├── LoginPage.js
        │   └── SignupPage.js
        ├── utils/
        │   └── api.js       # Axios instance with JWT interceptor
        ├── App.js           # Routes + PrivateRoute guard
        └── index.css        # Global CSS design tokens
```

---

## Prerequisites

- **Node.js** v18+ and npm
- **MongoDB** running locally on port 27017  
  Install: https://www.mongodb.com/try/download/community  
  Or use a free cloud cluster: https://www.mongodb.com/atlas

---

## Setup & Run

### 1. Clone / navigate to the project

```bash
cd shopify-lite
```

### 2. Set up the Backend

```bash
cd backend
npm install

# Create your .env file from the template
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET

# Seed the database with 12 sample products
node seed.js

# Start the backend server (runs on http://localhost:5000)
npm run dev        # with auto-reload (nodemon)
# or
npm start          # without auto-reload
```

### 3. Set up the Frontend

Open a **new terminal tab**:

```bash
cd shopify-lite/frontend
npm install

# Start the React dev server (runs on http://localhost:3000)
npm start
```

The React app proxies API calls to `localhost:5000` automatically (configured in `package.json`).

### 4. Open the app

Navigate to **http://localhost:3000** in your browser.

---

## Environment Variables

Create `backend/.env` with:

```
MONGO_URI=mongodb://localhost:27017/shopify-lite
JWT_SECRET=replace_this_with_a_long_random_string
PORT=5000
```

---

## API Endpoints

### Auth
| Method | Endpoint          | Auth | Description        |
|--------|-------------------|------|--------------------|
| POST   | /api/auth/signup  | ✗    | Register new user  |
| POST   | /api/auth/login   | ✗    | Login, returns JWT |
| GET    | /api/auth/me      | ✓    | Get current user   |

### Products
| Method | Endpoint               | Auth | Description               |
|--------|------------------------|------|---------------------------|
| GET    | /api/products          | ✗    | List with search/filter   |
| GET    | /api/products/:id      | ✗    | Single product            |

### Cart
| Method | Endpoint               | Auth | Description               |
|--------|------------------------|------|---------------------------|
| POST   | /api/cart/validate     | ✓    | Validate cart items       |

### Orders
| Method | Endpoint               | Auth | Description               |
|--------|------------------------|------|---------------------------|
| POST   | /api/orders            | ✓    | Place an order            |
| GET    | /api/orders/mine       | ✓    | Current user's orders     |
| GET    | /api/orders/:id        | ✓    | Single order detail       |

---

## Key Design Decisions (Interview Talking Points)

1. **JWT stored in localStorage** — Simple for demos; production should use HttpOnly cookies to prevent XSS.
2. **Server-side price validation** — Checkout re-fetches prices from DB, preventing client-side tampering.
3. **Cart in localStorage** — Survives page refreshes; a production app would sync to DB for cross-device persistence.
4. **Separation of concerns** — Routes, models, and middleware are clearly separated on the backend; pages, components, context, and utils on the frontend.
5. **React Context for global state** — Avoids prop drilling for auth and cart without adding Redux complexity.
6. **Proxy in package.json** — Eliminates CORS issues during development without touching the backend.
7. **Debounced search** — Uses `setTimeout` to avoid an API call on every keystroke.

---

## Extending This Project

Ideas to add more depth:
- Admin dashboard to manage products
- Pagination for product listing
- Real payment with Stripe (test mode)
- Product image upload with Cloudinary
- Email confirmation with Nodemailer
- Refresh token rotation
- Docker Compose for one-command startup
