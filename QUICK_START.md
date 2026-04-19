# Quick Start - ERAFITS

## 🚀 Current Status
- ✅ Development server is **RUNNING** on http://localhost:3000
- ✅ All pages and components created
- ✅ Authentication system built
- ✅ Admin & Seller dashboards ready
- ⏳ Waiting for: Database setup in Supabase

## 🔧 What You Need to Do NOW

### Step 1: Set Up Supabase Database (10 minutes)

1. **Open Supabase Dashboard**
   - URL: https://app.supabase.com
   - Your Project URL: https://brpbjlksjfxxltaqmczd.supabase.co

2. **Create Database Tables**
   - Click **SQL Editor** in left sidebar
   - Click **New Query**
   - Open file: `/supabase/migrations/001_initial_schema.sql`
   - Copy all the SQL
   - Paste it in the Supabase SQL Editor
   - Click **Run**
   - Wait for ✅ Success message

3. **Verify Tables Created**
   - Go to **Database** → **Tables**
   - You should see: profiles, products, orders, order_items
   - Each should have 🔒 icon (RLS enabled)

### Step 2: Test Authentication (5 minutes)

1. **Visit the app**
   - Go to http://localhost:3000
   - Click Sign Up button (or go to http://localhost:3000/auth/signup)

2. **Create a test account**
   - Email: test@example.com
   - Password: Test123!
   - Full Name: Test User

3. **Verify in Supabase**
   - Go to Supabase Dashboard
   - Click **Authentication** → **Users**
   - You should see your test account
   - It will create a profile automatically (if trigger is set up)

### Step 3: Create Role-Based Test Users (5 minutes)

After creating test accounts via signup, set their roles:

1. **In Supabase SQL Editor**, run this:
```sql
-- Update user roles
UPDATE profiles SET role = 'admin' WHERE email = 'admin@example.com';
UPDATE profiles SET role = 'seller' WHERE email = 'seller@example.com';
UPDATE profiles SET role = 'user' WHERE email = 'user@example.com';
```

2. **Create test accounts first** (via signup page) with:
   - admin@example.com → admin role
   - seller@example.com → seller role
   - user@example.com → user role

### Step 4: Test Each Feature (Optional but Recommended)

**Customer Features:**
- [ ] Sign up with email
- [ ] Sign in
- [ ] Browse products
- [ ] Add to cart
- [ ] View product details

**Seller Features:**
- [ ] Sign in as seller
- [ ] Go to /seller
- [ ] Add a product
- [ ] Edit product
- [ ] View sales

**Admin Features:**
- [ ] Sign in as admin
- [ ] Go to /admin
- [ ] View all orders
- [ ] Update order status
- [ ] View all users

## 📍 Important URLs

| Feature | URL |
|---------|-----|
| Home | http://localhost:3000 |
| Products | http://localhost:3000/products |
| Sign Up | http://localhost:3000/auth/signup |
| Sign In | http://localhost:3000/auth/login |
| Seller Dashboard | http://localhost:3000/seller |
| Admin Dashboard | http://localhost:3000/admin |
| Supabase Console | https://app.supabase.com |

## 🐛 Troubleshooting

**"Cannot read property 'user' of undefined"**
- Make sure your Supabase URL and key in `.env.local` are correct
- Check that you can access https://brpbjlksjfxxltaqmczd.supabase.co

**"Table 'public.profiles' does not exist"**
- You haven't run the SQL migration yet
- Go to Supabase SQL Editor and run the migration

**"Users can't sign up"**
- Check Supabase → Authentication → Providers
- Email should be enabled
- Check email provider settings

**"Products not showing"**
- Products table exists but has no products yet
- Add products via seller dashboard (/seller/add-product)

## 📦 What's Included

```
✅ Database Schema (4 tables, RLS enabled)
✅ Authentication (signup/login)
✅ Admin Dashboard (manage orders & users)
✅ Seller Dashboard (manage products & sales)
✅ Frontend (products, cart, about, help)
✅ Security (RLS policies, role-based access)
❌ Payment Processing (Stripe - optional)
❌ Image Upload (Supabase Storage - optional)
❌ Email Notifications (optional)
```

## 🎯 Next After Basic Testing

1. **Add Payment Processing**
   ```bash
   npm install stripe @stripe/stripe-js
   ```
   Then create checkout page

2. **Add Product Images**
   - Create Supabase Storage bucket `/products`
   - Update product form to upload images
   - Display images on product pages

3. **Send Emails**
   - Set up email templates in Supabase
   - Send order confirmations

## 💡 Pro Tips

- **Development server auto-reloads** - save a file and page refreshes
- **React DevTools** - install Chrome extension to debug
- **Supabase Console** - inspect database in real-time
- **Network tab** - check API calls in browser DevTools

## ❓ Questions?

Check these files in the project:
- `SETUP_GUIDE.md` - Detailed setup instructions
- `IMPLEMENTATION_SUMMARY.md` - Complete feature list
- `README.md` - Project overview

---

**Ready?** Let's go build! Start with Step 1 above. 🚀