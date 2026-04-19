# ERAFITS Setup Guide

## 1. Supabase Project Setup

You already have credentials in `.env.local`:
- URL: `https://brpbjlksjfxxltaqmczd.supabase.co`
- Publishable Key: `sb_publishable_0aPNtiDWY6sks4Vkv9qKHA_BB7nBO_e`

### Create Database Tables

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Navigate to **SQL Editor**
3. Click **New Query**
4. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
5. Click **Run**

This creates:
- `profiles` table (user roles: user, seller, admin)
- `products` table (product catalog)
- `orders` table (user orders)
- `order_items` table (items in orders)
- Row Level Security policies

### Enable Email Authentication

1. Go to **Authentication** → **Providers**
2. Click **Email** and enable it
3. Go to **URL Configuration** and add your domain

## 2. Database Schema Overview

### Tables Created:

**profiles**
- id (UUID, references auth.users)
- email (unique)
- full_name
- role (user | seller | admin)
- created_at, updated_at

**products**
- id (UUID)
- name, description, price
- category (shirts | t-shirts | jeans | hoodies)
- seller_id (references profiles)
- sizes, colors (arrays)
- stock, images (JSONB)
- is_active

**orders**
- id (UUID)
- user_id (references profiles)
- status (pending | received | cancelled)
- total_amount
- shipping_address (JSONB)
- created_at, updated_at

**order_items**
- id (UUID)
- order_id (references orders)
- product_id (references products)
- quantity, size, color
- price_at_purchase

## 3. Row Level Security (RLS)

All tables have RLS enabled:
- ✅ Products are publicly viewable (if active)
- ✅ Sellers can only manage their own products
- ✅ Users can only view their own orders
- ✅ Admins can view all data

## 4. Run Development Server

```bash
# Install dependencies (already done)
npm install

# Start dev server
npm run dev
```

Visit: http://localhost:3000

## 5. Test Authentication

### Create Test Accounts:

1. **Admin User**
   - Email: admin@erafits.com
   - Password: Admin123!
   - Then set role to 'admin' in profiles table

2. **Seller User**
   - Email: seller@erafits.com
   - Password: Seller123!
   - Then set role to 'seller' in profiles table

3. **Regular User**
   - Email: user@erafits.com
   - Password: User123!

### Update User Roles

In Supabase SQL Editor, run:
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'admin@erafits.com';
UPDATE profiles SET role = 'seller' WHERE email = 'seller@erafits.com';
UPDATE profiles SET role = 'user' WHERE email = 'user@erafits.com';
```

## 6. Test Each Feature

### Customer Flows:
- [ ] Sign up new account
- [ ] Browse products (/)
- [ ] Filter by category and price
- [ ] View product details
- [ ] Add to cart
- [ ] Checkout (UI ready, backend needs Stripe integration)

### Seller Flows:
- [ ] Sign in as seller
- [ ] Visit /seller dashboard
- [ ] Add new product
- [ ] View sales analytics
- [ ] Update product inventory

### Admin Flows:
- [ ] Sign in as admin
- [ ] Visit /admin dashboard
- [ ] View all orders
- [ ] Update order status
- [ ] View all users

## 7. Next Steps for Production

1. **Payment Integration**
   - Install Stripe: `npm install stripe @stripe/stripe-js`
   - Add Stripe keys to .env.local
   - Implement checkout flow

2. **Image Storage**
   - Use Supabase Storage for product images
   - Upload to /products bucket

3. **Email Notifications**
   - Setup email templates in Supabase
   - Send order confirmations

4. **Additional Features**
   - Wishlist functionality
   - Product reviews and ratings
   - Email verification
   - Two-factor authentication

## 8. Environment Variables

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://brpbjlksjfxxltaqmczd.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_0aPNtiDWY6sks4Vkv9qKHA_BB7nBO_e

# Add these for Stripe (later)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret
```

## Troubleshooting

**Issue: "User does not exist"**
- Make sure user email is confirmed in Supabase Auth
- Check in Authentication → Users

**Issue: "Permission denied" on tables**
- Ensure RLS policies are correctly set
- Check that user role is set in profiles table

**Issue: Products not showing**
- Verify `is_active = true` for products
- Check seller_id matches your user id

## Support

- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
- Discord: Join Supabase community for help