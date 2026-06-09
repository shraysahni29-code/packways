"use client";

import { useState } from "react";
import Image from "next/image";
import { Package } from "lucide-react";

const DEFAULT_FALLBACK =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80";

interface RemoteImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback?: string;
}

export default function RemoteImage({
  src,
  alt,
  className = "object-cover",
  sizes = "100vw",
  priority = false,
  fallback = DEFAULT_FALLBACK,
}: RemoteImageProps) {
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
      sizes={sizes}
      className={className}
      priority={priority}
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
