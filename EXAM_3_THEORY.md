# Exam 3: Part 1 — Theory, Architecture & Data Ethics

**Course:** COS 313: Database Systems (Fall 2026, Bethel University)  
**Time Allotted:** 30–35 Minutes  
**Format:** Written Response File *(complete in Codespaces or submit via Moodle; permitted materials: provided Exam 3 reference docs only — no past labs/repos, external notes, AI tools, or web search)*  
**Total Points:** 45 Points (5 Questions × 9 Points)  
**Instructions:** Type your answers clearly and concisely in the designated spaces below each question. Plain English is encouraged—focus on clear reasoning rather than long essays. Save your changes when finished.

---

```text
STUDENT NAME: [Type Your Full Name]
STUDENT ID:   [Type Your Student ID]
```

---

### Question 1: Relational vs. Document Architecture (9 Points)

NovaMart Retail is designing two brand-new backend features:
- **Feature A (Order & Payment Ledger):** When a customer places an order, the system must record the payment, create order line items, deduct inventory across multiple warehouses, and update loyalty point totals—guaranteeing that either **all** four updates succeed together or **none** of them take effect.
- **Feature B (Flexible Product Spec Catalog):** NovaMart sells thousands of very different item types (laptops have CPU/RAM specs, jackets have fabric/care instructions, coffee beans have roast/origin notes), and each item's specifications need to be read together as a single nested structure.

**Tasks:**
1. **(4 Points)** Recommend either **PostgreSQL (Relational)** or **MongoDB (Document)** for **Feature A** and for **Feature B**. For each choice, give **one concrete architectural reason** why that database engine is genuinely built for that job.
2. **(3 Points)** Separately from Features A and B, suppose NovaMart stores its physical **retail store profiles** in a document database. Would you **embed** or **reference (keep in a separate collection)** the following two items? Briefly explain your reasoning for each:
   - A list of **5–10 in-store services** offered at that location (e.g., curbside pickup, returns desk, gift wrapping)
   - A stream of **50,000+ daily foot-traffic sensor logs** recorded at that store
3. **(2 Points)** In 1–2 sentences, explain the **Object-Relational Impedance Mismatch** and why it creates extra work for application developers.

**Your Answer:**
1. **Engine Recommendations:**
   - **Feature A:**
   - **Feature B:**
2. **Embed vs. Reference:**
   - **5–10 In-Store Services:**
   - **50,000+ Daily Foot-Traffic Sensor Logs:**
3. **Object-Relational Impedance Mismatch:**

---

### Question 2: NoSQL Schema Governance & Legacy Migration (9 Points)

For the past year, three different teams (the customer portal, the returns-desk scanner, and a nightly Python script) have been writing documents into NovaMart's unvalidated MongoDB collection `return_requests`. The collection now holds 100,000 existing documents—and roughly half of those older documents are missing a newly required field called `inspection_hub`.

**Tasks:**
1. **(3 Points)** A junior developer suggests skipping database-level validation and simply adding `if`-statement checks inside the Python web backend instead. Give **two concrete reasons** why enforcing rules directly inside the **database engine** is safer and more reliable than relying only on application code.
2. **(4 Points)** NovaMart wants to attach a `$jsonSchema` validator to `return_requests` via `collMod`. Answer both rollout scenarios:
   - **Scenario 1:** Engineering wants all **brand-new inserts** to be strictly validated, while still allowing returns staff to update `review_status` on the 50,000 legacy documents that lack `inspection_hub`. Should `validationLevel` be set to **`strict`** or **`moderate`**? Explain why.
   - **Scenario 2:** Before blocking any live traffic, engineering wants to observe which client apps are sending malformed documents by allowing writes to succeed while recording failures in the database server log for one week. Should `validationAction` be set to **`error`** or **`warn`**? Explain why.
3. **(2 Points)** Even with a well-designed `$jsonSchema` validator active, name **one** major relational data-integrity guarantee from PostgreSQL that MongoDB's `$jsonSchema` still **cannot** enforce on its own.

**Your Answer:**
1. **Database Engine vs. Application-Only Validation (Two Reasons):**
2. **Rollout Settings:**
   - **Scenario 1 (`validationLevel`):**
   - **Scenario 2 (`validationAction`):**
3. **Integrity Guarantee `$jsonSchema` Cannot Enforce:**

---

### Question 3: Business Logic Placement — Loops, Procedures, Functions & Triggers (9 Points)

A NovaMart analyst needs to apply a 5% price adjustment across 50,000 rows in the PostgreSQL `products` table and writes a Python script running on a laptop over a 5 ms network connection:

```python
rows = fetch_all_products(cur)  # fetches all 50,000 (product_id, unit_price) rows
for product_id, price in rows:
    new_price = round(price * 1.05, 2)
    run_single_row_update(cur, product_id, new_price)  # runs 1 UPDATE statement
conn.commit()
```

**Tasks:**
1. **(3 Points)** Identify **two** concrete production problems caused by running this row-by-row client loop instead of executing the update directly inside PostgreSQL.
2. **(3 Points)** NovaMart decides to move nightly batch maintenance into a custom server-side program in PostgreSQL that commits progress in checkpoints every 10,000 rows. Must this program be built as a **Stored Procedure** or a **User-Defined Function (UDF)**? Explain the key architectural difference that determines this choice.
3. **(3 Points)** Management also requires that *every* change to `products.stock_qty` must automatically capture the exact before-and-after values in `inventory_audit_log`. Explain why an automated **Database Trigger** is more reliable than having the Python app run a second `INSERT` statement. Be sure to address both **(a) partial-failure safety** (if the Python process crashes between statements) and **(b) updates reaching the database through other paths** (name at least one example).

**Your Answer:**
1. **Two Problems with the Client-Side Loop:**
2. **Stored Procedure vs. User-Defined Function:**
3. **Database Trigger vs. Application-Level Audit Insert:**

---

### Question 4: Application Security & Transaction Behavior (9 Points)

A NovaMart developer writes the following Python `psycopg2` snippet to let support staff look up customers by loyalty tier from a web search box (`user_input`):

```python
query = f"SELECT full_name, email FROM customers WHERE loyalty_tier = '{user_input}';"
cur.execute(query)
results = cur.fetchall()
```

**Tasks:**
1. **(3 Points)** Suppose someone enters the text `' OR 'a'='a` into the search box. Write out the exact SQL `WHERE` clause PostgreSQL receives, explain what rows it returns, and name this security vulnerability.
2. **(4 Points)** Rewrite the `query` and `cur.execute(...)` lines safely using PostgreSQL's standard `psycopg2` placeholder syntax, and explain in plain English *why* the database engine can no longer be tricked by that input.
3. **(2 Points)** Unrelated to the attack above: suppose a Python `psycopg2` script runs a valid `UPDATE` statement (with no errors), prints `"Update complete!"`, and immediately calls `conn.close()` without committing the transaction. When a teammate queries PostgreSQL a minute later, the change is gone. Explain **why** the change disappeared and which **ACID** property this default behavior protects.

**Your Answer:**
1. **Attack Analysis:**
   - **Exact SQL `WHERE` Clause Received:**
   - **Rows Returned:**
   - **Security Vulnerability Name:**
2. **Safe Rewrite & Why It Works:**
```python
# Rewrite query and cur.execute(...) safely here:

```
   - **Explanation:**
3. **Why the Update Disappeared & ACID Property Protected:**

---

### Question 5: Epistemology, Truth & the "Good Knower" (9 Points)

NovaMart builds an automated **"Trusted Customer" Instant-Refund Model** trained on 3 million PostgreSQL order records. Every table passed 100% of PostgreSQL schema and constraint checks, and the model achieves **93% overall accuracy** on historical data.

Because *"customer honesty"* is not a column in the database, developers trained the model using **total lifetime dollars spent** (`lifetime_spend_usd`) as a stand-in label for trustworthiness. Once deployed, brand-new shoppers and budget-conscious families who receive legitimately damaged packages are automatically flagged as "untrusted" and denied instant refunds.

**Tasks:**
1. **(3 Points)** Using concepts from epistemology (**Data**, **Justified True Belief / Knowledge**, and **Understanding**), explain why 100% schema-valid database rows and 93% accuracy still do **not** guarantee genuine **Knowledge** or **Understanding** about which customers are honest.
2. **(3 Points)** Why can a software model produce smooth, internally consistent predictions while still failing to match real-world truth? *(Connect your answer to either **Coherentism vs. reality** or the relevant items from our **four reliable data-gathering abilities**).*
3. **(3 Points)** Put yourself in the shoes of a **"good knower"** on NovaMart's engineering team before this system launches. Identify **two specific intellectual virtues** from Virtue Epistemology, briefly explain how each applies here, and describe **one concrete technical or policy guardrail** you would insist on before moving from *"Can we build it?"* to *"Should we deploy it?"*

**Your Answer:**
1. **Data vs. Knowledge & Understanding:**
2. **Smooth Consistency vs. Real-World Truth:**
3. **Two Intellectual Virtues & One Concrete Guardrail:**
   - **Virtue 1:**
   - **Virtue 2:**
   - **Concrete Guardrail:**
