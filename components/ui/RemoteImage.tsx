"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Package } from "lucide-react";

const DEFAULT_FALLBACK =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80&auto=format";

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
  const candidates = [src, fallback, DEFAULT_FALLBACK].filter(
    (url, index, list) => url && list.indexOf(url) === index
  );
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCandidateIndex(0);
    setFailed(false);
  }, [src, fallback]);

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-100 to-navy-200">
        <Package className="h-12 w-12 text-navy-400" aria-hidden="true" />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  const imgSrc = candidates[candidateIndex] ?? DEFAULT_FALLBACK;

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
        if (candidateIndex < candidates.length - 1) {
          setCandidateIndex((index) => index + 1);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
