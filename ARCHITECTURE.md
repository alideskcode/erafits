# ERAFITS Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         ERAFITS Platform                        │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js)                            │
├──────────────────────────────────────────────────────────────────────┤
│  Pages:                                                              │
│  ├─ / (Home)           - Hero, categories, featured products       │
│  ├─ /products          - Product listing with filters              │
│  ├─ /product/[id]      - Product details with variants             │
│  ├─ /cart              - Shopping cart                             │
│  ├─ /auth/signup       - User registration                         │
│  ├─ /auth/login        - User authentication                       │
│  ├─ /about             - Brand information                         │
│  ├─ /help              - FAQ & support                             │
│  ├─ /admin             - Admin dashboard                           │
│  ├─ /seller            - Seller dashboard                          │
│  ├─ /seller/add-product- Add product form                          │
│  └─ /seller/edit-product/[id] - Edit product form                 │
│                                                                    │
│  Components:                                                       │
│  ├─ Header             - Navigation with auth dropdown             │
│  ├─ Footer             - Footer links                              │
│  ├─ ProductCard        - Reusable product display                  │
│  └─ ClientLayout       - Context provider wrapper                  │
│                                                                    │
│  Technology:                                                       │
│  ├─ React 18           - UI framework                              │
│  ├─ Next.js 16         - Full-stack framework                      │
│  ├─ TypeScript          - Type safety                              │
│  ├─ Tailwind CSS       - Styling                                   │
│  ├─ React Hook Form    - Form management                           │
│  └─ Lucide Icons       - Icon library                              │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                        STATE MANAGEMENT                              │
├──────────────────────────────────────────────────────────────────────┤
│  CartContext           - Global shopping cart state                  │
│  useAuth              - Authentication state                         │
│  useUser              - Current user information                     │
│  useRouter            - Next.js routing                              │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                     BACKEND / SERVICES                               │
├──────────────────────────────────────────────────────────────────────┤
│  supabase.ts          - Supabase client initialization               │
│  auth functions       - signUp, signIn, signOut, getUser, getSession│
│  API calls            - Fetch from Supabase via SDK                 │
│                                                                    │
│  Technology:                                                       │
│  └─ Supabase Auth     - Email-based authentication                 │
│  └─ Supabase DB       - PostgreSQL database                        │
│  └─ Supabase RLS      - Row level security policies                │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                       DATABASE (Supabase)                            │
├──────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌────────────┐      ┌──────────────┐      ┌─────────┐            │
│  │ profiles   │      │ products     │      │ orders  │            │
│  ├────────────┤      ├──────────────┤      ├─────────┤            │
│  │ id (PK)    │      │ id (PK)      │      │ id (PK) │            │
│  │ email (U)  │<─────│ seller_id    │      │ user_id │────┐       │
│  │ full_name  │      │ name         │      │ status  │    │       │
│  │ role       │      │ description  │      │ total   │    │       │
│  │ created_at │      │ price        │      │ address │    │       │
│  └────────────┘      │ category     │      │ created │    │       │
│         ▲             │ stock        │      └─────────┘    │       │
│         │             │ images (JSONB)                     │       │
│         │             │ sizes (array)                      │       │
│         │             │ colors (array)                     │       │
│         │             │ is_active    │                     │       │
│         │             │ created_at   │                     │       │
│         │             └──────────────┘                     │       │
│         └─────────────────────────────┐                    │       │
│                                       ▼                    │       │
│                            ┌──────────────────┐            │       │
│                            │ order_items      │            │       │
│                            ├──────────────────┤            │       │
│                            │ id (PK)          │            │       │
│                            │ order_id (FK)    │◄───────────┘       │
│                            │ product_id (FK)  │◄─────┐              │
│                            │ quantity         │      │              │
│                            │ size             │      │              │
│                            │ color            │      │              │
│                            │ price_at_purchase│      │              │
│                            │ created_at       │      │              │
│                            └──────────────────┘      │              │
│                                                      │              │
│                                  References─────────┘              │
│                                                                    │
│  Tables: 4                                                        │
│  Policies: 8 RLS policies (role-based security)                   │
│  Indexes: 4 (performance optimization)                            │
│  Foreign Keys: 3 (referential integrity)                          │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                        SECURITY LAYER                                │
├──────────────────────────────────────────────────────────────────────┤
│  ✅ Row Level Security (RLS)    - Data isolation at DB level         │
│  ✅ Role-Based Access Control   - user/seller/admin roles            │
│  ✅ Session Management          - Supabase JWT tokens                │
│  ✅ Foreign Keys                - Referential integrity              │
│  ✅ Protected Routes            - Client-side route guards           │
│  ✅ SQL Injection Prevention    - Parameterized queries (built-in)   │
│  ✅ CSRF Protection             - Next.js built-in                   │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                      USER ROLES & ACCESS                             │
├──────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  CUSTOMER (user)                                                  │
│  ├─ Browse products (all pages)                                   │
│  ├─ View product details                                          │
│  ├─ Add to cart                                                   │
│  ├─ Place orders                                                  │
│  ├─ View own orders                                               │
│  └─ Access: /products, /product/*, /cart, /checkout               │
│                                                                    │
│  SELLER (seller)                                                  │
│  ├─ All customer features +                                       │
│  ├─ Add products                                                  │
│  ├─ Edit own products                                             │
│  ├─ Delete own products                                           │
│  ├─ View own sales analytics                                      │
│  ├─ View orders for own products                                  │
│  └─ Access: /seller, /seller/add-product, /seller/edit-product   │
│                                                                    │
│  ADMIN (admin)                                                    │
│  ├─ All seller features +                                         │
│  ├─ View all products                                             │
│  ├─ View all users                                                │
│  ├─ View all orders                                               │
│  ├─ Update any order status                                       │
│  ├─ Manage seller accounts                                        │
│  └─ Access: /admin, /admin/*, all data                            │
│                                                                    │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                       DATA FLOW DIAGRAM                              │
├──────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  USER                          FRONTEND                    BACKEND│
│   │                              │                            │   │
│   ├─ Browse products ───────────>│                            │   │
│   │                              ├─ Fetch /products ────────>│   │
│   │                              │<─ Return products ────────┤   │
│   │<───────── Display products ──┤                            │   │
│   │                              │                            │   │
│   ├─ Sign up ──────────────────>│                            │   │
│   │                              ├─ Create auth user ───────>│   │
│   │                              │<─ Auth success ───────────┤   │
│   │<─────────── Welcome ─────────┤                            │   │
│   │                              │                            │   │
│   ├─ Add to cart ──────────────>│                            │   │
│   │<────── Update cart UI ───────┤                            │   │
│   │                              │                            │   │
│   ├─ Checkout ──────────────────>│                            │   │
│   │                              ├─ Create order ───────────>│   │
│   │                              │<─ Order ID returned ──────┤   │
│   │<──────── Order confirmed ────┤                            │   │
│   │                              │                            │   │
│   ├─ View dashboard ───────────>│                            │   │
│   │                              ├─ Fetch user data ────────>│   │
│   │                              │<─ Dashboard data ─────────┤   │
│   │<───── Dashboard rendered ────┤                            │   │
│   │                              │                            │   │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
RootLayout
├── ClientLayout (Cart Provider)
│   ├── Header
│   │   ├── Logo
│   │   ├── Navigation Menu
│   │   ├── Search Bar
│   │   ├── Cart Icon
│   │   └── User Menu (Auth State)
│   │       ├── Profile Link
│   │       ├── Seller Dashboard
│   │       ├── Admin Dashboard
│   │       └── Sign Out
│   │
│   ├── Main Content (Page Routes)
│   │   ├── HomePage
│   │   │   ├── HeroSection
│   │   │   ├── CategoriesGrid
│   │   │   └── ProductGrid (ProductCard x 4)
│   │   │
│   │   ├── ProductsPage
│   │   │   ├── Sidebar Filters
│   │   │   │   ├── Category Filter
│   │   │   │   ├── Price Range
│   │   │   │   └── Size Filter
│   │   │   ├── Sorting Dropdown
│   │   │   └── ProductGrid (ProductCard x n)
│   │   │
│   │   ├── ProductDetailPage
│   │   │   ├── ProductImages
│   │   │   ├── ProductInfo
│   │   │   ├── VariantSelectors
│   │   │   ├── AddToCartBtn
│   │   │   └── RelatedProducts
│   │   │
│   │   ├── CartPage
│   │   │   ├── CartItems (x n)
│   │   │   ├── Quantity Controls
│   │   │   ├── Remove Buttons
│   │   │   └── CheckoutBtn
│   │   │
│   │   ├── AuthPages
│   │   │   ├── SignUpPage (Form)
│   │   │   └── SignInPage (Form)
│   │   │
│   │   ├── AdminDashboard
│   │   │   ├── StatCards
│   │   │   ├── OrderTable
│   │   │   └── UserTable
│   │   │
│   │   └── SellerDashboard
│   │       ├── StatCards
│   │       ├── ProductTable
│   │       ├── OrderTable
│   │       └── AddProductForm
│   │
│   └── Footer
│       ├── Company Links
│       ├── Shop Links
│       ├── Support Links
│       └── Legal Links
```

---

## Technology Stack

```
Frontend:
  • React 18.2
  • Next.js 16.2.4 (App Router)
  • TypeScript 5
  • Tailwind CSS 3
  • Lucide React (icons)

Forms & Validation:
  • React Hook Form
  • Zod (validation)
  • @hookform/resolvers

Backend & Database:
  • Supabase (Backend-as-a-Service)
  • PostgreSQL (database engine)
  • Supabase Auth (authentication)
  • Supabase PostgREST API

Charts & Analytics:
  • Recharts (data visualization)

Build & Dev:
  • Turbopack (build tool)
  • Node.js package manager (npm)
```

---

## File Structure

```
ERAFITS/
├── .github/
│   └── copilot-instructions.md
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql ⭐ RUN THIS IN SUPABASE
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── page.tsx ⭐ Admin Dashboard
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── signup/
│   │   │       └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── cart/
│   │   │   └── page.tsx
│   │   ├── help/
│   │   │   └── page.tsx
│   │   ├── product/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── products/
│   │   │   └── page.tsx
│   │   ├── seller/
│   │   │   ├── page.tsx ⭐ Seller Dashboard
│   │   │   └── add-product/
│   │   │       └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx ⭐ Home Page
│   ├── components/
│   │   ├── ClientLayout.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   └── ProductCard.tsx
│   └── lib/
│       ├── cart.tsx
│       ├── mockData.ts
│       ├── supabase.ts
│       └── types.ts
├── public/
│   ├── next.svg
│   └── vercel.svg
├── .env.local ⭐ Supabase credentials
├── .eslintrc.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── README.md
├── SETUP_GUIDE.md ⭐ READ THIS
├── QUICK_START.md
├── CHECKLIST.md
├── DATABASE_REFERENCE.md
├── IMPLEMENTATION_SUMMARY.md
├── FINAL_SUMMARY.md
└── AGENTS.md
```

---

## Data Models

### Profile
```typescript
interface Profile {
  id: string (UUID, from auth.users)
  email: string
  full_name: string
  role: 'user' | 'seller' | 'admin'
  created_at: timestamp
  updated_at: timestamp
}
```

### Product
```typescript
interface Product {
  id: string (UUID)
  name: string
  description: string
  price: number
  category: 'shirts' | 't-shirts' | 'jeans' | 'hoodies'
  seller_id: string (UUID, ref to profiles)
  variants: {
    sizes: string[] // ['S', 'M', 'L', 'XL']
    colors: string[] // ['Black', 'White']
  }
  stock: number
  images: string[] // URLs
  is_active: boolean
  created_at: timestamp
  updated_at: timestamp
}
```

### Order
```typescript
interface Order {
  id: string (UUID)
  user_id: string (UUID, ref to profiles)
  items: OrderItem[] // populated via join
  status: 'pending' | 'received' | 'cancelled'
  total: number
  shipping_address: object
  created_at: timestamp
  updated_at: timestamp
}
```

### Order Item
```typescript
interface OrderItem {
  id: string (UUID)
  order_id: string (UUID, ref to orders)
  product_id: string (UUID, ref to products)
  quantity: number
  variant: {
    size?: string
    color?: string
  }
  price_at_purchase: number
  created_at: timestamp
}
```

---

## API Endpoints (via Supabase)

```
POST   /auth/v1/signup              - Create new account
POST   /auth/v1/token?grant_type=password - Login
POST   /auth/v1/logout              - Logout
GET    /auth/v1/user                - Get current user

GET    /rest/v1/products            - List products
GET    /rest/v1/products?id=<id>    - Get product
POST   /rest/v1/products            - Create product (seller)
PATCH  /rest/v1/products?id=<id>    - Update product (seller)
DELETE /rest/v1/products?id=<id>    - Delete product (seller)

GET    /rest/v1/orders              - List user orders
POST   /rest/v1/orders              - Create order
GET    /rest/v1/orders?id=<id>      - Get order details
PATCH  /rest/v1/orders?id=<id>      - Update order status (admin)

GET    /rest/v1/order_items         - List order items
POST   /rest/v1/order_items         - Add item to order
```

All endpoints are secured with RLS and require authentication.

---

## Environment Variables

```env
# Already configured in .env.local
NEXT_PUBLIC_SUPABASE_URL=https://brpbjlksjfxxltaqmczd.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_0aPNtiDWY6sks4Vkv9qKHA_BB7nBO_e

# Optional (for future features)
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
# STRIPE_SECRET_KEY=sk_...
```

---

**Status: ✅ Complete and Running on http://localhost:3000**