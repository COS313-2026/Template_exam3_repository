// ==========================================
// STUDENT NAME: [Name]
// STUDENT ID: [ID]
// ==========================================
// Exam 3 — Task 1: MongoDB Document Querying & Schema Governance
// Database: exam3_nosql | Collection: shipment_tracking_logs
// NOTE: When running via `mongosh --file`, wrap results in printjson(...)
//       so every section prints cleanly to exam3_mongo_output.txt!

db = db.getSiblingDB("exam3_nosql");

// --------------------------------------------------------------------------
// PART 1A: Multi-Condition Nested Array Audit (10 Points)
// Find shipments where a SINGLE scan_events object has hub="Chicago" AND
// status="Delayed". Display ONLY shipment_id, carrier, delivery_status,
// destination.city, and package_count (suppress _id). Sort descending by
// package_count, limit to top 5.
// --------------------------------------------------------------------------
print("=== PART 1A: CHICAGO DELAYED SHIPMENTS ===");

// TODO: Replace [] with your query (remember to call .toArray() so printjson displays the documents):
const part1aResults = [];
printjson(part1aResults);


// --------------------------------------------------------------------------
// PART 1B (STEP 1): Production Schema Governance (15 Points total)
// Attach a document schema validator to shipment_tracking_logs enforcing the
// required fields (carrier, delivery_status, package_count, warehouse_zone,
// scan_events), data types, allowed values, minimum package_count, nested
// scan_events structure, and rollout settings specified in EXAM_3_PRACTICAL.md.
// --------------------------------------------------------------------------
print("\n=== PART 1B (STEP 1): APPLY SCHEMA VALIDATION ===");

// TODO: Replace {} with your collection-modification command:
const validationResult = {};
printjson(validationResult);


// --------------------------------------------------------------------------
// PART 1B (STEP 2): Validation Proof (Negative Test)
// Attempt to insert an invalid shipment (shipment_id: 9999, package_count: 0,
// carrier: "DroneExpress") inside the try block so the catch prints the error.
// --------------------------------------------------------------------------
print("\n=== PART 1B (STEP 2): NEGATIVE VALIDATION TEST ===");

try {
    // TODO: Write your invalid insert statement here:

} catch (e) {
    print("Validation Blocked Insert -> Code:", e.code, "| Message:", e.message);
}


// --------------------------------------------------------------------------
// PART 1B (STEP 3): Legacy Update Proof
// Update delivery_status to "Delivered" on legacy shipment_id: 5011
// (missing warehouse_zone) and display the updated document.
// --------------------------------------------------------------------------
print("\n=== PART 1B (STEP 3): LEGACY UPDATE PROOF ===");

// TODO: Update shipment_id 5011 first, then fetch the updated document into updatedLegacyDoc:
const updatedLegacyDoc = {};
printjson(updatedLegacyDoc);
