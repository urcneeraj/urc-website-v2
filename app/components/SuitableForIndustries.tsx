"use client";
import { useState } from "react";
import Image from "next/image";
import { SOLUTIONS } from "../lib/solutions";
import { Action } from "./Brand";
export default function Industries() {
  const [selected, select] = useState(0);
  const current = SOLUTIONS[selected];
  return (
    <section id="industries" className="block mist">
      <div className="shell">
        <div className="kicker">Industries</div>
        <h2>Where our robots work</h2>
        <div className="industries">
          <div className="choices">
            {SOLUTIONS.map((s, i) => (
              <button
                key={s.slug}
                aria-pressed={i === selected}
                onClick={() => select(i)}
              >
                {s.label}
                <span aria-hidden>{selected === i ? "−" : "+"}</span>
              </button>
            ))}
          </div>
          <div className="sector" aria-live="polite">
            {SOLUTIONS.map((s, i) => (
              <Image
                key={s.slug}
                src={s.imageSrc}
                alt={s.imageAlt}
                aria-hidden={i !== selected}
                fill
                loading="lazy"
                fetchPriority={selected === i ? "auto" : "low"}
              />
            ))}
            <div>
              <h3>{current.label}</h3>
              <p>{current.description}</p>
              <Action variant="text" href={"/solutions/" + current.slug}>
                View application
              </Action>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
