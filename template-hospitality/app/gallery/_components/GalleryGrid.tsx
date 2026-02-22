"use client";

import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";

interface GalleryGridProps {
  images: string[];
  businessName: string;
}

export function GalleryGrid({ images, businessName }: GalleryGridProps) {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() =>
              setLightbox({
                src: src.replace("w=800", "w=1200"),
                alt: `${businessName} gallery image ${i + 1}`,
              })
            }
            className="relative aspect-square rounded-xl overflow-hidden bg-stone-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${businessName} gallery ${i + 1}`}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
          </button>
        ))}
      </div>
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
