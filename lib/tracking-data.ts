export type TrackingStepStatus = "completed" | "active" | "pending";

export interface TrackingStep {
  label: string;
  status: TrackingStepStatus;
  detail?: string;
  timestamp?: string;
}

export interface ShipmentTracking {
  trackingNumber: string;
  title: string;
  origin: string;
  destination: string;
  steps: TrackingStep[];
  lastUpdated: string;
  eta: string;
  progress: number;
}

const STEP_LABELS = [
  "Order Confirmed",
  "Picked Up",
  "In Transit",
  "Customs Clearance",
  "Out for Delivery",
  "Delivered",
] as const;

const STEP_DETAILS: Record<string, string[]> = {
  "Order Confirmed": [
    "Order received and confirmed",
    "Production completed, awaiting pickup",
    "Booking confirmed with carrier",
  ],
  "Picked Up": [
    "Collected from Bawana facility",
    "Picked up from supplier warehouse",
    "Cargo loaded at origin hub",
  ],
  "In Transit": [
    "En route via Delhi–Mumbai corridor",
    "Moving through regional distribution hub",
    "In transit to destination city",
  ],
  "Customs Clearance": [
    "Documentation under review",
    "Processing at customs checkpoint",
    "Duty assessment in progress",
  ],
  "Out for Delivery": [
    "Loaded on delivery vehicle",
    "Final mile dispatch initiated",
    "Courier assigned for today",
  ],
  Delivered: [
    "Successfully delivered",
    "Signed for by recipient",
    "Package delivered to doorstep",
  ],
};

const DEMO_SHIPMENTS: Record<string, Omit<ShipmentTracking, "trackingNumber">> = {
  "PW-2024-78432": {
    title: "Printed Corrugated Cartons",
    origin: "Delhi, IN",
    destination: "Mumbai, IN",
    progress: 55,
    eta: "Jun 12, 2026",
    lastUpdated: "Today, 2:34 PM IST",
    steps: buildSteps(3, "Customs Clearance"),
  },
  "PW-2847": {
    title: "Luxury Cosmetic Gift Boxes",
    origin: "Bawana, Delhi",
    destination: "Bengaluru, IN",
    progress: 72,
    eta: "Jun 10, 2026",
    lastUpdated: "Today, 11:15 AM IST",
    steps: buildSteps(4, "Out for Delivery"),
  },
  "PW-2831": {
    title: "Retail Brochure Print Run",
    origin: "Delhi, IN",
    destination: "Chennai, IN",
    progress: 38,
    eta: "Jun 14, 2026",
    lastUpdated: "Yesterday, 6:48 PM IST",
    steps: buildSteps(2, "In Transit"),
  },
  "PW-2819": {
    title: "E-Commerce Branded Mailers",
    origin: "Delhi, IN",
    destination: "Pune, IN",
    progress: 100,
    eta: "Delivered",
    lastUpdated: "Jun 7, 2026, 4:20 PM IST",
    steps: buildSteps(6, "Delivered"),
  },
};

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function buildSteps(activeIndex: number, activeLabel: string): TrackingStep[] {
  const timestamps = [
    "Jun 5, 9:00 AM",
    "Jun 6, 2:15 PM",
    "Jun 7, 8:30 AM",
    "Jun 8, 11:00 AM",
    "Jun 9, 7:45 AM",
    "Jun 9, 3:20 PM",
  ];

  return STEP_LABELS.map((label, i) => {
    const stepIndex = STEP_LABELS.indexOf(
      activeLabel as (typeof STEP_LABELS)[number]
    );
    const idx = stepIndex >= 0 ? stepIndex : activeIndex;

    let status: TrackingStepStatus = "pending";
    if (i < idx) status = "completed";
    else if (i === idx) status = "active";

    const details = STEP_DETAILS[label];
    const detail =
      status === "active"
        ? details[hashCode(label) % details.length]
        : status === "completed"
          ? details[0]
          : undefined;

    return {
      label,
      status,
      detail,
      timestamp: status !== "pending" ? timestamps[i] : undefined,
    };
  });
}

const CITIES = [
  ["Delhi, IN", "Mumbai, IN"],
  ["Bawana, Delhi", "Hyderabad, IN"],
  ["Delhi, IN", "Kolkata, IN"],
  ["Chennai, IN", "Pune, IN"],
  ["Ahmedabad, IN", "Jaipur, IN"],
];

const PRODUCTS = [
  "Custom Packaging Shipment",
  "Offset Printed Materials",
  "Food-Grade Containers",
  "Protective Packaging Order",
  "Retail Display Cartons",
];

function generateFromNumber(normalized: string): ShipmentTracking {
  const hash = hashCode(normalized);
  const activeStep = (hash % 4) + 1;
  const [origin, destination] = CITIES[hash % CITIES.length];
  const title = PRODUCTS[hash % PRODUCTS.length];
  const progress = Math.min(
    100,
    Math.round(((activeStep + 0.4) / STEP_LABELS.length) * 100)
  );

  const daysAhead = 3 + (hash % 5);
  const eta = new Date();
  eta.setDate(eta.getDate() + daysAhead);

  return {
    trackingNumber: normalized,
    title,
    origin,
    destination,
    progress,
    eta: eta.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    lastUpdated: "Just now",
    steps: buildSteps(activeStep, STEP_LABELS[activeStep]),
  };
}

export function normalizeTrackingNumber(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function isValidTrackingFormat(input: string): boolean {
  const normalized = normalizeTrackingNumber(input);
  return /^PW-[\dA-Z-]{4,20}$/.test(normalized);
}

export function lookupShipment(input: string): ShipmentTracking | null {
  const normalized = normalizeTrackingNumber(input);
  if (!normalized) return null;
  if (!isValidTrackingFormat(normalized)) return null;

  const demo = DEMO_SHIPMENTS[normalized];
  if (demo) {
    return { trackingNumber: normalized, ...demo };
  }

  return generateFromNumber(normalized);
}

export const SAMPLE_TRACKING_NUMBER = "PW-2024-78432";
