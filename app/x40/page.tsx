import Image from "next/image";
import { Arrow, Action } from "../components/Brand";
import { Closing } from "../components/Footer";
import { Metrics } from "../components/Metrics";
import { Watch } from "../components/Hero";
import { brochure, hero } from "../lib/catalog";
import AnalyticsSection from "../components/AnalyticsSection";
export const metadata = {
  title: "X40 Autonomous Floor Scrubber",
  description:
    "Compare cleaning width, run time, tank capacity, navigation and accessories for the URC X40. Download the product brochure or arrange a demonstration.",
  alternates: { canonical: "/x40" },
};
const specs = [
  { label: "Dimension (L x W x H)", value: "1150 x 800 x 770 mm" },
  { label: "Weight", value: "120 kg" },
  { label: "Cleaning Width", value: "550 mm" },
  { label: "Suction Width", value: "800 mm" },
  { label: "Fresh Water Tank", value: "40 L" },
  { label: "Recovery Tank", value: "45 L" },
  { label: "Suction Motor", value: "500 W" },
  { label: "Brush Motor", value: "150 W x 2" },
  { label: "Brush Speed", value: "200 RPM" },
  { label: "Battery", value: "24 V 65Ah Deep Cycle Lead Acid" },
  { label: "Working Time", value: "6-8 Hours" },
  { label: "Navigation System", value: "LiDAR SLAM (ROS Based)" },
  { label: "Noise Level", value: "75-80 dB" },
  { label: "Climbing Ability", value: "~6%" },
  { label: "Maximum Speed", value: "~1.2 m/s" },
];

export default function X40() {
  return (
    <main id="main">
      <section className="feature detail scene0">
        <Image
          className="backdrop"
          src={hero}
          fill
          alt="URC X40 autonomous scrubber viewed from the front"
          preload
        />
        <div className="shell stage">
          <div className="heroBody">
            <div className="kicker">Autonomous floor scrubber</div>
            <h1>
              URC X40<em>.</em>
            </h1>
            <p>
              Scrub busy walkways, wide factory aisles and commercial floors
              with repeatable cleaning routes and separate water tanks.
            </p>
            <div className="actions">
              <a className="btn primary" href={brochure} download>
                Download PDF
                <Arrow angle={90} />
              </a>
              <Watch />
            </div>
          </div>
        </div>
      </section>
      <Metrics />
      <section id="specifications" className="shell block">
        <div className="kicker">URC X40</div>
        <h2>Technical specifications</h2>
        <dl className="specTable">
          {specs.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p>Working time varies with floor conditions, route and battery use.</p>
      </section>
      <AnalyticsSection />
      <section className="shell block" id="additional-accessories">
        <div className="kicker">Care &amp; maintenance</div>
        <h2>X40 accessories</h2>
        <div className="parts">
          {[
            ["disc-brushes", "Disc brushes"],
            ["curved-squeegee", "Curved squeegee"],
            ["mop-pads", "Mop pads"],
          ].map(([id, label]) => (
            <figure key={id}>
              <Image
                src={"/assets/accessory-" + id + ".png"}
                alt={label}
                width={360}
                height={240}
              />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
        <Action href="/contact?topic=support" variant="text">
          Ask about parts and service
        </Action>
      </section>
      <Closing />
    </main>
  );
}
