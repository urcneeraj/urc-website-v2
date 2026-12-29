import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "./components/SocialLinks";
import NavigationZone from "./components/NavigationZone";
import { Details } from "./components/Details";
import Hero from "./components/Hero";
import Industries from "./components/SuitableForIndustries";
import MediaShowcase from "./components/MediaShowcase";
import { Action, Arrow } from "./components/Brand";
import { Closing } from "./components/Footer";
import { Metrics } from "./components/Metrics";
import { brochure, deck } from "./lib/catalog";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <div className="shell">
        <SocialLinks placement="home" />
      </div>
      <Metrics />

      <section className="shell block tech" id="products">
        <div className="techImage">
          <Image
            src="/field/route.jpg"
            alt="A URC X40 demonstration in the cinema corridor at Palm Island Mall"
            fill
          />
        </div>
        <div>
          <div className="kicker">URC X40</div>
          <h2>One machine for the whole route</h2>
          <p>
            The X40 is an autonomous dual-disc floor scrubber. It scrubs and
            picks up used water in the same pass, so your team can spend more
            time on edges, stairs and other areas that need hands-on attention.
          </p>
          <p>
            Operators can check the fresh water level through a clear tube and
            see the machine’s status from its colour-changing light. An onboard
            charger lets the team recharge between shifts.
          </p>
          <div className="actions">
            <Action href="/x40" variant="ink">
              Explore the X40
            </Action>
            <a
              className="guide"
              href="https://youtu.be/togXiYj3QkM"
              target="_blank"
              rel="noopener noreferrer"
            >
              Operator walkthrough <Arrow angle={-45} />
            </a>
          </div>
        </div>
      </section>
      <Industries />
      <NavigationZone />
      <section className="block shell tech" id="technology">
        <div className="techImage">
          <Image
            src="/x40/underside.jpg"
            alt="Underside of the X40 with twin scrub brushes and rear squeegee"
            fill
          />
        </div>
        <div>
          <div className="kicker">X40 technology</div>
          <h2>One cleaning pass</h2>
          <div className="steps">
            {[
              [
                "Set up the route",
                "Choose the floor area to clean. The X40 uses its map to follow the route and steer around obstacles.",
              ],
              [
                "Scrub the floor",
                "Two brushes spin at 200 rpm to loosen dirt across a 550 mm cleaning path.",
              ],
              [
                "Recover the water",
                "An 800 mm squeegee and a 500 W suction motor draw used water into a separate 45 L tank.",
              ],
            ].map(([title, body], i) => (
              <div key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="techLinks">
            <Action href="/x40#specifications" variant="text">
              All X40 specifications
            </Action>
            <Action href="/x40#dashboard" variant="text">
              Sample cycle report
            </Action>
          </div>
        </div>
      </section>
      <section className="night block" id="media-library">
        <div className="shell resources" id="media">
          <div>
            <div className="kicker">Resources</div>
            <h2>Explore the X40</h2>
            <p>
              See the scrubber from every angle or download the product brochure
              for your facilities team.
            </p>
            <div className="fileLinks">
              <a href={brochure} download>
                X40 brochure <small>PDF · 2.2 MB</small>
                <Arrow angle={90} />
              </a>
              <Link id="investors" href={deck}>
                Request the investor deck <Arrow angle={-45} />
              </Link>
            </div>
          </div>
          <MediaShowcase />
        </div>
      </section>

      <section id="company" className="shell block tech">
        <div>
          <div className="kicker">About URC Robotics</div>
          <h2>From Jammu to the factory floor</h2>
          <p>
            We build autonomous floor scrubbers in India. Our team is based in
            Jammu, with manufacturing in Rajkot, Gujarat. We designed the X40
            for the people who look after large commercial floors, from hotel
            lobbies to factory aisles.
          </p>
          <p>
            Our recent demonstrations include a run at Palm Island Mall in Jammu
            and a hotel lobby test with suitcases placed in the cleaning path.
            Our service team supports operators after installation, from routine
            maintenance to replacement parts.
          </p>
          <p id="business-model">
            Ask us about purchasing, renting or using the X40 through Robotics
            as a Service.
          </p>
          <div className="techLinks">
            <Action href="/contact" variant="text">
              Talk to our team
            </Action>
            <a
              className="btn text"
              href="https://youtu.be/FZs-EHwE71E"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hotel lobby test <Arrow angle={-45} />
            </a>
          </div>
        </div>
        <div className="techImage">
          <Image
            src="/field/team.jpg"
            alt="A group watching the X40 demonstration beside the mall escalator"
            fill
          />
        </div>
      </section>
      <section id="news" className="mist block">
        <div className="shell">
          <div className="kicker">News &amp; insights</div>
          <h2>At Palm Island Mall, Jammu</h2>
          <p>
            On 22 December 2026, we demonstrated the X40 at the mall. Select a
            photo to take a closer look.
          </p>
          <Details />
          <div className="press">
            <time dateTime="2026-10-16">16 October 2026</time>
            <a
              href="https://startuppedia.in/trending/startup-news/jammus-urc-robotics-develops-x40-autonomous-floor-cleaning-robot-with-550-mm-cleaning-width-8-hrs-of-runtime-12682763"
              target="_blank"
              rel="noopener noreferrer"
            >
              Startup Pedia covers the development of the URC X40{" "}
              <Arrow angle={-45} />
            </a>
          </div>
        </div>
      </section>
      <Closing />
    </main>
  );
}
