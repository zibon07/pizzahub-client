"use client";

import Image from "next/image";
import { useState } from "react";

export default function ImageGallery({ images, alt }) {
    const [active, setActive] = useState(0);

    if (images.length === 0) return <div className="aspect-[4/3] rounded-2xl bg-crust/10" />;

    return (
        <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                <Image src={images[active]} alt={alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            {images.length > 1 && (
                <div className="mt-3 flex gap-3">
                    {images.map((src, i) => (
                        <button
                            key={`${src}-${i}`}
                            onClick={() => setActive(i)}
                            aria-label={`Show image ${i + 1}`}
                            className={`relative h-16 w-20 overflow-hidden rounded-lg border-2 transition ${i === active ? "border-tomato" : "border-transparent opacity-70 hover:opacity-100"
                                }`}
                        >
                            <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}