"use client";

import Image from "next/image";
import { useState } from "react";
import PizzaIllustration from "./PizzaIllustration";

export default function ItemImage({ src, alt, sizes, priority = false, className = "object-cover" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-cheese/20">
        <PizzaIllustration className="h-1/2 w-1/2" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}