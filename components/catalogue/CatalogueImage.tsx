"use client";

import { useState } from "react";
import Image from "next/image";
import { Package } from "lucide-react";

const FALLBACK =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80";

interface CatalogueImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function CatalogueImage({
  src,
  alt,
  className = "object-cover transition-transform duration-500 group-hover:scale-110",
}: CatalogueImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-100 to-navy-200">
        <Package className="h-12 w-12 text-navy-400" aria-hidden="true" />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      unoptimized
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
      className={className}
      onError={() => {
        if (imgSrc !== FALLBACK) {
          setImgSrc(FALLBACK);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
