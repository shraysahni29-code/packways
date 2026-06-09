export const PLATFORM_FEATURES = [
  {
    slug: "quote-calculator",
    title: "Quote Calculator",
    description:
      "Get instant packaging and printing cost estimates based on your specifications.",
    teaser:
      "Select your service, quantity, and materials to receive a ballpark quote in seconds.",
    icon: "Calculator",
    href: "/quote-calculator",
  },
  {
    slug: "client-portal",
    title: "Client Portal",
    description:
      "Track orders, approve proofs, and manage your account in one secure dashboard.",
    teaser:
      "Log in to view order status, download invoices, and collaborate on live projects.",
    icon: "LayoutDashboard",
    href: "/client-portal",
  },
  {
    slug: "booking-system",
    title: "Booking System",
    description:
      "Schedule consultations, site visits, and production slots at your convenience.",
    teaser:
      "Book a call with our team or reserve a production window for your next run.",
    icon: "CalendarCheck",
    href: "/booking-system",
  },
  {
    slug: "trust-signals",
    title: "Trust Signals",
    description:
      "Certifications, client testimonials, and quality guarantees that back our work.",
    teaser:
      "ISO certifications, industry awards, and verified reviews from brands we serve.",
    icon: "Award",
    href: "/trust-signals",
  },
  {
    slug: "resource-centre",
    title: "Resource Centre",
    description:
      "Guides, templates, and insights to help you plan better packaging and print.",
    teaser:
      "Download dieline templates, sizing guides, and best-practice articles.",
    icon: "BookOpen",
    href: "/resource-centre",
  },
  {
    slug: "faq",
    title: "FAQ",
    description:
      "Answers to common questions about ordering, production, and delivery.",
    teaser:
      "Find quick answers on lead times, minimum orders, file formats, and more.",
    icon: "HelpCircle",
    href: "/faq",
  },
] as const;

export type PlatformFeatureSlug = (typeof PLATFORM_FEATURES)[number]["slug"];

export const FAQ_ITEMS = [
  {
    question: "What is the minimum order quantity?",
    answer:
      "Minimums vary by product type. Corrugated boxes typically start at 500 units, while digital printing runs can begin from as few as 50 pieces. Contact us for project-specific guidance.",
  },
  {
    question: "What file formats do you accept for artwork?",
    answer:
      "We accept PDF, AI, EPS, and high-resolution PSD files. All artwork should be CMYK, include 3mm bleed, and use outlined fonts for offset and digital print jobs.",
  },
  {
    question: "How long does production take?",
    answer:
      "Standard packaging orders ship within 7–14 business days after proof approval. Rush options are available for urgent timelines — ask our team when placing your order.",
  },
  {
    question: "Can I request a physical sample before full production?",
    answer:
      "Yes. We offer prototype samples and press proofs so you can verify structure, colour, and finish before committing to a full production run.",
  },
  {
    question: "Do you offer sustainable packaging options?",
    answer:
      "Absolutely. We stock recyclable corrugated board, kraft materials, soy-based inks, and compostable food-service packaging across multiple product lines.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order is confirmed, you can track progress in real time through the Client Portal — from proof approval through production and dispatch.",
  },
] as const;

export const TRUST_SIGNALS = [
  {
    title: "ISO 9001:2015 Certified",
    description: "Quality management systems audited annually.",
    icon: "ShieldCheck",
  },
  {
    title: "FSC Certified Materials",
    description: "Responsibly sourced paper and board stock.",
    icon: "Leaf",
  },
  {
    title: "10,000+ Projects Delivered",
    description: "Trusted by brands across India and abroad.",
    icon: "Package",
  },
  {
    title: "4.9/5 Client Satisfaction",
    description: "Consistently rated by our long-term partners.",
    icon: "Star",
  },
  {
    title: "48-Hour Proof Turnaround",
    description: "Fast artwork review and approval cycles.",
    icon: "Clock",
  },
  {
    title: "Secure Client Portal",
    description: "Encrypted access to orders, files, and invoices.",
    icon: "Lock",
  },
] as const;

export const RESOURCE_ITEMS = [
  {
    title: "Corrugated Box Sizing Guide",
    category: "Packaging",
    description: "Standard FEFCO styles and dimension recommendations.",
    type: "PDF Guide",
  },
  {
    title: "Artwork Preparation Checklist",
    category: "Design",
    description: "Bleed, colour mode, resolution, and font requirements.",
    type: "Checklist",
  },
  {
    title: "Offset vs Digital Printing",
    category: "Printing",
    description: "When to choose each method for your project volume.",
    type: "Article",
  },
  {
    title: "Dieline Template Library",
    category: "Design",
    description: "Downloadable templates for common box and label formats.",
    type: "Templates",
  },
  {
    title: "Sustainable Materials Overview",
    category: "Sustainability",
    description: "Eco-friendly board, ink, and finishing options explained.",
    type: "PDF Guide",
  },
  {
    title: "Minimum Order Reference",
    category: "Ordering",
    description: "MOQ benchmarks across packaging and print categories.",
    type: "Reference",
  },
] as const;

export const BOOKING_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
] as const;

export const BOOKING_TYPES = [
  "Design Consultation",
  "Packaging Review",
  "Production Planning",
  "Site Visit",
  "Proof Approval Meeting",
] as const;
