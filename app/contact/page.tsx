import { Suspense } from "react";
import Enquiry from "../components/Enquiry";
import { email } from "../lib/catalog";
export const metadata = {
  title: "Contact & Demo Requests",
  description:
    "Book a robot demo, ask for a quote, get product support or request an investor briefing from URC Robotics.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <main id="main" className="mist">
      <section className="shell block contactPage">
        <div>
          <div className="kicker">Contact URC Robotics</div>
          <h1>Let’s talk.</h1>
          <p>
            Planning a demo? Tell us about your facility, the routes you need to
            cover and your preferred time.
          </p>
          <div className="reach">
            <span>Email</span>
            <a href={"mailto:" + email}>{email}</a>
            <span>Phone</span>
            <a href="tel:+916005173806">+91 60051 73806</a>
            <span>Headquarters</span>Jammu, India<span>Manufacturing</span>
            Rajkot, Gujarat, India
          </div>
        </div>
        <Suspense fallback={<p>Loading enquiry form…</p>}>
          <Enquiry />
        </Suspense>
      </section>
    </main>
  );
}
