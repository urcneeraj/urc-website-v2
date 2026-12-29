"use client";
import Image from "next/image";
import { useState } from "react";
import { gallery } from "../lib/catalog";
import { Pager } from "./Hero";
export default function MediaShowcase() {
  const [index, setIndex] = useState(0);
  const [src, alt] = gallery[index];
  return (
    <div
      className="gallery"
      aria-label="X40 gallery"
      role="group"
      aria-roledescription="carousel"
    >
      <div className="slide">
        <Image src={src} alt={alt} fill key={index} />
      </div>
      <div className="caption" aria-live="polite">
        {alt}
      </div>
      <Pager count={gallery.length} index={index} change={setIndex} />
    </div>
  );
}
