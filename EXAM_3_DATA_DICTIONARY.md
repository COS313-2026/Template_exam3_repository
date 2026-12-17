# Exam 3 Data Dictionary — NovaMart Retail & Fulfillment

This reference describes the NovaMart Retail & Fulfillment database schemas and document fields used on **Exam 3**.

---

## 1. MongoDB Database: `exam3_nosql`

### Collection: `shipment_tracking_logs`
Stores parcel routing and hub scan histories for NovaMart orders.

| Field Path | BSON Type | Description / Allowed Values |
| :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto-generated MongoDB primary identifier |
| `shipment_id` | `int` | Unique integer shipment identifier (e.g., `5001`–`5012`) |
| `order_id` | `int` | Reference to the originating NovaMart order |
| `carrier` | `string` | Shipping carrier (`"FedEx"`, `"UPS"`, `"USPS"`, `"DHL"`) |
| `delivery_status` | `string` | Current status (`"Pending"`, `"In Transit"`, `"Delivered"`, `"Delayed"`) |
| `package_count` | `int` | Number of boxes in the shipment (whole integer >= 1) |
| `warehouse_zone` | `string` | Origin fulfillment zone (e.g., `"Midwest-A"`, `"East-B"`) *(Note: 2 legacy documents do not yet have this field)* |
| `destination` | `object` | Embedded delivery address object: `{ city: string, state: string }` |
| `scan_events` | `array` | Ordered list of embedded hub scan objects |
| `scan_events[].hub` | `string` | Sorting facility city name (e.g., `"Chicago"`, `"Minneapolis"`, `"Dallas"`) |
| `scan_events[].status` | `string` | Scan status recorded at that hub (e.g., `"Arrived"`, `"In Transit"`, `"Delayed"`, `"Delivered"`) |
| `scan_events[].scanned_at` | `string` | ISO timestamp of the scan event |

---

## 2. PostgreSQL Database: `sports_db` (NovaMart Schema)

### Table: `customers`
| Column | Data Type | Constraints / Description |
| :--- | :--- | :--- |
| `customer_id` | `SERIAL` | `PRIMARY KEY` |
| `full_name` | `VARCHAR(100)` | `NOT NULL` |
| `email` | `VARCHAR(120)` | `NOT NULL UNIQUE` |
| `loyalty_tier` | `VARCHAR(20)` | `NOT NULL` (`'Standard'`, `'Silver'`, `'Gold'`) |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` |

### Table: `products`
| Column | Data Type | Constraints / Description |
| :--- | :--- | :--- |
| `product_id` | `SERIAL` | `PRIMARY KEY` |
| `sku` | `VARCHAR(20)` | `NOT NULL UNIQUE` |
| `product_name` | `VARCHAR(100)` | `NOT NULL` |
| `category` | `VARCHAR(40)` | `NOT NULL` (`'Electronics'`, `'Home'`, `'Outdoors'`) |
| `unit_price` | `NUMERIC(8,2)` | `NOT NULL CHECK (unit_price > 0)` |
| `stock_qty` | `INT` | `NOT NULL CHECK (stock_qty >= 0)` |

### Table: `orders`
| Column | Data Type | Constraints / Description |
| :--- | :--- | :--- |
| `order_id` | `SERIAL` | `PRIMARY KEY` |
| `customer_id` | `INT` | `NOT NULL REFERENCES customers(customer_id)` |
| `product_id` | `INT` | `NOT NULL REFERENCES products(product_id)` |
| `quantity` | `INT` | `NOT NULL CHECK (quantity > 0)` |
| `order_total` | `NUMERIC(10,2)` | `NOT NULL CHECK (order_total > 0)` |
| `order_date` | `DATE` | `NOT NULL` |

### Table: `inventory_audit_log`
Initially empty (`0` rows) at start of exam; stores stock-change audit history.

| Column | Data Type | Constraints / Description |
| :--- | :--- | :--- |
| `audit_id` | `SERIAL` | `PRIMARY KEY` |
| `product_id` | `INT` | `NOT NULL REFERENCES products(product_id)` |
| `old_stock` | `INT` | `NOT NULL` |
| `new_stock` | `INT` | `NOT NULL` |
| `stock_delta` | `INT` | `NOT NULL` (`new_stock - old_stock`) |
| `changed_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` |
