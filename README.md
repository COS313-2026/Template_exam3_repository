# COS 313: Exam 3 Polyglot Workspace

**Course:** COS 313: Database Systems (Fall 2026, Bethel University)  
**Assessment:** Exam 3 — Hybrid Data Systems, Application Integration & Data Ethics  
**Environment:** GitHub Codespaces (PostgreSQL + MongoDB 7.0 + Python 3 / `psycopg2`)

---

## Pre-Exam Environment Health Check

Once your Codespace finishes building and your terminal prompt appears, run these three quick commands to verify all exam tools are operational:

```bash
# 1. Verify PostgreSQL
psql -h localhost -U admin -d sports_db -c "SELECT 1 AS postgres_ready;"

# 2. Verify MongoDB
mongosh exam3_nosql --quiet --eval "print('mongo_ready:', db.runCommand({ ping: 1 }).ok);"

# 3. Verify Python + psycopg2
python -c "import psycopg2; print('psycopg2_ready:', psycopg2.__version__)"
```

---

## Pre-Exam Warmup & Reference Materials

1. **Permitted Reference Material** *(included here so you can preview it ahead of time)*:
   - [`EXAM_3_SYNTAX_REFERENCE.md`](EXAM_3_SYNTAX_REFERENCE.md) — Official 1-page abstract syntax reference
2. **Exam-Day Release:**
   - The **Exam 3 Data Dictionary**, exam prompts, seed scripts, and starter files will be added to this repository on exam day.
   - Once your three health checks above succeed, your Codespace is ready for Exam 3!
   - *(Reminder: During the exam, accessing past semester repos, labs, homework, weekly cheat sheets, external notes, AI tools, or web search is strictly prohibited.)*
