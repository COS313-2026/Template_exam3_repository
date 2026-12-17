# COS 313: Exam 3 Polyglot Workspace

**Course:** COS 313: Database Systems (Fall 2026, Bethel University)  
**Assessment:** Exam 3 — Hybrid Data Systems, Application Integration & Data Ethics  
**Environment:** GitHub Codespaces (PostgreSQL + MongoDB 7.0 + Python 3 / `psycopg2`)

---

## Exam Files & Permitted References

* **Part 1 — Theory Exam (45 Points):** [`EXAM_3_THEORY.md`](EXAM_3_THEORY.md)
* **Part 2 — Practical Exam (55 Points):** [`EXAM_3_PRACTICAL.md`](EXAM_3_PRACTICAL.md)
* **Permitted Reference Materials:**
  * [`EXAM_3_DATA_DICTIONARY.md`](EXAM_3_DATA_DICTIONARY.md) — Schema & document definitions
  * [`EXAM_3_SYNTAX_REFERENCE.md`](EXAM_3_SYNTAX_REFERENCE.md) — Official 1-page abstract syntax reference
* **Part 2 Starter Files:**
  * [`exam3_mongo.mongodb.js`](exam3_mongo.mongodb.js) — Task 1 (MongoDB Querying & Schema Governance)
  * [`exam3_sql.sql`](exam3_sql.sql) — Task 2A (PostgreSQL Stored Procedure & Audit Trigger)
  * [`exam3_app.py`](exam3_app.py) — Task 2B (Safe Python Reporting & Procedure Execution)

*(Reminder: Accessing past semester repositories, labs, homework, weekly cheat sheets, external notes, AI assistants, or web search is strictly prohibited during the exam.)*

---

## Pre-Exam Database Setup (Safe to Re-Run)

Once your Codespace terminal is ready, initialize both **NovaMart Retail & Fulfillment** exam databases:

```bash
mongosh exam3_nosql < seed_exam3_mongo.js
psql -h localhost -U admin -d sports_db -f novamart_db.sql
```

*(If you already launched this Codespace before exam day, run `git pull` first to download the exam files.)*

---

## Output Capture & Submission Commands

When finished with Part 2, capture clean execution outputs from your Codespaces terminal before uploading to Moodle:

```bash
# Task 1 (MongoDB)
mongosh exam3_nosql < seed_exam3_mongo.js
mongosh --quiet exam3_nosql --file exam3_mongo.mongodb.js > exam3_mongo_output.txt 2>&1

# Task 2 (PostgreSQL + Python)
psql -h localhost -U admin -d sports_db -f novamart_db.sql
psql -h localhost -U admin -d sports_db -a -f exam3_sql.sql > exam3_sql_output.txt 2>&1
python exam3_app.py > exam3_app_output.txt 2>&1
```

Upload to Moodle:
1. Part 1 Theory answers (`EXAM_3_THEORY.md` or Moodle submission per instructor directions)
2. Part 2 Solution files: `exam3_mongo.mongodb.js`, `exam3_sql.sql`, `exam3_app.py`
3. Part 2 Output logs: `exam3_mongo_output.txt`, `exam3_sql_output.txt`, `exam3_app_output.txt`
