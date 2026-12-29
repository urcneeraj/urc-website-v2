import Link from "next/link";
import { Logo, Action, Arrow } from "./Brand";
import { demo, deck, brochure, email } from "../lib/catalog";
import { SocialLinks } from "./SocialLinks";
export function Closing() {
  return (
    <section className="closing">
      <div className="shell">
        <div>
          <h2>See it at your site.</h2>
          <p>
            Talk to our team about your floor plan, shifts and daily routes.
          </p>
        </div>
        <Action href={demo} variant="ink" angle={-45}>
          Book a demo
        </Action>
      </div>
    </section>
  );
}
export default function Footer() {
  return (
    <footer id="contact">
      <div className="shell">
        <SocialLinks placement="footer" />
        <div className="footCols">
          <div>
            <Logo />
          </div>
          <div>
            <h3>Floor care</h3>
            <Link href="/x40">URC X40</Link>
            <Link href="/x40#additional-accessories">Accessories</Link>
            <Link href="/#industries">Industries</Link>
          </div>
          <div>
            <h3>Resources</h3>
            <Link href="/#news">News &amp; insights</Link>
            <Link href="/#media-library">Product gallery</Link>
            <a href={brochure} download>
              X40 brochure <Arrow angle={-45} />
            </a>
            <Link href={deck}>Investor briefing</Link>
          </div>
          <div>
            <h3>Get in touch</h3>
            <a href={"mailto:" + email}>{email}</a>
            <a href="tel:+916005173806">+91 60051 73806</a>
            <Link href="/contact?topic=support">Product support</Link>
          </div>
        </div>
        <div className="fine">
          <span>© {new Date().getFullYear()} URC Robotics</span>
          <span>Jammu &amp; Rajkot, India</span>
        </div>
      </div>
    </footer>
  );
}
