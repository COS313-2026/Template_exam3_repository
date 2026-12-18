# Exam 3: Part 1 — Theory, Architecture & Data Ethics

**Course:** COS 313: Database Systems (Fall 2026, Bethel University)  
**Time Allotted:** 30–35 Minutes  
**Format:** Written Response File *(complete in Codespaces or submit via Moodle; permitted materials: provided Exam 3 reference docs only — no past labs/repos, external notes, AI tools, or web search)*  
**Total Points:** 45 Points (5 Questions × 9 Points)  
**Instructions:** Type your answers clearly and concisely in the designated spaces below each question. Plain English is encouraged—focus on clear reasoning rather than long essays. Save your changes when finished.

---

```text
STUDENT NAME: [Crecencio Yennie]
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
     PostgreSQL (Relational) - PostgreSQL is designed to handle ACID-compliant transactions across multiple tables. Atomicity guarantees that all four database updates succeed together or, if one fails, the entire transaction is rolled back, maintaining data integrity.
     
   - **Feature B:**
      MongoDB (Document) - MongoDB uses a flexible document schema that allows products to have different attributes without requiring a predefined table structure. Product specifications can be stored as nested documents and retrieved together in a single query.
     
2. **Embed vs. Reference:**
   - **5–10 In-Store Services:**
      Embed. The list is small, bounded, and directly related to the store profile. Embedding allows the application to retreive the store information and its services together without additional queries.
     
   - **50,000+ Daily Foot-Traffic Sensor Logs:**
     Reference. The sensor logs are continuously growing and could eventually exceed MongoDB's document size limit if embedded. Storing them in a separate collection with a reference to the store ID allows the logs to grow independently.
     
3. **Object-Relational Impedance Mismatch:**
   Object-Relational Impedance Mismatch occurs because object-oriented programming languages represent data using objects and nested relationships, while relational databases store data in tables, rows, and columns. This creates extra work for developers because they must write additional mapping logic or use an Object-Relational Mapping tool to translate between the two structures. 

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
     Consistent enforcement: Database-level validation enforces the same rules across all three applications, regardless of which programming language or client is being used. Python validation would not prevent the returns-desk scanner or customer portal from inserting invalid documents.
   Protection against developer errors: Database-level validation prevents malformed documents from being stored even if a developer forgets to implement validation checks or introduces a bug into the application code.
   
2. **Rollout Settings:**
   - **Scenario 1 (`validationLevel`):**
     moderate. Moderate validation enforces schema requirements on all new inserts and updates to existing valid documents to be updated without requiring them to immediately meet the new schema requirements.
     
   - **Scenario 2 (`validationAction`):**
     warn. The warn setting allows documents that fail validation to be written to the database while recording validation failures in the database server log. This allows engineering to investigate malformed documents without interrupting live operations.
     
3. **Integrity Guarantee `$jsonSchema` Cannot Enforce:**
   Referential integrity (foreign key constraints). MongoDB's $jsonSchema cannot independently guarantee that a referenced ID exists in another collection, whereas PostgreSQL can enforce this relationship through foreign key constraints. 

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
   Network latency: Each individual UPDATE requires a network round trip. With 50,000 updates and a 5 ms connection, the script would spend over 4 minutes on network latency alone. 
   Unnecessary resource consumption: Fetching all 50,000 rows into Python consumes application memory and network bandwidth. PostgreSQL must also process 50,0000 individual UPDATE statements instead of executing one efficient, set-based operation. 
   
2. **Stored Procedure vs. User-Defined Function:**
   Stored Procedure. PostgreSQL stored procedures can manage transactions intentionally using COMMIT and ROLLBACK when invoked through an eligible CALL statement. User-defined functions cannot independently commit or rollback transactions, making a stored procedure necessary for committing progress every 10,000 rows. 
   
3. **Database Trigger vs. Application-Level Audit Insert:**
   A database trigger automatically executes whenever stock_qty changes and can capture the exact before-and-after values using OLD.stock_qty and NEW.stock_qty.
   a) Partial-failure safety: The inventory update and audit insertion occur within the same transaction. If either operation fails, both are rolled back. This eliminates the possibility of a committed inventory change without its corresponding audit record due to a Python process crashing between statements. 
   b) Other database access paths: A trigger executes regardless of which application performs the update. For example, if a database administrator manually updates inventory through a SQL terminal, the trigger still creates the audit record. 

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
     WHERE loyalty_tier = '' OR 'a'='a';
     
   - **Rows Returned:**
     All rows in the customers table are returned because 'a'='a' always evaluates to TRUE, regardless of the customer's loyalty tier.
     
   - **Security Vulnerability Name:**
     SQL Injection (SQLi)
2. **Safe Rewrite & Why It Works:**
```python
# Rewrite query and cur.execute(...) safely here:
query = "SELECT full_name, email FROM customers WHERE loyalty_tier = %s;"
cur.execute(query, (user_input,))
```
   - **Explanation:**
     Parameterized queries separate the SQL statement from the user-supplied value. Psycopg2 safely handles the input as a literal data value rather than executable SQL code, preventing the user from manipulating the query's intended logic.
3. **Why the Update Disappeared & ACID Property Protected:**
     By default, psycopg2 operates with autocommit disabled. Because the connection was closed before conn.commit() was called, PostgreSQL rolled back the uncommitted transaction.
     This protects Atomicity, which guarantees that a transaction is either fully committed or has no permanent effect on the database. 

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
  Data consists of recorded facts or observations, such as a customer's lifetime spending. Passing schema and constraint checks only confirms that the data follows the database's structural rules, not that the conclusions drawn from it are true.
   Knowledge, understood as justified true belief, requires a belief to be true and supported by sufficient justification. The model's 93% accuracy does not establish knowledge about the customer honesty because lifetime spending is not reliable evidence of honesty.
   Understanding requires recognizing the relationships and reasons behind the data. The model fails to understand that customers may spend less because they are new shoppers or have financial limitations rather than because they are dishonest.
   
2. **Smooth Consistency vs. Real-World Truth:**
   Coherentism evaluates beliefs based on how consistently they fit within a larger system of beliefs. However, internal consistency does not necessarily guarantee that those beliefs correspond to reality.
   NovaMart's model can produce consistent predictions based on customer spending while relying on the flawed assumption that higher spending indicates greater honesty. Even if the model accurately predicts its chosen proxy label, that does not mean it accurately identifies honest customers.
   
3. **Two Intellectual Virtues & One Concrete Guardrail:**
   - **Virtue 1:**
      Intellectual Humility: As an engineer, I must recognize the limitations of the data and acknowledge that a 93% accuracy rate does not mean we have successfully measured customer honesty.
     
   - **Virtue 2:**
      Intellectual Courage: I must be willing to challenge the assumptions made by developers and management, even if doing so delays deployment or creates disagreement within the engineering team.
     
   - **Concrete Guardrail:**
      I would require human review before denying a legitimate refund request based on the model's prediction. Lifetime spending should not be sufficient grounds for denying a refund. This would help prevent customers form being unfairly penalized based on their financial circumstances and ensure that refund decisions are supported by relevant evidence rather than an unreliable assumption.
