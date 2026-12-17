# Exam 3: Part 2 — Practical Hybrid Data Engineering Assessment

**Course:** COS 313: Database Systems (Fall 2026, Bethel University)  
**Time Allotted:** 40–45 Minutes  
**Total Points:** 55 Points (Task 1: 25 Points | Task 2: 30 Points)  
**Databases:** MongoDB (`exam3_nosql`) and PostgreSQL (`sports_db`)  
**Permitted Materials:**
- `EXAM_3_DATA_DICTIONARY.md` (Schema & document definitions)
- `EXAM_3_SYNTAX_REFERENCE.md` (1-page official abstract syntax reference)

**Strictly Prohibited:**
- Accessing your personal semester repository (`Youth Sports Project`), past labs, past homework, or weekly cheat sheets.
- Generative AI assistants, web search, external notes, or communication with peers.

---

## Pre-Exam Setup (2 Minutes)

Run both safe-to-re-run seed commands in your Codespaces terminal to initialize the **NovaMart Retail & Fulfillment** exam datasets:

```bash
mongosh exam3_nosql < seed_exam3_mongo.js
psql -h localhost -U admin -d sports_db -f novamart_db.sql
```

Confirm both databases initialized cleanly (**12 documents** in `exam3_nosql.shipment_tracking_logs`; **6 customers, 8 products, 10 orders, and 0 audit log rows** in PostgreSQL) before editing your starter files.

---

## Task 1: MongoDB Document Querying & Schema Governance (25 Points | ~18–20 Min)

**Starter File:** `exam3_mongo.mongodb.js` *(make sure your Name and Student ID are filled in at the top)*

NovaMart's fulfillment team stores parcel scan histories in `exam3_nosql.shipment_tracking_logs`. Complete both parts inside `exam3_mongo.mongodb.js`:

### Part 1A: Multi-Condition Nested Array Audit (10 Points)
Operations needs to locate shipments that experienced a delay specifically at the **Chicago** sorting hub.
1. Query `shipment_tracking_logs` to retrieve only shipments where a **single scan object** inside the `scan_events` array has **both** `hub` equal to `"Chicago"` **and** `status` equal to `"Delayed"`.
   *(Note: A shipment that passed through `"Chicago"` with a different status and was `"Delayed"` at a different hub must NOT be included.)*
2. Display **only** the following fields in the output (suppress `_id`):
   - `shipment_id`
   - `carrier`
   - `delivery_status`
   - `destination.city`
   - `package_count`
3. Sort the results in **descending order** by `package_count`, and return at most the top **5** matching documents.

### Part 1B: Production Schema Governance & Validation Test (15 Points)
Two legacy shipments in `shipment_tracking_logs` are missing the newly mandated `warehouse_zone` field, and leadership wants to lock down all future writes without breaking routine updates to existing legacy records.
1. Attach a JSON Schema validator to the existing `shipment_tracking_logs` collection enforcing all of the following rules:
   - The root document must be an object requiring: `carrier`, `delivery_status`, `package_count`, `warehouse_zone`, and `scan_events`.
   - `carrier`: string restricted strictly to `"FedEx"`, `"UPS"`, `"USPS"`, or `"DHL"`.
   - `delivery_status`: string restricted strictly to `"Pending"`, `"In Transit"`, `"Delivered"`, or `"Delayed"`.
   - `package_count`: integer (`int`) with a minimum value of `1`.
   - `warehouse_zone`: string (`string`).
   - `scan_events`: array of embedded objects where each object requires both `hub` (`string`) and `status` (`string`).
   - Configure the collection's operational governance settings so that:
     - New inserts and updates to already-valid documents are validated, while updates to existing invalid legacy documents remain permitted.
     - Any violating write is rejected by the database engine rather than merely logged.
2. **Validation Proof (Negative Test):** Inside the provided `try { ... } catch (e)` block in `exam3_mongo.mongodb.js`, attempt to insert one invalid shipment document (`shipment_id: 9999`) with `package_count: 0` and an unsupported `carrier: "DroneExpress"` so the `catch` block prints the error code and message confirming the database engine blocked the write. *(You may include valid values for the remaining required fields or submit a minimal document—either will trigger validation rejection.)*
3. **Legacy Update Proof:** Update `delivery_status` to `"Delivered"` on legacy shipment `shipment_id: 5011` (which lacks `warehouse_zone`) and display that updated document using `printjson(...)` to confirm legacy operations remain unblocked.

---

## Task 2: PostgreSQL Server-Side Logic & Safe Python Integration (30 Points | ~22–25 Min)

**Starter Files:** `exam3_sql.sql` and `exam3_app.py` *(complete your Name and Student ID headers in both files)*

NovaMart manages its relational catalog and orders in PostgreSQL (`customers`, `products`, `orders`, `inventory_audit_log`).

### Part 2A: Stored Procedure & Automated Audit Trigger (`exam3_sql.sql` — 16 Points)
Write clean, safely re-runnable PL/pgSQL definitions in `exam3_sql.sql`:
1. **Automated Inventory Audit Trigger (8 Points):**
   - Create a trigger function named **`fn_log_stock_change()`** and attach it to the `products` table so that **after any update to each row** in `products` that actually changes `stock_qty` (`OLD.stock_qty` differs from `NEW.stock_qty`), PostgreSQL automatically inserts a row into `inventory_audit_log` capturing:
     - `product_id` (`NEW.product_id`)
     - `old_stock` (`OLD.stock_qty`)
     - `new_stock` (`NEW.stock_qty`)
     - `stock_delta` (`NEW.stock_qty - OLD.stock_qty`)
   - Name the trigger **`trg_products_stock_audit`**. Safely drop any existing trigger of the same name before creating it so your script can be re-executed cleanly.
2. **Inventory Restock Stored Procedure (8 Points):**
   - Create a stored procedure named **`sp_restock_product(p_product_id INT, p_add_qty INT)`** in `LANGUAGE plpgsql`:
     - First, check if `p_add_qty <= 0`; if so, raise an exception with a clear error message (e.g., `'Restock quantity must be greater than zero'`).
     - Otherwise, increase `stock_qty` in `products` by `p_add_qty` for the row matching `p_product_id`.

*(Execute `psql -h localhost -U admin -d sports_db -f exam3_sql.sql` to load both objects into PostgreSQL before running Part 2B.)*

### Part 2B: Safe Python Reporting & Procedure Execution (`exam3_app.py` — 14 Points)
The starter file `exam3_app.py` already provides the PostgreSQL connection helper (`get_connection()`) and a `try / except / finally` wrapper. Complete the two functions marked `# TODO`:

1. **`get_category_sales_report(conn, category_name)` (8 Points):**
   - Write a **safe** SQL query using `psycopg2` placeholder syntax to produce a sales summary for all products in `products` matching `category_name`.
   - **Exact Required Output Columns (in this exact order):**
     - `product_id` (from `products`)
     - `product_name` (from `products`)
     - `stock_qty` (from `products`)
     - `total_units_sold` (total `quantity` ordered from `orders`)
     - `total_revenue` (total `order_total` collected from `orders`)
   - **Integrity Rules:**
     - Every product in the requested `category` must appear in the report, **even if it has never been ordered** in `orders`.
     - Products with zero orders must display `0` for `total_units_sold` and `0.00` for `total_revenue` (never `NULL`).
     - Return rows ordered ascending by `product_id`.
   - *(Reminder: Stick EXACTLY to the Required Output Columns. Adding unrequested columns or missing commas will result in point deductions!)*
2. **`run_restock_and_verify(conn, product_id, add_qty)` (6 Points):**
   - Invoke your PostgreSQL stored procedure `sp_restock_product` safely with parameterized arguments for `(product_id, add_qty)` and permanently save the transaction.
   - Then query and return a tuple `(product_row, audit_rows)`:
     - `product_row`: the updated `(product_id, product_name, stock_qty)` row from `products`, and
     - `audit_rows`: all rows currently in `inventory_audit_log` selecting `(audit_id, product_id, old_stock, new_stock, stock_delta)` ordered ascending by `audit_id` (proving your automated trigger fired).
   - *(Do not catch `psycopg2.Error` inside `run_restock_and_verify`—the provided `main()` function catches and rolls back the negative test automatically.)*

---

## Submission Protocol

1. Verify your Name and Student ID appear in `exam3_mongo.mongodb.js`, `exam3_sql.sql`, and `exam3_app.py`.
2. Capture all live execution outputs cleanly from your Codespaces terminal:
   ```bash
   mongosh exam3_nosql < seed_exam3_mongo.js
   mongosh --quiet exam3_nosql --file exam3_mongo.mongodb.js > exam3_mongo_output.txt 2>&1

   psql -h localhost -U admin -d sports_db -f novamart_db.sql
   psql -h localhost -U admin -d sports_db -a -f exam3_sql.sql > exam3_sql_output.txt 2>&1
   python exam3_app.py > exam3_app_output.txt 2>&1
   ```
3. Inspect your three output files to verify clean execution without unexpected syntax errors.
4. Upload your 3 solution files (`exam3_mongo.mongodb.js`, `exam3_sql.sql`, `exam3_app.py`) and 3 output logs (`exam3_mongo_output.txt`, `exam3_sql_output.txt`, `exam3_app_output.txt`) to Moodle.
