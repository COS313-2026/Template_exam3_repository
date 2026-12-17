-- ==========================================
-- STUDENT NAME: [Name]
-- STUDENT ID: [ID]
-- ==========================================
-- Exam 3 — Task 2A: PostgreSQL Stored Procedure & Automated Audit Trigger
-- Database: sports_db (NovaMart Schema)

-- --------------------------------------------------------------------------
-- PART 2A (STEP 1): Automated Inventory Audit Trigger (8 Points)
-- 1. Create trigger function fn_log_stock_change() that inserts a row into
--    inventory_audit_log (product_id, old_stock, new_stock, stock_delta)
--    whenever an UPDATE on products actually changes stock_qty.
-- 2. Safely drop any existing trg_products_stock_audit trigger, then bind
--    trg_products_stock_audit so it fires automatically after each updated row
--    in products.
-- --------------------------------------------------------------------------

-- TODO: Write your fn_log_stock_change() and trg_products_stock_audit definitions below:




-- --------------------------------------------------------------------------
-- PART 2A (STEP 2): Inventory Restock Stored Procedure (8 Points)
-- Create stored procedure sp_restock_product(p_product_id INT, p_add_qty INT)
-- in LANGUAGE plpgsql:
--   - If p_add_qty <= 0, raise an exception with a clear error message.
--   - Otherwise, add p_add_qty to stock_qty in products for p_product_id.
-- --------------------------------------------------------------------------

-- TODO: Write your sp_restock_product(...) definition below:
