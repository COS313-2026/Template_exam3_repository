// ============================================================================
// Exam 3 Seed Script: NovaMart MongoDB (exam3_nosql.shipment_tracking_logs)
// Idempotent: drops and recreates the collection with 12 clean test documents.
// ============================================================================

db = db.getSiblingDB("exam3_nosql");
db.shipment_tracking_logs.drop();

db.shipment_tracking_logs.insertMany([
    {
        shipment_id: 5001,
        order_id: 1,
        carrier: "FedEx",
        delivery_status: "Delayed",
        package_count: 6,
        warehouse_zone: "Midwest-A",
        destination: { city: "Minneapolis", state: "MN" },
        scan_events: [
            { hub: "Indianapolis", status: "Arrived", scanned_at: "2026-12-01T08:15:00Z" },
            { hub: "Chicago", status: "Delayed", scanned_at: "2026-12-01T19:40:00Z" }
        ]
    },
    {
        shipment_id: 5002,
        order_id: 2,
        carrier: "UPS",
        delivery_status: "In Transit",
        package_count: 4,
        warehouse_zone: "Midwest-A",
        destination: { city: "Milwaukee", state: "WI" },
        scan_events: [
            { hub: "Chicago", status: "Delayed", scanned_at: "2026-12-02T06:20:00Z" },
            { hub: "Madison", status: "In Transit", scanned_at: "2026-12-02T15:10:00Z" }
        ]
    },
    {
        shipment_id: 5003,
        order_id: 3,
        carrier: "DHL",
        delivery_status: "Delayed",
        package_count: 9,
        warehouse_zone: "East-B",
        destination: { city: "St. Paul", state: "MN" },
        scan_events: [
            { hub: "Detroit", status: "In Transit", scanned_at: "2026-12-02T10:00:00Z" },
            { hub: "Chicago", status: "Delayed", scanned_at: "2026-12-02T22:05:00Z" }
        ]
    },
    {
        shipment_id: 5004,
        order_id: 4,
        carrier: "FedEx",
        delivery_status: "Delayed",
        package_count: 8,
        warehouse_zone: "Midwest-A",
        destination: { city: "Dallas", state: "TX" },
        scan_events: [
            { hub: "Chicago", status: "In Transit", scanned_at: "2026-12-03T07:00:00Z" },
            { hub: "Memphis", status: "Delayed", scanned_at: "2026-12-03T18:30:00Z" }
        ]
    },
    {
        shipment_id: 5005,
        order_id: 5,
        carrier: "UPS",
        delivery_status: "Delayed",
        package_count: 5,
        warehouse_zone: "South-C",
        destination: { city: "Denver", state: "CO" },
        scan_events: [
            { hub: "Chicago", status: "Arrived", scanned_at: "2026-12-03T09:15:00Z" },
            { hub: "Omaha", status: "Delayed", scanned_at: "2026-12-03T21:45:00Z" }
        ]
    },
    {
        shipment_id: 5006,
        order_id: 6,
        carrier: "USPS",
        delivery_status: "Delivered",
        package_count: 2,
        warehouse_zone: "West-D",
        destination: { city: "Seattle", state: "WA" },
        scan_events: [
            { hub: "Portland", status: "In Transit", scanned_at: "2026-12-01T11:00:00Z" },
            { hub: "Seattle", status: "Delivered", scanned_at: "2026-12-02T14:22:00Z" }
        ]
    },
    {
        shipment_id: 5007,
        order_id: 7,
        carrier: "FedEx",
        delivery_status: "Delivered",
        package_count: 3,
        warehouse_zone: "Midwest-A",
        destination: { city: "Duluth", state: "MN" },
        scan_events: [
            { hub: "Chicago", status: "In Transit", scanned_at: "2026-12-04T08:00:00Z" },
            { hub: "Minneapolis", status: "Delivered", scanned_at: "2026-12-05T13:15:00Z" }
        ]
    },
    {
        shipment_id: 5008,
        order_id: 8,
        carrier: "UPS",
        delivery_status: "Pending",
        package_count: 1,
        warehouse_zone: "East-B",
        destination: { city: "Boston", state: "MA" },
        scan_events: [
            { hub: "Newark", status: "Arrived", scanned_at: "2026-12-05T09:00:00Z" }
        ]
    },
    {
        shipment_id: 5009,
        order_id: 9,
        carrier: "DHL",
        delivery_status: "In Transit",
        package_count: 7,
        warehouse_zone: "South-C",
        destination: { city: "Atlanta", state: "GA" },
        scan_events: [
            { hub: "Nashville", status: "In Transit", scanned_at: "2026-12-05T16:40:00Z" }
        ]
    },
    {
        shipment_id: 5010,
        order_id: 10,
        carrier: "USPS",
        delivery_status: "Delivered",
        package_count: 2,
        warehouse_zone: "West-D",
        destination: { city: "Phoenix", state: "AZ" },
        scan_events: [
            { hub: "Los Angeles", status: "In Transit", scanned_at: "2026-12-04T12:00:00Z" },
            { hub: "Phoenix", status: "Delivered", scanned_at: "2026-12-06T10:05:00Z" }
        ]
    },
    {
        shipment_id: 5011,
        order_id: 9,
        carrier: "UPS",
        delivery_status: "In Transit",
        package_count: 3,
        destination: { city: "Fargo", state: "ND" },
        scan_events: [
            { hub: "Minneapolis", status: "In Transit", scanned_at: "2026-11-28T14:30:00Z" }
        ]
    },
    {
        shipment_id: 5012,
        order_id: 10,
        carrier: "FedEx",
        delivery_status: "In Transit",
        package_count: 2,
        destination: { city: "Des Moines", state: "IA" },
        scan_events: [
            { hub: "Kansas City", status: "In Transit", scanned_at: "2026-11-29T17:10:00Z" }
        ]
    }
]);

print("Seeded exam3_nosql.shipment_tracking_logs:", db.shipment_tracking_logs.countDocuments(), "documents.");
