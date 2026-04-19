# 🔐 Demo Credentials & Testing

## Quick Demo Login

You can now test ERAFITS immediately using **demo credentials** - no Supabase setup required!

### How to Use Demo Credentials

1. Go to: **http://localhost:3000/auth/login**
2. Click one of the three demo role buttons:
   - **Admin** - Access admin dashboard
   - **Seller** - Access seller dashboard
   - **Customer** - Browse as regular customer
3. Credentials auto-fill and you're logged in! ✅

---

## Demo Accounts

### Admin Account
```
Email:    admin@erafits.com
Password: Admin123!
Role:     Admin
Access:   /admin dashboard, all features
```

### Seller Account
```
Email:    seller@erafits.com
Password: Seller123!
Role:     Seller
Access:   /seller dashboard, product management
```

### Customer Account
```
Email:    user@erafits.com
Password: User123!
Role:     User
Access:   Home, products, cart, checkout
```

---

## Features of Demo Mode

✅ **No Supabase Required** - Works completely offline  
✅ **Full Feature Access** - All pages and dashboards work  
✅ **Persistent Sessions** - Login persists during development  
✅ **Role-Based Testing** - Test each user type instantly  
✅ **Data Storage** - Uses localStorage for session data  

---

## What Works in Demo Mode

### All Users Can:
- Browse product pages
- View product details
- Use shopping cart
- View about/help pages

### Sellers (seller@erafits.com) Can:
- Access seller dashboard
- Add products
- Manage products
- View sales (mock data)

### Admins (admin@erafits.com) Can:
- Access admin dashboard
- View all orders (mock)
- View all users (mock)
- Update order status (mock)

---

## What Doesn't Work Yet

❌ **Real Data** - Uses mock data, not Supabase  
❌ **Persistent Data** - Data resets on page reload  
❌ **Real Checkout** - No actual payments  
❌ **Email Verification** - Signup doesn't verify emails  

---

## Switching to Real Supabase

When you're ready to use real data:

1. **Set up Supabase** - See START_HERE.md
2. **Run database migration** - Create tables
3. **Create real accounts** - Sign up in the app
4. **Set user roles** - Update in Supabase

The auth system automatically falls back to **Supabase** if available, so you can upgrade anytime!

---

## Architecture

The demo mode is implemented in `/src/lib/supabase.ts`:

```typescript
// Demo credentials are hardcoded
const DEMO_CREDENTIALS = {
  'admin@erafits.com': { password: 'Admin123!', role: 'admin', ... },
  'seller@erafits.com': { password: 'Seller123!', role: 'seller', ... },
  'user@erafits.com': { password: 'User123!', role: 'user', ... }
}

// Auth functions check demo first, then try Supabase
export const signIn = async (email, password) => {
  // 1. Check if demo account
  if (email in DEMO_CREDENTIALS) {
    return { /* demo login */ }
  }
  
  // 2. Try real Supabase
  try {
    return await supabase.auth.signInWithPassword(...)
  } catch {
    return { error: 'Invalid credentials' }
  }
}
```

---

## Testing Guide

### Step 1: Visit Login Page
```
http://localhost:3000/auth/login
```

### Step 2: Click Demo Button
- See the three role buttons at the bottom
- Click "Admin", "Seller", or "Customer"

### Step 3: Credentials Auto-Fill
- Email and password automatically fill
- Form is ready to submit

### Step 4: Click "Sign In"
- Instant login (no network call)
- Redirected to home page
- Now logged in as that role!

### Step 5: Test Features
- As **Customer**: Browse products, add to cart
- As **Seller**: Go to /seller, add products
- As **Admin**: Go to /admin, manage orders

### Step 6: Sign Out
- Use user dropdown in header
- Click "Sign Out"
- Back to login page

---

## Troubleshooting

**Q: Demo buttons don't appear**
A: Make sure you're on the **login page** at `/auth/login`, not `/auth/signup`

**Q: Login always fails**
A: Check that:
1. Dev server is running (`npm run dev`)
2. You're using exact demo email
3. Password is exactly "Admin123!" etc.

**Q: Session lost on refresh**
A: Demo sessions use localStorage. In real mode with Supabase, sessions persist via database.

**Q: Can't access admin dashboard**
A: Admin dashboard checks for admin role. Use admin@erafits.com account.

**Q: Products don't show up**
A: Demo mode uses mock data. Real products come from Supabase.

---

## Switching Between Demo and Real

Your app automatically:
1. **Checks for demo credentials first** ✅
2. **Falls back to Supabase** if not demo ✅
3. **Stores session in localStorage** (demo) or database (real) ✅

This means:
- You can **test with demo** immediately
- Then **switch to Supabase** when ready
- **No code changes** needed!

---

## Next Steps

### Option A: Keep Testing with Demo
- Test all features with demo accounts
- Explore the UI and workflows
- No Supabase setup needed

### Option B: Setup Real Supabase
- Follow [START_HERE.md](START_HERE.md)
- Create real database tables
- Create real user accounts
- Upgrade to persistent data

### Option C: Do Both
- Demo test first (now!)
- Setup Supabase later
- Both work together

---

## Demo Credentials Summary

| Email | Password | Role | Dashboard |
|-------|----------|------|-----------|
| admin@erafits.com | Admin123! | Admin | /admin |
| seller@erafits.com | Seller123! | Seller | /seller |
| user@erafits.com | User123! | User | / |

---

## Support

- **Login issues?** → Check [this page](DEMO_CREDENTIALS.md)
- **Need real Supabase?** → See [START_HERE.md](START_HERE.md)
- **Want to add more demos?** → Edit `/src/lib/supabase.ts` line 10

Happy testing! 🎉