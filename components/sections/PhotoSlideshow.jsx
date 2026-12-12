"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/* Foto ganti tiap 4,5 detik dengan transisi halus: foto baru masuk
   sambil zoom-out (1.12 -> 1.02) lalu drift pelan, foto lama memudar
   900ms. Semua transform/opacity (compositor) biar tetap 60fps.
   Reduced-motion: foto tetap berganti, tanpa animasi. */
const PHOTOS = [
  "/photos/photo-7-19e74535.webp",
  "/photos/photo-5-9171043e.webp",
  "/photos/photo-6-da2ca1c4.webp",
  "/photos/photo-1-4d803542.webp",
  "/photos/photo-2-e8771ed8.webp",
  "/photos/photo-3-83fa9243.webp",
  "/photos/photo-4-ef9e6933.webp",
];

const INTERVAL = 4500;

export default function PhotoSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((value) => (value + 1) % PHOTOS.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {PHOTOS.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 60vw, 92vw"
          priority={i === 0}
          className={`photo-slide ${i === index ? "is-active" : ""}`}
        />
      ))}
    </div>
  );
}