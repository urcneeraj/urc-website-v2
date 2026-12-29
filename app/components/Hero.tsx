"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { Action, Arrow } from "./Brand";
import { hero, warehouse } from "../lib/catalog";
const slides = [
  {
    label: "URC X40",
    line1: "Autonomous",
    line2: "floor cleaning",
    text: "The X40 scrubs and recovers water in one pass, keeping commercial floors ready for the next shift.",
    image: hero,
    alt: "URC X40 autonomous floor scrubber viewed from the front",
    link: "/x40",
    cta: "Explore X40",
  },
  {
    label: "URC Serving Robot",
    line1: "Table service",
    line2: "in motion",
    text: "Carry multiple trays between the kitchen and the dining room so your team can spend more time with guests.",
    image: "/service.webp",
    alt: "URC multi-tray serving robot",
    link: "/serving",
    cta: "Explore serving robot",
  },
  {
    label: "Industrial cleaning",
    line1: "Built for the",
    line2: "factory floor",
    text: "Map aisles and schedule repeat cleaning routes around your production shifts.",
    image: warehouse,
    alt: "X40 between warehouse racks",
    link: "/solutions/manufacturing",
    cta: "Explore manufacturing",
  },
];
export function Pager({
  count,
  index,
  change,
}: {
  count: number;
  index: number;
  change: (n: number) => void;
}) {
  return (
    <div className="pager">
      <div className="position">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <div className="segments">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              aria-label={"Show slide " + (i + 1)}
              aria-pressed={i === index}
              onClick={() => change(i)}
            />
          ))}
        </div>
        <span>{String(count).padStart(2, "0")}</span>
      </div>
      <div className="arrows">
        {[-1, 1].map((step) => (
          <button
            key={step}
            className="circle"
            aria-label={step < 0 ? "Previous slide" : "Next slide"}
            onClick={() => change((index + step + count) % count)}
          >
            <Arrow angle={step < 0 ? 180 : 0} />
          </button>
        ))}
      </div>
    </div>
  );
}
export function Watch({ serving = false }: { serving?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [showDemo, setShowDemo] = useState(false);
  const [failed, setFailed] = useState(false);
  const label = serving
    ? "Serving robot animation"
    : "URC X40 floor cleaning demo";
  return (
    <>
      <button
        className="watch"
        onClick={() => {
          dialog.current?.showModal();
          if (serving) void video.current?.play().catch(() => {});
          else setShowDemo(true);
        }}
      >
        <span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden
          >
            <path d="M3 1 15 8 3 15Z" />
          </svg>
        </span>
        {serving ? "View animation" : "Watch demo"}
      </button>
      <dialog
        className={serving ? "film" : "film youtubeDemo"}
        aria-label={label}
        ref={dialog}
        onClose={() => {
          video.current?.pause();
          setShowDemo(false);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div>
          <button
            className="circle"
            aria-label="Close video"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          {serving ? (
            <>
              <video
                controls
                playsInline
                ref={video}
                preload="none"
                aria-label={label}
                onError={() => setFailed(true)}
              >
                <source src="/assets/serving-in-action.mp4" type="video/mp4" />
              </video>
              {failed && (
                <p>
                  Playback unavailable.{" "}
                  <a href="https://youtube.com/@urcrobotics">
                    Watch on YouTube
                  </a>
                </p>
              )}
            </>
          ) : (
            <>
              <div className="videoHead">
                <a
                  href="https://youtu.be/8utsnm2Gk3s?si=XEx9jFIuhZxJ3TCD"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch on YouTube <Arrow angle={-45} />
                </a>
              </div>
              {showDemo && (
                <iframe
                  title={label}
                  src="https://www.youtube-nocookie.com/embed/8utsnm2Gk3s?autoplay=1&playsinline=1&rel=0"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  return (
    <section
      className={"feature scene" + index}
      aria-label="Featured robots"
      aria-roledescription="carousel"
    >
      <Image
        className="backdrop"
        key={slide.image}
        src={slide.image}
        fill
        alt={slide.alt}
        loading="eager"
        fetchPriority="high"
      />
      <div className="shell stage">
        <div className="heroBody" aria-live="polite" key={index}>
          <div className="kicker">{slide.label}</div>
          <h1>
            {slide.line1}
            <br />
            {slide.line2}
            <em>.</em>
          </h1>
          <p>{slide.text}</p>
          <div className="actions">
            <Action href={slide.link}>{slide.cta}</Action>
            <Watch serving={index === 1} />
          </div>
        </div>
        <Pager count={slides.length} index={index} change={setIndex} />
      </div>
    </section>
  );
}
