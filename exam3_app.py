# ==========================================
# STUDENT NAME: [Name]
# STUDENT ID: [ID]
# ==========================================
# Exam 3 — Task 2B: Safe Python Reporting & Stored Procedure Execution
# Database: sports_db (NovaMart Schema)

import psycopg2


def get_connection():
    """Pre-configured PostgreSQL connection helper (do not modify)."""
    return psycopg2.connect(
        host="localhost",
        port=5432,
        dbname="sports_db",
        user="admin",
        password="LeaguePassword2026",
    )


def get_category_sales_report(conn, category_name):
    """
    Task 2B (Part 1 — 8 Points):
    Return a list of tuples with EXACT columns in this order:
      (product_id, product_name, stock_qty, total_units_sold, total_revenue)

    Requirements:
      - Filter products safely by category_name using psycopg2 placeholders.
      - Include ALL products in that category, even if they have 0 orders.
      - Replace NULL totals with 0 (units) and 0.00 (revenue).
      - Order results ascending by product_id.
    """
    # TODO: Write your safe parameterized query and return cur.fetchall()
    return []


def run_restock_and_verify(conn, product_id, add_qty):
    """
    Task 2B (Part 2 — 6 Points):
    1. Call sp_restock_product(product_id, add_qty) using psycopg2 placeholders
       and commit the transaction.
    2. Query and return a tuple (product_row, audit_rows):
       - product_row: single tuple (product_id, product_name, stock_qty) for product_id
       - audit_rows: all rows from inventory_audit_log ordered ascending by audit_id
         selecting (audit_id, product_id, old_stock, new_stock, stock_delta)
    Note: Do not catch psycopg2.Error inside this function; let the error pass up to main().
    """
    # TODO: Invoke sp_restock_product, commit, and return (product_row, audit_rows)
    return (None, [])


def main():
    conn = get_connection()
    try:
        print("=== TEST 1: ELECTRONICS CATEGORY SALES REPORT ===")
        electronics_rows = get_category_sales_report(conn, "Electronics")
        for row in electronics_rows:
            print(row)

        print("\n=== TEST 2: UNTRUSTED INPUT TEST ===")
        probe_rows = get_category_sales_report(conn, "' OR '1'='1")
        print(f"Untrusted input test returned {len(probe_rows)} row(s).")

        print("\n=== TEST 3: VALID RESTOCK (+10 UNITS ON PRODUCT 3) ===")
        product_row, audit_rows = run_restock_and_verify(conn, 3, 10)
        print("Updated Product:", product_row)
        print("Audit Log Entries:")
        for log in audit_rows:
            print(" ", log)

        print("\n=== TEST 4: INVALID RESTOCK (-5 UNITS) ===")
        try:
            run_restock_and_verify(conn, 3, -5)
            print("Negative restock succeeded unexpectedly.")
        except psycopg2.Error as err:
            conn.rollback()
            print("Database rejected invalid restock:", str(err).strip().splitlines()[0])

        print("\n=== TEST 5: POST-ROLLBACK CONNECTION HEALTH CHECK ===")
        with conn.cursor() as cur:
            cur.execute("SELECT product_id, stock_qty FROM products WHERE product_id = 3;")
            print("Product 3 stock after rollback:", cur.fetchone())
    finally:
        conn.close()


if __name__ == "__main__":
    main()
