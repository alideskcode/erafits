# 🚀 START HERE - ERAFITS Setup

## Current Status: ✅ READY

Your ERAFITS e-commerce website is **fully built and running** on http://localhost:3000

**Everything is complete except the database tables need to be created.**

---

## What You Need to Do (20 minutes)

### Step 1: Create Database Tables (10 minutes)

1. **Go to Supabase:** https://app.supabase.com
2. **Open SQL Editor** (left sidebar)
3. **New Query**
4. **Copy this SQL:**
   - File: `/supabase/migrations/001_initial_schema.sql`
   - Or see the SQL below

5. **Paste into Supabase SQL Editor**
6. **Click Run** and wait for ✅

### Step 2: Create Test Accounts (5 minutes)

1. **Visit:** http://localhost:3000/auth/signup
2. **Create accounts:**
   - admin@erafits.com (password: Admin123!)
   - seller@erafits.com (password: Seller123!)
   - user@erafits.com (password: User123!)

3. **In Supabase SQL Editor, run:**
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'admin@erafits.com';
UPDATE profiles SET role = 'seller' WHERE email = 'seller@erafits.com';
UPDATE profiles SET role = 'user' WHERE email = 'user@erafits.com';
```

### Step 3: Test Features (5 minutes)

- [ ] Go to http://localhost:3000
- [ ] Browse products
- [ ] Sign in as seller
- [ ] Go to /seller
- [ ] Add a product
- [ ] Sign out
- [ ] Sign in as admin
- [ ] Go to /admin
- [ ] See dashboard

---

## SQL to Run in Supabase

Copy everything below and paste into Supabase SQL Editor:

```sql
-- Create profiles table with role-based access
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT CHECK (role IN ('user', 'seller', 'admin')) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create products table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category TEXT CHECK (category IN ('shirts', 't-shirts', 'jeans', 'hoodies')),
  seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  sizes TEXT[] DEFAULT ARRAY['S', 'M', 'L', 'XL'],
  colors TEXT[] DEFAULT ARRAY['Black', 'White'],
  stock INT DEFAULT 0,
  images JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('pending', 'received', 'cancelled')) DEFAULT 'pending',
  total_amount DECIMAL(10, 2) NOT NULL,
  shipping_address JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  quantity INT NOT NULL,
  size TEXT,
  color TEXT,
  price_at_purchase DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_seller_id ON public.products(seller_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Products are viewable by everyone" ON public.products;
DROP POLICY IF EXISTS "Sellers can insert their own products" ON public.products;
DROP POLICY IF EXISTS "Sellers can update their own products" ON public.products;
DROP POLICY IF EXISTS "Sellers can delete their own products" ON public.products;
DROP POLICY IF EXISTS "Users can view own orders" ON public.orders;
DROP POLICY IF EXISTS "Users can insert own orders" ON public.orders;
DROP POLICY IF EXISTS "Users can view own order items" ON public.order_items;
DROP POLICY IF EXISTS "Admins can view all orders" ON public.orders;
DROP POLICY IF EXISTS "Admins can view all order items" ON public.order_items;

-- Profiles RLS Policies
CREATE POLICY "Public profiles are viewable by everyone"
ON public.profiles FOR SELECT
USING (true);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT
WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- Products RLS Policies
CREATE POLICY "Products are viewable by everyone"
ON public.products FOR SELECT
USING (is_active = true OR seller_id = auth.uid());

CREATE POLICY "Sellers can insert their own products"
ON public.products FOR INSERT
WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Sellers can update their own products"
ON public.products FOR UPDATE
USING (seller_id = auth.uid())
WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Sellers can delete their own products"
ON public.products FOR DELETE
USING (seller_id = auth.uid());

-- Orders RLS Policies
CREATE POLICY "Users can view own orders"
ON public.orders FOR SELECT
USING (user_id = auth.uid());

CREATE POLICY "Users can insert own orders"
ON public.orders FOR INSERT
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all orders"
ON public.orders FOR SELECT
USING (
  (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
);

-- Order Items RLS Policies
CREATE POLICY "Users can view own order items"
ON public.order_items FOR SELECT
USING (
  order_id IN (
    SELECT id FROM public.orders WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Admins can view all order items"
ON public.order_items FOR SELECT
USING (
  (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
);
```

---

## Important URLs

| Task | URL |
|------|-----|
| **Live Website** | http://localhost:3000 |
| **Supabase Console** | https://app.supabase.com |
| **Sign Up** | http://localhost:3000/auth/signup |
| **Sign In** | http://localhost:3000/auth/login |
| **Seller Dashboard** | http://localhost:3000/seller |
| **Admin Dashboard** | http://localhost:3000/admin |

---

## Folder Navigation

After running the SQL:

1. **As Customer**
   - http://localhost:3000 (home)
   - http://localhost:3000/products (shop)
   - Add items to cart

2. **As Seller** (after setting role)
   - http://localhost:3000/seller (dashboard)
   - Click "Add Product"
   - Create a product

3. **As Admin** (after setting role)
   - http://localhost:3000/admin (dashboard)
   - View all orders

---

## Troubleshooting

**"Error: Cannot read property 'user' of undefined"**
- Tables haven't been created yet
- Run the SQL migration

**"Sign up not working"**
- Check Supabase Dashboard
- Go to Authentication → Users
- Should see new users there

**"Products not showing"**
- Add products via seller dashboard
- Or create with SQL:
```sql
INSERT INTO products (name, price, category, seller_id, stock)
VALUES ('Test Shirt', 49.99, 'shirts', 'seller_uuid_here', 100);
```

**"Role permissions not working"**
- Run the UPDATE statements for user roles
- Make sure you use correct email addresses

---

## What's Included

✅ Complete frontend (12 pages)
✅ Supabase integration
✅ Authentication (signup/login)
✅ Admin dashboard
✅ Seller dashboard
✅ Product management
✅ Shopping cart
✅ Responsive design
✅ Security (RLS policies)
❌ Payments (optional - Stripe)
❌ Image uploads (optional)

---

## Next After Setup

1. **Add a few test products**
   - Sign in as seller
   - Go to /seller
   - Click "Add Product"

2. **Try all features**
   - Browse as customer
   - Manage as seller
   - Admin dashboard

3. **Then consider:**
   - Adding Stripe for payments
   - Image upload functionality
   - Email notifications

---

## Questions?

Read these files:
- [QUICK_START.md](QUICK_START.md) - Fast guide
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed guide
- [CHECKLIST.md](CHECKLIST.md) - Testing guide

---

## Ready?

**Follow the 3 steps above and your e-commerce site will be live!** 🚀

**Estimated time: 20 minutes**

Let's go! 💪