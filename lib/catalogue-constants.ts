export const CATALOGUE_CATEGORIES = [
  "All",
  "Shipping Boxes",
  "Food Packaging",
  "Protective Materials",
  "Retail & E-Commerce",
  "Sustainable Solutions",
] as const;

export type CatalogueCategory = (typeof CATALOGUE_CATEGORIES)[number];

export const CATALOGUE_ITEMS = [
  {
    id: "shipping-boxes",
    title: "Corrugated Shipping Boxes",
    category: "Shipping Boxes" as const,
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    span: "tall" as const,
  },
  {
    id: "delivery-fleet",
    title: "Fleet & Delivery Solutions",
    category: "Retail & E-Commerce" as const,
    image:
      "https://images.unsplash.com/photo-1566576721346-d4a3b4b8a977?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "flat-boxes",
    title: "Flat-Pack Mailer Boxes",
    category: "Shipping Boxes" as const,
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31ef1a320?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "premium-packaging",
    title: "Premium Product Packaging",
    category: "Retail & E-Commerce" as const,
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
    span: "tall" as const,
  },
  {
    id: "kraft-containers",
    title: "Kraft Food Containers",
    category: "Food Packaging" as const,
    image:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80",
    span: "wide" as const,
  },
  {
    id: "honeycomb-paper",
    title: "Honeycomb Protective Wrap",
    category: "Protective Materials" as const,
    image:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "grocery-retail",
    title: "Grocery & Retail Logistics",
    category: "Retail & E-Commerce" as const,
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "takeout-containers",
    title: "Takeout & Food Service",
    category: "Food Packaging" as const,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "beverage-production",
    title: "Beverage Distribution",
    category: "Food Packaging" as const,
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "barcode-tracking",
    title: "Labeled Shipping Solutions",
    category: "Shipping Boxes" as const,
    image:
      "https://images.unsplash.com/photo-1586528116493-6b9738396f26?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "fresh-food",
    title: "Fresh Food Cold Chain",
    category: "Food Packaging" as const,
    image:
      "https://images.unsplash.com/photo-1604503468506-440d43c0c0a0?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "custom-boxes",
    title: "Custom Branded Boxes",
    category: "Shipping Boxes" as const,
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "retail-shelving",
    title: "Retail Shelf Distribution",
    category: "Retail & E-Commerce" as const,
    image:
      "https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "sustainable-trays",
    title: "Sustainable Food Trays",
    category: "Sustainable Solutions" as const,
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "bubble-wrap",
    title: "Protective Bubble Wrap",
    category: "Protective Materials" as const,
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80",
    span: "normal" as const,
  },
  {
    id: "printed-cartons",
    title: "Printed Corrugated Cartons",
    category: "Shipping Boxes" as const,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
    span: "wide" as const,
  },
  {
    id: "eco-mailers",
    title: "Eco-Friendly Mailer Bags",
    category: "Sustainable Solutions" as const,
    image:
      "https://images.unsplash.com/photo-1612810807794-6809137f4474?w=800&q=80",
    span: "tall" as const,
  },
] as const;
