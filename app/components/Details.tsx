"use client";
import { useRef } from "react";
import Image from "next/image";
import { Action, Arrow } from "./Brand";

const parts = [
  [
    "disc-brushes",
    "Disc brushes",
    "Two 150 W motors drive the brushes at 200 rpm. The two discs scrub a 550 mm path on each pass.",
    "Tell us the floor material and the kind of dirt you need to remove so we can help you choose a brush.",
  ],
  [
    "curved-squeegee",
    "Curved squeegee",
    "The 800 mm pickup spans the scrub path. A 500 W suction motor draws used water into the 45 litre recovery tank.",
    "If you see streaks, check the blade for trapped debris or uneven wear. Contact us for replacement blades.",
  ],
  [
    "mop-pads",
    "Mop pads",
    "Pads offer a different contact surface for routine floor care. The right material depends on your floor finish.",
    "Share your X40 configuration and floor type with our team to check compatibility before ordering.",
  ],
];
const field = [
  [
    "cinema",
    "At the cinema entrance",
    "The X40 beside the baggage counter at Palm Island Mall",
    "The demonstration moved from the open concourse to the tiled floor by the cinema’s baggage counter. Here the route runs alongside a curved wall.",
  ],
  [
    "walkway",
    "Sharing a walkway",
    "Visitors watching the X40 cross a tiled walkway",
    "Visitors watched from the edge of the route. The X40 uses its front LiDAR to locate itself on the map and detect obstacles along the way.",
  ],
  [
    "brush",
    "A closer look at the scrub deck",
    "Close view of the X40 brushes, wheel and rear squeegee",
    "The two discs sit at the front of the X40. Behind them, the wider curved squeegee collects the water left on the floor after scrubbing.",
  ],
];
export function Details({ accessories = false }: { accessories?: boolean }) {
  const items = accessories ? parts : field;
  return (
    <div
      className={"detailCards " + (accessories ? "accessories" : "fieldCards")}
    >
      {items.map(([id, title, summary, body]) => (
        <Detail
          key={id}
          title={title}
          src={
            accessories
              ? "/assets/accessory-" + id + ".png"
              : "/field/" + id + ".jpg"
          }
          alt={accessories ? title : summary}
          description={accessories ? summary + " " + body : body}
          accessories={accessories}
        />
      ))}
    </div>
  );
}
function Detail({
  src,
  alt,
  title,
  description,
  accessories,
}: {
  src: string;
  alt: string;
  title: string;
  description: string;
  accessories: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <article>
      <button
        className="detailCard"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={src} width={640} height={480} alt={alt} loading="lazy" />
        <span className="cardTitle">
          {title}
          <Arrow angle={-45} />
        </span>
        {!accessories && <time dateTime="2026-12-22">22 December 2026</time>}
      </button>
      <dialog
        className="detailPopup"
        ref={dialog}
        aria-label={title}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            className="popupClose"
            aria-label="Close details"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          <Image src={src} width={1024} height={768} alt={alt} />
          <div className="popupText">
            <div className="kicker">
              {accessories ? "X40 accessories" : "Palm Island Mall · Jammu"}
            </div>
            <h3>{title}</h3>
            {!accessories && (
              <time dateTime="2026-12-22">22 December 2026</time>
            )}
            <p>{description}</p>
            <div
              onClick={(e) => {
                if ((e.target as Element).closest("a")) dialog.current?.close();
              }}
            >
              <Action
                href={
                  accessories ? "/contact?topic=support" : "/contact?topic=demo"
                }
                variant="ink"
              >
                {accessories ? "Ask about parts" : "Book a demo"}
              </Action>
            </div>
          </div>
        </div>
      </dialog>
    </article>
  );
}
