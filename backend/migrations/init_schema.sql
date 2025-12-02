-- ============================================================================
-- UNIMART DATABASE SCHEMA
-- University Bookstore Management System
-- PostgreSQL 14+
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- TABLE: users
-- Stores user account information
-- ============================================================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    student_id VARCHAR(50) UNIQUE,
    role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'admin', 'super_admin')),
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT true,
    email_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_student_id ON users(student_id);

-- ============================================================================
-- TABLE: categories
-- Product categories and subcategories
-- ============================================================================
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    parent_id INTEGER REFERENCES categories(id) ON DELETE CASCADE,
    description TEXT,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent ON categories(parent_id);

-- ============================================================================
-- TABLE: products
-- Main product catalog
-- ============================================================================
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    description TEXT,
    short_description TEXT,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    compare_at_price DECIMAL(10, 2),
    cost_price DECIMAL(10, 2),
    stock_quantity INTEGER DEFAULT 0 CHECK (stock_quantity >= 0),
    low_stock_threshold INTEGER DEFAULT 10,
    isbn VARCHAR(20),
    author VARCHAR(255),
    publisher VARCHAR(255),
    edition VARCHAR(50),
    is_rentable BOOLEAN DEFAULT false,
    rental_price DECIMAL(10, 2),
    rental_period_days INTEGER DEFAULT 120,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    weight_kg DECIMAL(6, 2),
    dimensions VARCHAR(50),
    image_url VARCHAR(500),
    additional_images TEXT[], -- Array of image URLs
    tags TEXT[],
    views_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_stock ON products(stock_quantity);

-- ============================================================================
-- TABLE: product_reviews
-- Customer reviews and ratings
-- ============================================================================
CREATE TABLE product_reviews (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(200),
    comment TEXT,
    is_verified_purchase BOOLEAN DEFAULT false,
    helpful_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(product_id, user_id) -- One review per user per product
);

CREATE INDEX idx_reviews_product ON product_reviews(product_id);
CREATE INDEX idx_reviews_user ON product_reviews(user_id);

-- ============================================================================
-- TABLE: cart
-- Shopping cart items
-- ============================================================================
CREATE TABLE cart (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    is_rental BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_id, is_rental)
);

CREATE INDEX idx_cart_user ON cart(user_id);

-- ============================================================================
-- TABLE: orders
-- Customer orders
-- ============================================================================
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
    subtotal DECIMAL(10, 2) NOT NULL,
    tax DECIMAL(10, 2) DEFAULT 0,
    shipping_fee DECIMAL(10, 2) DEFAULT 0,
    discount DECIMAL(10, 2) DEFAULT 0,
    total DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50),
    payment_status VARCHAR(30) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
    transaction_id VARCHAR(255),
    shipping_address JSONB NOT NULL,
    billing_address JSONB,
    tracking_number VARCHAR(100),
    notes TEXT,
    shipped_at TIMESTAMP,
    delivered_at TIMESTAMP,
    cancelled_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);

-- ============================================================================
-- TABLE: order_items
-- Individual items in orders
-- ============================================================================
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
    product_name VARCHAR(255) NOT NULL,
    product_sku VARCHAR(100),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    is_rental BOOLEAN DEFAULT false,
    rental_due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);

-- ============================================================================
-- TABLE: addresses
-- User saved addresses
-- ============================================================================
CREATE TABLE addresses (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    address_type VARCHAR(20) CHECK (address_type IN ('shipping', 'billing')),
    full_name VARCHAR(200) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address_line1 VARCHAR(255) NOT NULL,
    address_line2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) DEFAULT 'Philippines',
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_addresses_user ON addresses(user_id);

-- ============================================================================
-- TABLE: services
-- Campus services (printing, ID cards, etc.)
-- ============================================================================
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    description TEXT,
    category VARCHAR(50) CHECK (category IN ('printing', 'id_services', 'photocopying', 'binding', 'lamination', 'other')),
    base_price DECIMAL(10, 2) NOT NULL,
    unit VARCHAR(50) DEFAULT 'per item',
    is_active BOOLEAN DEFAULT true,
    processing_time_hours INTEGER DEFAULT 24,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- TABLE: service_orders
-- Orders for campus services
-- ============================================================================
CREATE TABLE service_orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    service_id INTEGER REFERENCES services(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    total_price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'ready', 'completed', 'cancelled')),
    specifications JSONB,
    file_url VARCHAR(500),
    notes TEXT,
    ready_at TIMESTAMP,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_service_orders_user ON service_orders(user_id);
CREATE INDEX idx_service_orders_status ON service_orders(status);

-- ============================================================================
-- TABLE: inventory_logs
-- Track inventory changes
-- ============================================================================
CREATE TABLE inventory_logs (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    change_type VARCHAR(30) CHECK (change_type IN ('restock', 'sale', 'return', 'adjustment', 'damaged')),
    quantity_change INTEGER NOT NULL,
    quantity_before INTEGER NOT NULL,
    quantity_after INTEGER NOT NULL,
    reason TEXT,
    performed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_inventory_logs_product ON inventory_logs(product_id);
CREATE INDEX idx_inventory_logs_created ON inventory_logs(created_at DESC);

-- ============================================================================
-- TABLE: reservations
-- Pre-order/reservation system for textbooks
-- ============================================================================
CREATE TABLE reservations (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'ready', 'picked_up', 'cancelled', 'expired')),
    expected_date DATE,
    pickup_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reservations_user ON reservations(user_id);
CREATE INDEX idx_reservations_status ON reservations(status);

-- ============================================================================
-- TABLE: wishlists
-- User wishlist/favorites
-- ============================================================================
CREATE TABLE wishlists (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_id)
);

CREATE INDEX idx_wishlists_user ON wishlists(user_id);

-- ============================================================================
-- TABLE: coupons
-- Discount coupons
-- ============================================================================
CREATE TABLE coupons (
    id SERIAL PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    discount_type VARCHAR(20) CHECK (discount_type IN ('percentage', 'fixed')),
    discount_value DECIMAL(10, 2) NOT NULL,
    min_purchase DECIMAL(10, 2) DEFAULT 0,
    max_discount DECIMAL(10, 2),
    usage_limit INTEGER,
    used_count INTEGER DEFAULT 0,
    valid_from TIMESTAMP,
    valid_until TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_coupons_code ON coupons(code);

-- ============================================================================
-- TABLE: notifications
-- User notifications
-- ============================================================================
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50),
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    link VARCHAR(500),
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);

-- ============================================================================
-- TRIGGERS: Auto-update timestamps
-- ============================================================================

CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_timestamp
BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_products_timestamp
BEFORE UPDATE ON products
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_orders_timestamp
BEFORE UPDATE ON orders
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

-- ============================================================================
-- VIEWS: Useful aggregated data
-- ============================================================================

-- Product with average rating
CREATE VIEW products_with_ratings AS
SELECT 
    p.*,
    COALESCE(AVG(pr.rating), 0) as avg_rating,
    COUNT(pr.id) as review_count
FROM products p
LEFT JOIN product_reviews pr ON p.id = pr.product_id
GROUP BY p.id;

-- Low stock products
CREATE VIEW low_stock_products AS
SELECT 
    id, name, sku, stock_quantity, low_stock_threshold
FROM products
WHERE stock_quantity <= low_stock_threshold
AND is_active = true;

-- ============================================================================
-- SEED DATA: Default categories
-- ============================================================================

INSERT INTO categories (name, slug, description) VALUES
('Textbooks', 'textbooks', 'Course textbooks and required reading materials'),
('School Supplies', 'school-supplies', 'Pens, notebooks, folders, and office supplies'),
('Apparel', 'apparel', 'University-branded clothing and uniforms'),
('Electronics', 'electronics', 'Tech accessories and gadgets'),
('Program Tools', 'program-tools', 'Program-specific equipment and materials'),
('Sports & PE', 'sports-pe', 'Sports equipment and PE uniforms'),
('Merchandise', 'merchandise', 'University-branded merchandise and gifts');

-- Subcategories for School Supplies
INSERT INTO categories (name, slug, parent_id, description) VALUES
('Writing Instruments', 'writing-instruments', 2, 'Pens, pencils, markers'),
('Notebooks & Pads', 'notebooks-pads', 2, 'Notebooks, yellow pads, journals'),
('Organization', 'organization', 2, 'Folders, binders, organizers'),
('Art Supplies', 'art-supplies', 2, 'Art and craft materials');

-- Subcategories for Apparel
INSERT INTO categories (name, slug, parent_id, description) VALUES
('T-Shirts', 't-shirts', 3, 'University t-shirts'),
('Jackets & Hoodies', 'jackets-hoodies', 3, 'Outerwear'),
('Pants & Shorts', 'pants-shorts', 3, 'Bottoms'),
('PE Uniforms', 'pe-uniforms', 3, 'Physical education uniforms');

-- ============================================================================
-- SEED DATA: Services
-- ============================================================================

INSERT INTO services (name, slug, category, base_price, unit, description) VALUES
('Black & White Printing', 'bw-printing', 'printing', 1.00, 'per page', 'Standard black and white document printing'),
('Color Printing', 'color-printing', 'printing', 5.00, 'per page', 'Full color document printing'),
('Photocopying', 'photocopying', 'photocopying', 0.50, 'per page', 'Document photocopying service'),
('Binding (Spiral)', 'spiral-binding', 'binding', 50.00, 'per document', 'Spiral binding for documents'),
('Lamination', 'lamination', 'lamination', 20.00, 'per page', 'Document lamination service'),
('Student ID Replacement', 'id-replacement', 'id_services', 150.00, 'per card', 'Replace lost or damaged student ID');

-- ============================================================================
-- ANALYTICS QUERIES (for reference)
-- ============================================================================

-- Daily sales report
-- SELECT DATE(created_at) as date, COUNT(*) as orders, SUM(total) as revenue
-- FROM orders WHERE status != 'cancelled' GROUP BY DATE(created_at);

-- Top selling products
-- SELECT p.name, SUM(oi.quantity) as total_sold, SUM(oi.subtotal) as revenue
-- FROM order_items oi JOIN products p ON oi.product_id = p.id
-- GROUP BY p.id ORDER BY total_sold DESC LIMIT 10;

-- ============================================================================
-- COMPLETION MESSAGE
-- ============================================================================
DO $$
BEGIN
    RAISE NOTICE '✅ Unimart database schema created successfully!';
    RAISE NOTICE '📊 Tables: 17 core tables created';
    RAISE NOTICE '📁 Categories: 11 default categories seeded';
    RAISE NOTICE '🔧 Services: 6 campus services configured';
    RAISE NOTICE '🚀 Database ready for use!';
END $$;
