import type { ShipmentTracking } from "@/lib/tracking-data";
import {
  lookupShipment,
  normalizeTrackingNumber,
  isValidTrackingFormat,
} from "@/lib/tracking-data";
import { getSeedShipments } from "@/lib/tracking-seed";
import { getDb, isMongoConfigured } from "@/lib/mongodb";

const COLLECTION = "shipments";

let seeded = false;

async function ensureSeeded() {
  const db = await getDb();
  if (!db || seeded) return;

  const collection = db.collection(COLLECTION);
  const count = await collection.countDocuments();
  if (count === 0) {
    const seeds = getSeedShipments();
    await collection.insertMany(
      seeds.map((shipment) => ({
        ...shipment,
        createdAt: new Date(),
        updatedAt: new Date(),
      }))
    );
  }
  seeded = true;
}

export async function getShipmentByTrackingNumber(
  input: string
): Promise<ShipmentTracking | null> {
  const normalized = normalizeTrackingNumber(input);
  if (!isValidTrackingFormat(normalized)) return null;

  if (isMongoConfigured()) {
    try {
      await ensureSeeded();
      const db = await getDb();
      if (db) {
        const doc = await db.collection(COLLECTION).findOne({
          trackingNumber: normalized,
        });
        if (doc) {
          const { _id, createdAt, updatedAt, ...shipment } = doc;
          void _id;
          void createdAt;
          void updatedAt;
          return shipment as ShipmentTracking;
        }
      }
    } catch (error) {
      console.error("MongoDB tracking lookup failed:", error);
    }
  }

  return lookupShipment(normalized);
}
