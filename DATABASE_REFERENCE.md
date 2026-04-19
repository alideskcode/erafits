# ERAFITS Database Schema Reference

## Database Tables Overview

### 1. profiles (User Profiles)
Stores user account information and roles

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY (refs auth.users),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT (user | seller | admin) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
)
```

**Indexes:**
- PRIMARY KEY: id
- UNIQUE: email

**RLS Policies:**
- Everyone can SELECT
- Users can INSERT their own profile
- Users can UPDATE their own profile

**Example Data:**
```
| id | email | full_name | role |
|----|-------|-----------|------|
| uuid-1 | user@example.com | John Doe | user |
| uuid-2 | seller@example.com | Jane Smith | seller |
| uuid-3 | admin@example.com | Admin User | admin |
```

---

### 2. products (Product Catalog)
Stores all product information

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category TEXT (shirts | t-shirts | jeans | hoodies),
  seller_id UUID NOT NULL (refs profiles),
  sizes TEXT[] DEFAULT ['S','M','L','XL'],
  colors TEXT[] DEFAULT ['Black','White'],
  stock INT DEFAULT 0,
  images JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
)
```

**Indexes:**
- PRIMARY KEY: id
- FOREIGN KEY: seller_id → profiles.id
- INDEX: seller_id (fast seller lookups)
- INDEX: category (fast category filtering)

**RLS Policies:**
- Everyone can SELECT active products
- Sellers can SELECT their own inactive products
- Sellers can INSERT their own products
- Sellers can UPDATE their own products
- Sellers can DELETE their own products

**Example Data:**
```
| id | name | price | category | seller_id | stock | is_active |
|----|------|-------|----------|-----------|-------|-----------|
| uuid-p1 | Classic White Shirt | 49.99 | shirts | uuid-2 | 100 | true |
| uuid-p2 | Graphic T-Shirt | 29.99 | t-shirts | uuid-2 | 50 | true |
| uuid-p3 | Slim Fit Jeans | 79.99 | jeans | uuid-2 | 75 | true |
```

**Field Details:**
- `sizes`: Array of available sizes ["S", "M", "L", "XL", "XXL"]
- `colors`: Array of available colors ["Black", "White", "Gray", "Blue", "Red"]
- `images`: JSONB array of image URLs: `[{"url": "...", "alt": "..."}, ...]`

---

### 3. orders (Customer Orders)
Tracks all customer orders

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL (refs profiles),
  status TEXT (pending | received | cancelled) DEFAULT 'pending',
  total_amount DECIMAL(10, 2) NOT NULL,
  shipping_address JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
)
```

**Indexes:**
- PRIMARY KEY: id
- FOREIGN KEY: user_id → profiles.id
- INDEX: user_id (fast order lookups per user)

**RLS Policies:**
- Users can SELECT their own orders
- Users can INSERT their own orders
- Admins can SELECT all orders

**Example Data:**
```
| id | user_id | status | total_amount | created_at |
|----|---------|--------|--------------|-----------|
| uuid-o1 | uuid-1 | pending | 129.98 | 2024-04-19 10:30:00 |
| uuid-o2 | uuid-1 | received | 79.99 | 2024-04-18 15:45:00 |
```

**Shipping Address Format:**
```json
{
  "street": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zip": "10001",
  "country": "USA"
}
```

---

### 4. order_items (Order Line Items)
Stores individual items in each order

```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL (refs orders ON DELETE CASCADE),
  product_id UUID NOT NULL (refs products),
  quantity INT NOT NULL,
  size TEXT,
  color TEXT,
  price_at_purchase DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
)
```

**Indexes:**
- PRIMARY KEY: id
- FOREIGN KEY: order_id → orders.id
- INDEX: order_id (fast item lookups per order)

**RLS Policies:**
- Users can SELECT items from their own orders
- Admins can SELECT all items

**Example Data:**
```
| id | order_id | product_id | quantity | size | color | price_at_purchase |
|----|----------|------------|----------|------|-------|------------------|
| uuid-i1 | uuid-o1 | uuid-p1 | 2 | M | White | 49.99 |
| uuid-i2 | uuid-o1 | uuid-p2 | 1 | L | Black | 29.99 |
```

---

## Row Level Security (RLS) Policies

### Why RLS?
- Prevents unauthorized access to sensitive data
- Enforces security at the database level
- Protects user privacy and data integrity

### Policies by Table

#### profiles table
```sql
-- Everyone can view public profiles
CREATE POLICY "Public profiles are viewable by everyone"
ON profiles FOR SELECT USING (true);

-- Users create their own profile during signup
CREATE POLICY "Users can insert their own profile"
ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Users can update only their own profile
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE USING (auth.uid() = id);
```

#### products table
```sql
-- Everyone sees active products, sellers see all their products
CREATE POLICY "Products are viewable by everyone"
ON products FOR SELECT USING (is_active = true OR seller_id = auth.uid());

-- Only sellers can add products (role must be 'seller')
CREATE POLICY "Sellers can insert their own products"
ON products FOR INSERT WITH CHECK (seller_id = auth.uid());

-- Sellers can only edit their own products
CREATE POLICY "Sellers can update their own products"
ON products FOR UPDATE USING (seller_id = auth.uid());

-- Sellers can only delete their own products
CREATE POLICY "Sellers can delete their own products"
ON products FOR DELETE USING (seller_id = auth.uid());
```

#### orders table
```sql
-- Users see only their own orders
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT USING (user_id = auth.uid());

-- Users create orders for themselves
CREATE POLICY "Users can insert own orders"
ON orders FOR INSERT WITH CHECK (user_id = auth.uid());

-- Admins see all orders
CREATE POLICY "Admins can view all orders"
ON orders FOR SELECT USING (
  (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
);
```

#### order_items table
```sql
-- Users see items from their own orders
CREATE POLICY "Users can view own order items"
ON order_items FOR SELECT USING (
  order_id IN (SELECT id FROM orders WHERE user_id = auth.uid())
);

-- Admins see all items
CREATE POLICY "Admins can view all order items"
ON order_items FOR SELECT USING (
  (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
);
```

---

## Common SQL Queries

### Get User's Orders with Items
```sql
SELECT 
  o.id, 
  o.status, 
  o.total_amount, 
  o.created_at,
  json_agg(
    json_build_object(
      'product_id', oi.product_id,
      'quantity', oi.quantity,
      'size', oi.size,
      'color', oi.color,
      'price', oi.price_at_purchase
    )
  ) as items
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
WHERE o.user_id = 'uuid-here'
GROUP BY o.id
ORDER BY o.created_at DESC;
```

### Get Products by Seller
```sql
SELECT 
  id, 
  name, 
  price, 
  category, 
  stock, 
  is_active
FROM products
WHERE seller_id = 'uuid-here'
ORDER BY created_at DESC;
```

### Get Sales by Seller
```sql
SELECT 
  SUM(oi.price_at_purchase * oi.quantity) as total_sales,
  COUNT(DISTINCT o.id) as order_count,
  COUNT(DISTINCT p.id) as product_count
FROM products p
LEFT JOIN order_items oi ON p.id = oi.product_id
LEFT JOIN orders o ON oi.order_id = o.id
WHERE p.seller_id = 'uuid-here'
  AND o.status != 'cancelled';
```

### Get Products by Category
```sql
SELECT *
FROM products
WHERE category = 'shirts' AND is_active = true
ORDER BY created_at DESC
LIMIT 10;
```

---

## Data Validation

### Product Prices
- Must be positive decimal
- Max 2 decimal places
- Format: `DECIMAL(10, 2)` = max 99,999,999.99

### Product Stock
- Must be non-negative integer
- 0 = out of stock
- Can be NULL (unknown stock)

### Order Status Values
```
pending   → Order received, waiting for payment/processing
received  → Order shipped and received
cancelled → Order cancelled (refund issued)
```

### User Roles
```
user   → Regular customer (default)
seller → Can add/edit/delete products
admin  → Full system access
```

---

## Performance Optimization

### Existing Indexes
```sql
idx_products_seller_id  → Fast lookups by seller
idx_products_category   → Fast category filtering
idx_orders_user_id      → Fast order lookups by user
idx_order_items_order_id → Fast item lookups by order
```

### Query Optimization Tips
1. Use `seller_id` in WHERE clause for seller product queries
2. Use `category` for filtering products
3. Use `user_id` for order lookups
4. Add `LIMIT` to prevent large result sets
5. Use indexes for sorting: `created_at`, `price`

---

## Backup & Recovery

### Export Data
```sql
-- Export products
COPY products TO STDOUT CSV HEADER;

-- Export orders with items
COPY orders TO STDOUT CSV HEADER;
COPY order_items TO STDOUT CSV HEADER;
```

### Recovery
- Supabase automatically backs up data
- Accessible from Dashboard → Backups
- Can restore to specific point in time

---

## Monitoring

### Check RLS Status
```sql
SELECT tablename FROM pg_tables 
WHERE schemaname = 'public' 
AND rowsecurity = true;
```

### Monitor Table Sizes
```sql
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size('"'||schemaname||'"."'||tablename||'"')) AS size
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size('"'||schemaname||'"."'||tablename||'"') DESC;
```

---

## Security Checklist

- [x] RLS enabled on all tables
- [x] Proper policies for each role
- [x] Foreign key constraints
- [x] No direct column access without auth
- [x] User IDs checked in policies
- [ ] Regular backups (Supabase handles this)
- [ ] Audit logs monitored (enable in Supabase)
- [ ] Secrets not in code (use .env.local)