"use client";

import Image from "next/image";
import { useState } from "react";

interface RemoteImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export function RemoteImage({ src, alt, priority = false }: RemoteImageProps) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className="remote-image">
      {!unavailable && src ? (
        <Image
          alt={alt}
          className="remote-image-file"
          fill
          priority={priority}
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          src={src}
          unoptimized
          onError={() => setUnavailable(true)}
        />
      ) : (
        <span className="image-unavailable">Image unavailable</span>
      )}
    </div>
  );
}
