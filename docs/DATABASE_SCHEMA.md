# 📊 DATABASE SCHEMA DOCUMENTATION

## Overview
Complete database schema for Unimart University Bookstore system using PostgreSQL 14+.

---

## 🗂️ Entity Relationship Diagram (ERD)

### Core Entities

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│    USERS    │◄───┐    │   PRODUCTS   │         │ CATEGORIES  │
└─────────────┘    │    └──────────────┘         └─────────────┘
       │           │            │                        │
       │           │            │                        │
       ▼           │            ▼                        │
┌─────────────┐   │    ┌──────────────┐                 │
│    CART     │   │    │   REVIEWS    │                 │
└─────────────┘   │    └──────────────┘                 │
                  │                                      │
                  │    ┌──────────────┐◄────────────────┘
                  └────│    ORDERS    │
                       └──────────────┘
                              │
                              ▼
                       ┌──────────────┐
                       │ ORDER_ITEMS  │
                       └──────────────┘
```

---

## 📋 Table Definitions

### 1. **users**
Stores user account information for authentication and profile management.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique user identifier |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User email address |
| password_hash | VARCHAR(255) | NOT NULL | Bcrypt hashed password |
| first_name | VARCHAR(100) | NOT NULL | User's first name |
| last_name | VARCHAR(100) | NOT NULL | User's last name |
| student_id | VARCHAR(50) | UNIQUE | University student ID |
| role | VARCHAR(20) | DEFAULT 'student' | User role (student, admin, super_admin) |
| phone | VARCHAR(20) | | Contact phone number |
| is_active | BOOLEAN | DEFAULT true | Account status |
| email_verified | BOOLEAN | DEFAULT false | Email verification status |
| created_at | TIMESTAMP | DEFAULT NOW() | Account creation date |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |

**Indexes:**
- `idx_users_email` on email
- `idx_users_student_id` on student_id

---

### 2. **categories**
Product categorization with hierarchical support.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Category identifier |
| name | VARCHAR(100) | NOT NULL | Category name |
| slug | VARCHAR(100) | UNIQUE, NOT NULL | URL-friendly name |
| parent_id | INTEGER | FK → categories(id) | Parent category (for subcategories) |
| description | TEXT | | Category description |
| image_url | VARCHAR(500) | | Category image |
| is_active | BOOLEAN | DEFAULT true | Active status |
| sort_order | INTEGER | DEFAULT 0 | Display order |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |

**Indexes:**
- `idx_categories_slug` on slug
- `idx_categories_parent` on parent_id

**Sample Data:**
- Textbooks
- School Supplies → Writing Instruments, Notebooks, Organization
- Apparel → T-Shirts, Jackets, PE Uniforms
- Electronics
- Program Tools
- Sports & PE
- Merchandise

---

### 3. **products**
Complete product catalog with inventory tracking.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Product identifier |
| name | VARCHAR(255) | NOT NULL | Product name |
| slug | VARCHAR(255) | UNIQUE, NOT NULL | URL-friendly name |
| sku | VARCHAR(100) | UNIQUE, NOT NULL | Stock keeping unit |
| category_id | INTEGER | FK → categories(id) | Product category |
| description | TEXT | | Full description |
| short_description | TEXT | | Brief description |
| price | DECIMAL(10,2) | NOT NULL, >= 0 | Selling price |
| compare_at_price | DECIMAL(10,2) | | Original price (for discounts) |
| cost_price | DECIMAL(10,2) | | Cost to acquire |
| stock_quantity | INTEGER | DEFAULT 0, >= 0 | Available stock |
| low_stock_threshold | INTEGER | DEFAULT 10 | Alert threshold |
| isbn | VARCHAR(20) | | Book ISBN (for textbooks) |
| author | VARCHAR(255) | | Book author |
| publisher | VARCHAR(255) | | Publisher name |
| edition | VARCHAR(50) | | Book edition |
| is_rentable | BOOLEAN | DEFAULT false | Can be rented |
| rental_price | DECIMAL(10,2) | | Rental price per semester |
| rental_period_days | INTEGER | DEFAULT 120 | Rental duration |
| is_featured | BOOLEAN | DEFAULT false | Featured product |
| is_active | BOOLEAN | DEFAULT true | Active status |
| weight_kg | DECIMAL(6,2) | | Product weight |
| dimensions | VARCHAR(50) | | LxWxH dimensions |
| image_url | VARCHAR(500) | | Primary image |
| additional_images | TEXT[] | | Additional images array |
| tags | TEXT[] | | Search tags array |
| views_count | INTEGER | DEFAULT 0 | Product views |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation date |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update |

**Indexes:**
- `idx_products_slug` on slug
- `idx_products_sku` on sku
- `idx_products_category` on category_id
- `idx_products_price` on price
- `idx_products_stock` on stock_quantity

---

### 4. **product_reviews**
Customer product reviews and ratings.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Review identifier |
| product_id | INTEGER | FK → products(id) | Reviewed product |
| user_id | INTEGER | FK → users(id) | Reviewer |
| rating | INTEGER | 1-5, NOT NULL | Star rating |
| title | VARCHAR(200) | | Review title |
| comment | TEXT | | Review content |
| is_verified_purchase | BOOLEAN | DEFAULT false | Verified buyer |
| helpful_count | INTEGER | DEFAULT 0 | Helpful votes |
| created_at | TIMESTAMP | DEFAULT NOW() | Review date |

**Unique Constraint:** (product_id, user_id) - One review per user per product

---

### 5. **cart**
Shopping cart items for authenticated users.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Cart item ID |
| user_id | INTEGER | FK → users(id) | Cart owner |
| product_id | INTEGER | FK → products(id) | Product in cart |
| quantity | INTEGER | NOT NULL, > 0 | Item quantity |
| is_rental | BOOLEAN | DEFAULT false | Rental vs purchase |
| created_at | TIMESTAMP | DEFAULT NOW() | Added to cart |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last modified |

**Unique Constraint:** (user_id, product_id, is_rental)

---

### 6. **orders**
Customer orders with status tracking.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Order identifier |
| order_number | VARCHAR(50) | UNIQUE, NOT NULL | Human-readable order # |
| user_id | INTEGER | FK → users(id) | Customer |
| status | VARCHAR(30) | DEFAULT 'pending' | Order status |
| subtotal | DECIMAL(10,2) | NOT NULL | Items subtotal |
| tax | DECIMAL(10,2) | DEFAULT 0 | Tax amount (12% VAT) |
| shipping_fee | DECIMAL(10,2) | DEFAULT 0 | Shipping cost |
| discount | DECIMAL(10,2) | DEFAULT 0 | Discount applied |
| total | DECIMAL(10,2) | NOT NULL | Final total |
| payment_method | VARCHAR(50) | | Payment method used |
| payment_status | VARCHAR(30) | DEFAULT 'pending' | Payment status |
| transaction_id | VARCHAR(255) | | Payment gateway transaction ID |
| shipping_address | JSONB | NOT NULL | Shipping details (JSON) |
| billing_address | JSONB | | Billing details (JSON) |
| tracking_number | VARCHAR(100) | | Shipment tracking |
| notes | TEXT | | Order notes |
| shipped_at | TIMESTAMP | | Shipping timestamp |
| delivered_at | TIMESTAMP | | Delivery timestamp |
| cancelled_at | TIMESTAMP | | Cancellation timestamp |
| created_at | TIMESTAMP | DEFAULT NOW() | Order creation |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update |

**Status Values:**
- `pending` - Order placed, awaiting processing
- `processing` - Being prepared
- `shipped` - In transit
- `delivered` - Completed
- `cancelled` - Cancelled by user/admin
- `refunded` - Payment refunded

**Indexes:**
- `idx_orders_number` on order_number
- `idx_orders_user` on user_id
- `idx_orders_status` on status
- `idx_orders_created` on created_at DESC

---

### 7. **order_items**
Individual line items within orders.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Item identifier |
| order_id | INTEGER | FK → orders(id) | Parent order |
| product_id | INTEGER | FK → products(id) | Product ordered |
| product_name | VARCHAR(255) | NOT NULL | Product name snapshot |
| product_sku | VARCHAR(100) | | SKU snapshot |
| quantity | INTEGER | NOT NULL, > 0 | Quantity ordered |
| price | DECIMAL(10,2) | NOT NULL | Price per unit |
| subtotal | DECIMAL(10,2) | NOT NULL | Line item total |
| is_rental | BOOLEAN | DEFAULT false | Rental item |
| rental_due_date | DATE | | Rental return date |
| created_at | TIMESTAMP | DEFAULT NOW() | Item added |

---

### 8. **addresses**
Saved user addresses for quick checkout.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Address ID |
| user_id | INTEGER | FK → users(id) | Address owner |
| address_type | VARCHAR(20) | shipping/billing | Address type |
| full_name | VARCHAR(200) | NOT NULL | Recipient name |
| phone | VARCHAR(20) | NOT NULL | Contact phone |
| address_line1 | VARCHAR(255) | NOT NULL | Street address |
| address_line2 | VARCHAR(255) | | Apartment/Unit |
| city | VARCHAR(100) | NOT NULL | City |
| state | VARCHAR(100) | NOT NULL | State/Province |
| postal_code | VARCHAR(20) | NOT NULL | ZIP/Postal code |
| country | VARCHAR(100) | DEFAULT 'Philippines' | Country |
| is_default | BOOLEAN | DEFAULT false | Default address |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation date |

---

### 9. **services**
Campus services (printing, ID cards, etc.)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Service ID |
| name | VARCHAR(200) | NOT NULL | Service name |
| slug | VARCHAR(200) | UNIQUE, NOT NULL | URL slug |
| description | TEXT | | Service description |
| category | VARCHAR(50) | | Service category |
| base_price | DECIMAL(10,2) | NOT NULL | Base price |
| unit | VARCHAR(50) | DEFAULT 'per item' | Pricing unit |
| is_active | BOOLEAN | DEFAULT true | Active status |
| processing_time_hours | INTEGER | DEFAULT 24 | Service time |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation date |

**Categories:** printing, id_services, photocopying, binding, lamination, other

---

### 10. **inventory_logs**
Audit trail for inventory changes.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Log ID |
| product_id | INTEGER | FK → products(id) | Product changed |
| change_type | VARCHAR(30) | NOT NULL | Type of change |
| quantity_change | INTEGER | NOT NULL | Quantity changed (+/-) |
| quantity_before | INTEGER | NOT NULL | Stock before |
| quantity_after | INTEGER | NOT NULL | Stock after |
| reason | TEXT | | Change reason |
| performed_by | INTEGER | FK → users(id) | User who made change |
| created_at | TIMESTAMP | DEFAULT NOW() | Log timestamp |

**Change Types:** restock, sale, return, adjustment, damaged

---

## 🔗 Relationships

### One-to-Many
- `users` → `cart` (one user, many cart items)
- `users` → `orders` (one user, many orders)
- `users` → `product_reviews` (one user, many reviews)
- `products` → `cart` (one product in many carts)
- `products` → `order_items` (one product in many orders)
- `products` → `product_reviews` (one product, many reviews)
- `categories` → `products` (one category, many products)
- `orders` → `order_items` (one order, many items)

### Self-Referencing
- `categories` → `categories` (parent-child hierarchy)

---

## 📈 Views

### products_with_ratings
Denormalized view combining products with average ratings.

```sql
SELECT 
    p.*,
    COALESCE(AVG(pr.rating), 0) as avg_rating,
    COUNT(pr.id) as review_count
FROM products p
LEFT JOIN product_reviews pr ON p.id = pr.product_id
GROUP BY p.id;
```

### low_stock_products
Quick access to products needing restock.

```sql
SELECT 
    id, name, sku, stock_quantity, low_stock_threshold
FROM products
WHERE stock_quantity <= low_stock_threshold
AND is_active = true;
```

---

## 🔄 Triggers

### update_timestamp()
Automatically updates `updated_at` field on row modification.

Applied to:
- users
- products
- orders

---

## 📊 Sample Analytics Queries

### Daily Sales Report
```sql
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_orders,
    SUM(total) as revenue
FROM orders 
WHERE status != 'cancelled'
GROUP BY DATE(created_at);
```

### Top Selling Products
```sql
SELECT 
    p.name,
    SUM(oi.quantity) as total_sold,
    SUM(oi.subtotal) as revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.id
GROUP BY p.id
ORDER BY total_sold DESC
LIMIT 10;
```

### User Purchase History
```sql
SELECT 
    u.email,
    COUNT(o.id) as total_orders,
    SUM(o.total) as lifetime_value
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.status != 'cancelled'
GROUP BY u.id;
```

---

## 🔐 Security Considerations

1. **Password Storage**: Passwords are hashed using bcrypt with 10 rounds
2. **SQL Injection Prevention**: All queries use parameterized statements
3. **Data Validation**: CHECK constraints on critical fields (prices > 0, quantities > 0)
4. **Audit Trail**: inventory_logs table tracks all stock changes
5. **Soft Deletes**: Products use `is_active` flag instead of hard deletes
6. **Foreign Key Constraints**: Maintain referential integrity

---

## 📦 Installation

```bash
# Create database
createdb unimart_db

# Run migration
psql -U postgres -d unimart_db -f backend/migrations/init_schema.sql
```

---

**Schema Version:** 1.0.0  
**Last Updated:** December 2024  
**Database:** PostgreSQL 14+
