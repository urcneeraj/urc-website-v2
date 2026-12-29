import Image from "next/image";
import { Action } from "../components/Brand";
import { Closing } from "../components/Footer";
import { Watch } from "../components/Hero";
export const metadata = {
  title: "Autonomous Serving Robot",
  description:
    "Explore a multi-tray robot for food service and hospitality. Plan a demonstration with the URC Robotics team.",
  alternates: { canonical: "/serving" },
};
export default function Serving() {
  return (
    <main id="main">
      <section className="feature detail scene1">
        <Image
          className="backdrop"
          src="/service.webp"
          fill
          alt="URC multi-tray serving robot"
          preload
        />
        <div className="shell stage">
          <div className="heroBody">
            <div className="kicker">Hospitality</div>
            <h1>
              Serving robot<em>.</em>
            </h1>
            <p>
              Move several trays on each trip between the kitchen and dining
              area. Give staff more time at the table.
            </p>
            <div className="actions">
              <Action href="/contact?topic=serving">Request a demo</Action>
              <Watch serving />
            </div>
          </div>
        </div>
      </section>
      <section className="shell block tech">
        <div>
          <div className="kicker">Service routes</div>
          <h2>From kitchen to table</h2>
          <p>
            Identify pick-up points, table groups and the return path. Our team
            can review aisle widths and turning space with you before a
            demonstration.
          </p>
          <Action href="/solutions/hospitality" variant="text">
            Explore hospitality
          </Action>
        </div>
        <video
          aria-label="360 degree rendering of the serving robot"
          className="turntable"
          poster="/service.webp"
          controls
          playsInline
          preload="none"
        >
          <source src="/assets/serving-bot-360-main.mp4" type="video/mp4" />
          <source src="/assets/Serving-bot-360.mp4" type="video/mp4" />
        </video>
      </section>
      <Closing />
    </main>
  );
}
