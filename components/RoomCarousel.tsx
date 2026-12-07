"use client";

import { useState } from "react";

export default function RoomCarousel({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div className="relative mb-4">
      <img src={images[index]} alt={`${name} — photo ${index + 1} sur ${images.length}`} className="w-full h-48 object-cover rounded" />
      <button onClick={prev} aria-label="Photo précédente" className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white w-8 h-8 rounded-full font-bold">‹</button>
      <button onClick={next} aria-label="Photo suivante" className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white w-8 h-8 rounded-full font-bold">›</button>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`} className={`w-2.5 h-2.5 rounded-full ${i === index ? "bg-white" : "bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
}