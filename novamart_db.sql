-- ============================================================================
-- Exam 3 Seed Script: NovaMart Retail & Fulfillment (PostgreSQL)
-- Idempotent teardown and creation inside sports_db (zero Youth Sports overlap)
-- ============================================================================

DROP TABLE IF EXISTS inventory_audit_log CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS customers CASCADE;

DROP FUNCTION IF EXISTS fn_log_stock_change();
DROP PROCEDURE IF EXISTS sp_restock_product(INT, INT);

CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    loyalty_tier VARCHAR(20) NOT NULL CHECK (loyalty_tier IN ('Standard', 'Silver', 'Gold')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    product_id SERIAL PRIMARY KEY,
    sku VARCHAR(20) NOT NULL UNIQUE,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(40) NOT NULL CHECK (category IN ('Electronics', 'Home', 'Outdoors')),
    unit_price NUMERIC(8,2) NOT NULL CHECK (unit_price > 0),
    stock_qty INT NOT NULL CHECK (stock_qty >= 0)
);

CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL REFERENCES customers(customer_id),
    product_id INT NOT NULL REFERENCES products(product_id),
    quantity INT NOT NULL CHECK (quantity > 0),
    order_total NUMERIC(10,2) NOT NULL CHECK (order_total > 0),
    order_date DATE NOT NULL
);

CREATE TABLE inventory_audit_log (
    audit_id SERIAL PRIMARY KEY,
    product_id INT NOT NULL REFERENCES products(product_id),
    old_stock INT NOT NULL,
    new_stock INT NOT NULL,
    stock_delta INT NOT NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed 6 Customers
INSERT INTO customers (full_name, email, loyalty_tier) VALUES
    ('Elena Rostova',    'elena.rostova@example.com',    'Gold'),
    ('Marcus Bennett',   'marcus.bennett@example.com',   'Silver'),
    ('Priya Nair',       'priya.nair@example.com',       'Gold'),
    ('Devon Brooks',     'devon.brooks@example.com',     'Standard'),
    ('Hannah Lindqvist', 'hannah.lindqvist@example.com', 'Standard'),
    ('Carlos Mendez',    'carlos.mendez@example.com',    'Silver');

-- Seed 8 Products
INSERT INTO products (sku, product_name, category, unit_price, stock_qty) VALUES
    ('EL-101', 'Noise-Canceling Headphones', 'Electronics', 199.99, 25),
    ('EL-102', 'USB-C Docking Station',      'Electronics',  89.50, 40),
    ('EL-103', 'Mechanical Keyboard',        'Electronics', 129.00, 15),
    ('EL-104', '4K Conference Webcam',       'Electronics', 149.00, 18),
    ('HM-201', 'Ceramic Pour-Over Kettle',   'Home',         54.00, 30),
    ('HM-202', 'Smart Air Purifier',         'Home',        179.00, 12),
    ('OD-301', 'Insulated Trail Bottle',     'Outdoors',     34.50, 60),
    ('OD-302', 'Ultralight Camp Lantern',    'Outdoors',     49.99, 22);

-- Seed 10 Orders
INSERT INTO orders (customer_id, product_id, quantity, order_total, order_date) VALUES
    (1, 1, 2, 399.98, '2026-11-10'),
    (2, 1, 1, 199.99, '2026-11-12'),
    (3, 2, 3, 268.50, '2026-11-14'),
    (4, 3, 1, 129.00, '2026-11-15'),
    (1, 3, 2, 258.00, '2026-11-18'),
    (5, 5, 2, 108.00, '2026-11-20'),
    (6, 5, 1,  54.00, '2026-11-21'),
    (2, 6, 1, 179.00, '2026-11-22'),
    (3, 7, 4, 138.00, '2026-11-25'),
    (6, 2, 1,  89.50, '2026-11-28');

-- Quick Verification Summary
SELECT
    (SELECT COUNT(*) FROM customers) AS customers_count,
    (SELECT COUNT(*) FROM products) AS products_count,
    (SELECT COUNT(*) FROM orders) AS orders_count,
    (SELECT COUNT(*) FROM inventory_audit_log) AS audit_log_count;
