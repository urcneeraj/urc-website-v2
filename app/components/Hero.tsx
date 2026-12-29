"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { Action, Arrow } from "./Brand";
import { hero } from "../lib/catalog";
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
    label: "Shopping mall demonstration",
    line1: "X40 in Action",
    line2: "at the Mall",
    text: "See how the X40 moves through the mall, from the main concourse to the cinema entrance.",
    image: "/field/concourse.jpg",
    alt: "The X40 during a demonstration on the mall concourse",
    link: "/#news",
    cta: "See the field photos",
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
export function Watch({
  videoId = "8utsnm2Gk3s",
  title = "URC X40 floor cleaning demo",
  button = "Watch demo",
}: {
  videoId?: string;
  title?: string;
  button?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [showDemo, setShowDemo] = useState(false);
  const label = title;
  return (
    <>
      <button
        className="watch"
        onClick={() => {
          dialog.current?.showModal();
          setShowDemo(true);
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
        {button}
      </button>
      <dialog
        className="film youtubeDemo"
        aria-label={label}
        ref={dialog}
        onClose={() => {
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
          <div className="videoHead">
            <a
              href={
                videoId === "8utsnm2Gk3s"
                  ? "https://youtu.be/8utsnm2Gk3s?si=XEx9jFIuhZxJ3TCD"
                  : "https://youtu.be/" + videoId
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube <Arrow angle={-45} />
            </a>
          </div>
          {showDemo && (
            <iframe
              title={label}
              src={
                "https://www.youtube-nocookie.com/embed/" +
                videoId +
                "?autoplay=1&playsinline=1&rel=0"
              }
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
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
      aria-label="X40 highlights"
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
            <Watch />
          </div>
        </div>
        <Pager count={slides.length} index={index} change={setIndex} />
      </div>
    </section>
  );
}
