"use client";

import Image from "next/image";

export function CatalogImage({
  src,
  alt,
  fallback,
  sizes,
  className,
}: {
  src?: string;
  alt: string;
  fallback: string;
  sizes?: string;
  className?: string;
}) {
  const resolved = src && src.length > 0 ? src : fallback;
  const remote = /^https?:\/\//.test(resolved);

  if (remote) {
    return (
      // Remote catalog images come from the shared backend / R2 host.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolved}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-cover ${className ?? ""}`}
      />
    );
  }

  return (
    <Image
      src={resolved}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
    />
  );
}
