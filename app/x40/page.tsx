import Image from "next/image";
import { Arrow, Action } from "../components/Brand";
import { Closing } from "../components/Footer";
import { Metrics } from "../components/Metrics";
import { Watch } from "../components/Hero";
import { Details } from "../components/Details";
import { brochure } from "../lib/catalog";
import AnalyticsSection from "../components/AnalyticsSection";
export const metadata = {
  title: "X40 Autonomous Floor Scrubber",
  description:
    "Compare cleaning width, run time, tank capacity, navigation and accessories for the URC X40. Download the product brochure or arrange a demonstration.",
  alternates: { canonical: "/x40" },
};
const specs = [
  { label: "Dimensions (L × W × H)", value: "1,150 × 800 × 770 mm" },
  { label: "Weight", value: "120 kg" },
  { label: "Cleaning Width", value: "550 mm" },
  { label: "Suction Width", value: "800 mm" },
  { label: "Fresh Water Tank", value: "40 L" },
  { label: "Recovery Tank", value: "45 L" },
  { label: "Suction Motor", value: "500 W" },
  { label: "Brush Motor", value: "2 × 150 W" },
  { label: "Brush Speed", value: "200 RPM" },
  { label: "Battery", value: "24 V, 100 Ah" },
  { label: "Working Time", value: "6–8 hours" },
  { label: "Navigation System", value: "LiDAR SLAM (ROS)" },
  { label: "Noise Level", value: "75–80 dB" },
  { label: "Climbing Ability", value: "~6%" },
  { label: "Maximum Speed", value: "~1.2 m/s" },
];

export default function X40() {
  return (
    <main id="main">
      <section className="feature detail scene0">
        <Image
          className="backdrop"
          src="/x40/side.jpg"
          fill
          alt="URC X40 autonomous scrubber in profile"
          preload
        />
        <div className="shell stage">
          <div className="heroBody">
            <div className="kicker">Autonomous dual-disc scrubber</div>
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
        <div className="specLayout">
          <div className="specPhoto">
            <Image
              src="/x40/front-low.jpg"
              alt="X40 front sensors and dual-disc deck"
              width={1008}
              height={779}
            />
          </div>
          <dl className="specTable">
            {specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p>
          The X40 has a 60 kg steel chassis and an onboard charger. Working time
          varies with route, floor conditions and battery use.
        </p>
      </section>
      <AnalyticsSection />
      <section className="shell block" id="additional-accessories">
        <div className="kicker">Care &amp; maintenance</div>
        <h2>X40 accessories</h2>
        <p>
          The X40 adjusts the height of the scrub deck and squeegee to suit the
          floor. Select a part to see how it works.
        </p>
        <Details accessories />
        <Action href="/contact?topic=support" variant="text">
          Ask about parts and service
        </Action>
      </section>
      <Closing />
    </main>
  );
}
