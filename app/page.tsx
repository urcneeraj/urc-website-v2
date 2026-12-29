import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "./components/SocialLinks";
import Hero from "./components/Hero";
import Industries from "./components/SuitableForIndustries";
import MediaShowcase from "./components/MediaShowcase";
import { Action, Arrow } from "./components/Brand";
import { Closing } from "./components/Footer";
import { Metrics } from "./components/Metrics";
import { brochure, deck, studio } from "./lib/catalog";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <div className="shell">
        <SocialLinks placement="home" />
      </div>
      <Metrics />
      <section className="shell block" id="products">
        <div className="kicker">Our robots</div>
        <h2>Cleaning and hospitality</h2>
        <div className="products">
          {[
            ["/x40", studio, "URC X40", "Autonomous floor scrubber"],
            [
              "/serving",
              "/service.webp",
              "Serving robot",
              "Indoor tray delivery",
            ],
          ].map(([href, src, name, desc]) => (
            <Link
              id={href === "/serving" ? "autonomous-serving-robot" : undefined}
              key={href}
              href={href}
              className="product"
            >
              <Image src={src} alt="" fill />
              <div>
                <div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
                <span className="circle">
                  <Arrow angle={-45} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Industries />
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
                "Map the route",
                "LiDAR scans the surroundings. The robot uses that map to locate itself and plan a path around obstacles.",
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
      <section id="company" className="shell block company">
        <div>
          <div className="kicker">URC Robotics</div>
          <h2>Built in India</h2>
        </div>
        <div>
          <p>
            We build autonomous robots for the people who run factories, public
            spaces and restaurants. Our team is based in Jammu, with
            manufacturing in Gujarat.
          </p>
          <p id="business-model">
            Talk to us about equipment purchases, rentals, maintenance or a
            Robotics as a Service agreement for your site.
          </p>
          <Action href="/contact" variant="text">
            Contact our team
          </Action>
        </div>
      </section>
      <Closing />
    </main>
  );
}
