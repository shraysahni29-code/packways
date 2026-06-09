/** Verified Unsplash URLs — tested for HTTP 200 responses. */
export const SERVICE_IMAGES = {
  "packaging-solutions":
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200&q=80&auto=format",
  "offset-printing-solutions":
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80&auto=format",
  "creative-designing-solutions":
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80&auto=format",
  "digital-printing-solutions":
    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80&auto=format",
  "air-freight":
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80&auto=format",
  "ocean-freight":
    "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1200&q=80&auto=format",
  "road-transportation":
    "https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=1200&q=80&auto=format",
  warehousing:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80&auto=format",
  "customs-clearance":
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80&auto=format",
  "last-mile-delivery":
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80&auto=format",
  "rail-freight":
    "https://images.unsplash.com/photo-1515169067868-5387ec356754?w=1200&q=80&auto=format",
  "cold-chain-logistics":
    "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200&q=80&auto=format",
  "express-courier":
    "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=1200&q=80&auto=format",
  "freight-forwarding":
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80&auto=format",
  "project-cargo":
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80&auto=format",
  "reverse-logistics":
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&q=80&auto=format",
} as const;

export type ServiceImageSlug = keyof typeof SERVICE_IMAGES;

/** Alternate URLs if the primary fails to load. */
export const SERVICE_IMAGE_ALTERNATES: Record<ServiceImageSlug, string> = {
  "packaging-solutions":
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80&auto=format",
  "offset-printing-solutions":
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80&auto=format",
  "creative-designing-solutions":
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80&auto=format",
  "digital-printing-solutions":
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80&auto=format",
  "air-freight":
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80&auto=format",
  "ocean-freight":
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80&auto=format",
  "road-transportation":
    "https://images.unsplash.com/photo-1586500036706-41963de24d8b?w=1200&q=80&auto=format",
  warehousing:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80&auto=format",
  "customs-clearance":
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80&auto=format",
  "last-mile-delivery":
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&q=80&auto=format",
  "rail-freight":
    "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80&auto=format",
  "cold-chain-logistics":
    "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200&q=80&auto=format",
  "express-courier":
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&q=80&auto=format",
  "freight-forwarding":
    "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1200&q=80&auto=format",
  "project-cargo":
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format",
  "reverse-logistics":
    "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200&q=80&auto=format",
};
