export const RECENT_WORK_CATEGORIES = [
  "All",
  "Packaging",
  "Offset Printing",
  "Creative Design",
  "Digital Printing",
] as const;

export type RecentWorkCategory = (typeof RECENT_WORK_CATEGORIES)[number];

export const RECENT_WORK_ITEMS = [
  {
    id: "luxury-cosmetic-boxes",
    title: "Luxury Cosmetic Gift Boxes",
    category: "Packaging" as const,
    client: "Aura Beauty Co.",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
    span: "tall" as const,
  },
  {
    id: "retail-brochure-print",
    title: "Retail Catalogue Print Run",
    category: "Offset Printing" as const,
    client: "Metro Retail Group",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "organic-food-packaging",
    title: "Organic Food Packaging Line",
    category: "Packaging" as const,
    client: "GreenHarvest Foods",
    image:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80",
    span: "wide" as const,
  },
  {
    id: "brand-identity-redesign",
    title: "Brand Identity & Packaging Redesign",
    category: "Creative Design" as const,
    client: "Nova Beverages",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "short-run-labels",
    title: "Short-Run Product Labels",
    category: "Digital Printing" as const,
    client: "Artisan Pantry",
    image:
      "https://images.unsplash.com/photo-1612815154858-60aa40c7f9c0?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "ecommerce-mailers",
    title: "E-Commerce Branded Mailers",
    category: "Packaging" as const,
    client: "StyleCart India",
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31ef1a320?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "pharma-insert-print",
    title: "Pharmaceutical Insert Printing",
    category: "Offset Printing" as const,
    client: "MediCore Labs",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80",
    span: "tall" as const,
  },
  {
    id: "seasonal-packaging",
    title: "Seasonal Limited-Edition Packaging",
    category: "Creative Design" as const,
    client: "Festive Treats",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "variable-data-tags",
    title: "Variable Data Hang Tags",
    category: "Digital Printing" as const,
    client: "Urban Threads",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
    span: "wide" as const,
  },
  {
    id: "corrugated-display",
    title: "Corrugated Point-of-Sale Display",
    category: "Packaging" as const,
    client: "Peak Electronics",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "packaging-prototype",
    title: "Packaging Prototype Series",
    category: "Digital Printing" as const,
    client: "LaunchPad Startups",
    image:
      "https://images.unsplash.com/photo-1612810807794-6809137f4474?w=800&q=80",
    span: "tall" as const,
  },
  {
    id: "wine-label-offset",
    title: "Premium Wine Label Printing",
    category: "Offset Printing" as const,
    client: "Vineyard Estates",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2724f3?w=800&q=80",
    span: "normal" as const,
  },
] as const;
