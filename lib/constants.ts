export const SERVICES = [
  {
    slug: "packaging-solutions",
    title: "Packaging Solutions",
    description:
      "Custom corrugated boxes, mailers, and product packaging tailored to protect and showcase your brand.",
    icon: "Box",
    category: "packaging",
  },
  {
    slug: "offset-printing-solutions",
    title: "Offset Printing Solutions",
    description:
      "High-volume offset printing with sharp colour reproduction for brochures, labels, and commercial print.",
    icon: "Printer",
    category: "packaging",
  },
  {
    slug: "creative-designing-solutions",
    title: "Creative Designing Solutions",
    description:
      "Brand-focused packaging design, structural dielines, and artwork that stands out on every shelf.",
    icon: "Palette",
    category: "packaging",
  },
  {
    slug: "digital-printing-solutions",
    title: "Digital Printing Solutions",
    description:
      "Short-run and variable-data digital printing for prototypes, labels, and on-demand packaging.",
    icon: "ScanLine",
    category: "packaging",
  },
  {
    slug: "air-freight",
    title: "Air Freight",
    description:
      "Express air cargo solutions with priority handling and real-time visibility across global hubs.",
    icon: "Plane",
    category: "logistics",
  },
  {
    slug: "ocean-freight",
    title: "Ocean Freight",
    description:
      "Cost-effective sea freight with full-container and LCL options across major trade lanes.",
    icon: "Ship",
    category: "logistics",
  },
  {
    slug: "road-transportation",
    title: "Road Transportation",
    description:
      "Reliable overland logistics with GPS-tracked fleets and flexible scheduling nationwide.",
    icon: "Truck",
    category: "logistics",
  },
  {
    slug: "warehousing",
    title: "Warehousing",
    description:
      "Secure storage, inventory management, and fulfillment from strategically located facilities.",
    icon: "Warehouse",
    category: "logistics",
  },
  {
    slug: "customs-clearance",
    title: "Customs Clearance",
    description:
      "Expert brokerage services ensuring smooth border crossings and regulatory compliance.",
    icon: "FileCheck",
    category: "logistics",
  },
  {
    slug: "last-mile-delivery",
    title: "Last-Mile Delivery",
    description:
      "Fast final-mile delivery with optimized routes and customer-friendly delivery windows.",
    icon: "PackageCheck",
    category: "logistics",
  },
  {
    slug: "rail-freight",
    title: "Rail Freight",
    description:
      "Economical bulk cargo movement via India's rail network with reliable schedules.",
    icon: "TrainFront",
    category: "logistics",
  },
  {
    slug: "cold-chain-logistics",
    title: "Cold Chain Logistics",
    description:
      "Temperature-controlled transport for pharmaceuticals, food, and perishable goods.",
    icon: "Snowflake",
    category: "logistics",
  },
  {
    slug: "express-courier",
    title: "Express Courier",
    description:
      "Same-day and next-day parcel delivery for time-critical documents and packages.",
    icon: "Zap",
    category: "logistics",
  },
  {
    slug: "freight-forwarding",
    title: "Freight Forwarding",
    description:
      "End-to-end coordination of multi-modal shipments across international trade routes.",
    icon: "Globe",
    category: "logistics",
  },
  {
    slug: "project-cargo",
    title: "Project Cargo",
    description:
      "Specialised handling of oversized, heavy-lift, and industrial equipment shipments.",
    icon: "Container",
    category: "logistics",
  },
  {
    slug: "reverse-logistics",
    title: "Reverse Logistics",
    description:
      "Returns management, refurbishment, and recycling flows for e-commerce and retail.",
    icon: "RotateCcw",
    category: "logistics",
  },
] as const;

export const WE_OFFER_LINKS = SERVICES.map((s) => ({
  label: s.title,
  href: `/we-offer/${s.slug}`,
}));

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Catalogs", href: "/catalogue" },
  { label: "Recent Work", href: "/recent-work" },
  { label: "Contact", href: "/contact" },
] as const;

export const STATS = [
  { value: 50000, suffix: "+", label: "Deliveries" },
  { value: 120, suffix: "+", label: "Countries Served" },
  { value: 98.7, suffix: "%", label: "On-Time Delivery", decimals: 1 },
  { value: 500, suffix: "+", label: "Fleet Vehicles" },
] as const;

export const TRACKING_STEPS = [
  { label: "Order Confirmed", status: "completed" },
  { label: "In Transit", status: "completed" },
  { label: "Customs Clearance", status: "active" },
  { label: "Out for Delivery", status: "pending" },
  { label: "Delivered", status: "pending" },
] as const;

export const FEATURES = [
  {
    title: "Real-Time Tracking",
    description:
      "Monitor every shipment with live GPS updates and proactive status notifications.",
    icon: "MapPin",
  },
  {
    title: "Global Coverage",
    description:
      "Access 120+ countries through our integrated air, sea, and road network.",
    icon: "Globe",
  },
  {
    title: "Secure Transportation",
    description:
      "End-to-end security protocols with tamper-evident packaging and insured cargo.",
    icon: "Shield",
  },
  {
    title: "Dedicated Support",
    description:
      "24/7 logistics specialists ready to resolve issues and optimize your supply chain.",
    icon: "Headphones",
  },
  {
    title: "Fast Delivery",
    description:
      "Industry-leading transit times with express options for time-critical shipments.",
    icon: "Zap",
  },
  {
    title: "Cost Effective Solutions",
    description:
      "Optimized routing and consolidated freight to reduce costs without compromising quality.",
    icon: "TrendingDown",
  },
] as const;

export const INDUSTRIES = [
  {
    title: "E-Commerce",
    description:
      "Scalable fulfillment and last-mile delivery for online retailers of all sizes.",
    icon: "ShoppingCart",
  },
  {
    title: "Manufacturing",
    description:
      "Just-in-time delivery of raw materials and finished goods across production sites.",
    icon: "Factory",
  },
  {
    title: "Retail",
    description:
      "Store replenishment and distribution center logistics for retail chains worldwide.",
    icon: "Store",
  },
  {
    title: "Automotive",
    description:
      "Precision parts logistics with temperature-controlled and time-sensitive handling.",
    icon: "Car",
  },
  {
    title: "Healthcare",
    description:
      "Compliant cold-chain transport for pharmaceuticals, vaccines, and medical devices.",
    icon: "HeartPulse",
  },
  {
    title: "Technology",
    description:
      "Secure handling of high-value electronics with anti-static and shock protection.",
    icon: "Cpu",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    company: "NovaTech Industries",
    role: "VP of Supply Chain",
    review:
      "Packways transformed our global distribution. Their real-time tracking and proactive communication reduced our delivery exceptions by 40%.",
    avatar: "SC",
    color: "bg-orange-500",
  },
  {
    name: "Marcus Williams",
    company: "Atlas Retail Group",
    role: "Logistics Director",
    review:
      "We've partnered with Packways for three years. Their warehousing and last-mile capabilities have been instrumental in scaling our e-commerce operations.",
    avatar: "MW",
    color: "bg-blue-600",
  },
  {
    name: "Elena Rodriguez",
    company: "MediCore Pharmaceuticals",
    role: "Operations Manager",
    review:
      "The cold-chain expertise and regulatory compliance support from Packways gives us complete confidence in our pharmaceutical shipments.",
    avatar: "ER",
    color: "bg-emerald-600",
  },
] as const;

export const REGIONS = [
  { name: "North America", x: 22, y: 38 },
  { name: "Europe", x: 48, y: 32 },
  { name: "Asia", x: 72, y: 40 },
  { name: "Middle East", x: 58, y: 48 },
  { name: "Africa", x: 50, y: 58 },
  { name: "Australia", x: 82, y: 68 },
] as const;

export const FOOTER_LINKS = {
  services: [
    { label: "Air Freight", href: "/we-offer/air-freight" },
    { label: "Ocean Freight", href: "/we-offer/ocean-freight" },
    { label: "Road Transport", href: "/we-offer/road-transportation" },
    { label: "Packaging Solutions", href: "/we-offer/packaging-solutions" },
    { label: "Warehousing", href: "/we-offer/warehousing" },
    { label: "Last-Mile Delivery", href: "/we-offer/last-mile-delivery" },
  ],
  company: [
    { label: "We Offer", href: "/we-offer" },
    { label: "Catalogs", href: "/catalogue" },
    { label: "Recent Work", href: "/recent-work" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const FLOATING_STATS = [
  { label: "Active Shipments", value: "2,847" },
  { label: "Avg. Transit", value: "3.2 days" },
  { label: "Network Hubs", value: "340+" },
] as const;
