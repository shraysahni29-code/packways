import { NextResponse } from "next/server";
import {
  isValidTrackingFormat,
  normalizeTrackingNumber,
  SAMPLE_TRACKING_NUMBER,
} from "@/lib/tracking-data";
import { getShipmentByTrackingNumber } from "@/lib/tracking-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("number") ?? searchParams.get("id") ?? "";

  if (!raw.trim()) {
    return NextResponse.json(
      { error: "Tracking number is required." },
      { status: 400 }
    );
  }

  const normalized = normalizeTrackingNumber(raw);

  if (!isValidTrackingFormat(normalized)) {
    return NextResponse.json(
      {
        error:
          "Invalid tracking format. Use a Packways ID like PW-2024-78432.",
      },
      { status: 400 }
    );
  }

  const shipment = await getShipmentByTrackingNumber(normalized);

  if (!shipment) {
    return NextResponse.json(
      { error: "Shipment not found." },
      { status: 404 }
    );
  }

  return NextResponse.json(shipment);
}

export async function POST() {
  const shipment = await getShipmentByTrackingNumber(SAMPLE_TRACKING_NUMBER);
  return NextResponse.json({
    ok: true,
    sample: SAMPLE_TRACKING_NUMBER,
    shipment,
  });
}
