# Exam 3 Official Syntax Reference (Abstract Grammar Only)

*Official Exam 3 Reference Sheet. Contains abstract syntax templates only.*

---

## 1. MongoDB (`mongosh` / `.mongodb.js`)

```javascript
// Switch active database
db = db.getSiblingDB("database_name");

// Querying, Projections, Sorting & Limiting
// Note: When running via `mongosh --file`, wrap results in printjson(...)!
const docs = db.collection_name.find(
    { /* filter criteria */ },
    { _id: 0 | 1, field_a: 1, "nested_obj.sub_field": 1 }
).sort({ sort_field: 1 | -1 }).limit(N).toArray();
printjson(docs);

// Retrieving a Single Document & Updating a Document
const doc = db.collection_name.findOne({ key_field: val });
db.collection_name.updateOne({ key_field: val }, { $set: { target_field: new_val } });
```

**Common MongoDB Query Operators:**
- Comparison: `$gt`, `$gte`, `$lt`, `$lte`, `$ne`
- Set & Array Operators: `$in`, `$nin`, `$all`, `$size`, `$elemMatch`

```javascript
// Schema Validation on an Existing Collection (collMod)
db.runCommand({
    collMod: "collection_name",
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["field_a", "field_b"],
            properties: {
                field_a: {
                    bsonType: "string" | "int" | "double" | "bool",
                    enum: [...],
                    minimum: N,
                    maximum: N,
                    minLength: N
                },
                field_b: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["sub_field"],
                        properties: { sub_field: { bsonType: "string" } }
                    }
                }
            }
        }
    },
    validationLevel: "strict" | "moderate",
    validationAction: "error" | "warn"
});

// Catching an Expected Error in a Script
try {
    db.collection_name.insertOne({ /* document */ });
} catch (e) {
    print("Error:", e.code, e.message);
}
```

---

## 2. PostgreSQL Queries, Stored Procedures & Triggers (PL/pgSQL)

```sql
-- Standard Query Structure
SELECT alias1.col1, AGG_FUNC(alias2.col2) AS alias_name
FROM table1 alias1
[INNER | LEFT | RIGHT] JOIN table2 alias2 ON alias1.pk_col = alias2.fk_col
[WHERE filter_condition]
[GROUP BY alias1.col1, ...]
[HAVING group_condition]
[ORDER BY sort_col [ASC | DESC]];
```

**Essential SQL Functions:** `COALESCE(expr, fallback_val)`, `COUNT(*)`, `SUM(col)`, `AVG(col)`, `ROUND(expr, digits)`

**PL/pgSQL Control Flow & Records:**
- Conditionals: `IF <condition> THEN ... [ELSIF ... THEN ...] [ELSE ...] END IF;`
- Messages / Errors: `RAISE {NOTICE | WARNING | EXCEPTION} 'Message';`
- Comparisons: `=`, `<>`, `IS DISTINCT FROM` *(using `OLD` / `NEW` inside trigger functions)*

```sql
-- Stored Procedure Grammar
CREATE OR REPLACE PROCEDURE proc_name(p_arg1 DATA_TYPE, ...)
LANGUAGE plpgsql
AS $$
BEGIN
    -- <Procedural logic and INSERT/UPDATE/DELETE statements>
END;
$$;

-- Invoking a Stored Procedure
CALL proc_name(arg1, ...);

-- Trigger Function & Binding Grammar
CREATE OR REPLACE FUNCTION trigger_fn_name()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    -- <Trigger logic referencing OLD and NEW records>
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trigger_name ON table_name;
CREATE TRIGGER trigger_name
{BEFORE | AFTER} {INSERT | UPDATE | DELETE} ON table_name
FOR EACH {ROW | STATEMENT}
EXECUTE FUNCTION trigger_fn_name();
```

---

## 3. Python (`psycopg2`) Execution & Transactions

```python
with conn.cursor() as cur:
    # Execute a parameterized query or procedure call (pass parameters as a tuple)
    cur.execute(sql_statement, params_tuple)
    rows = cur.fetchall()       # or cur.fetchone()
conn.commit()                   # Persist transaction changes
```
