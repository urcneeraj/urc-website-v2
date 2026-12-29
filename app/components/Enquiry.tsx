"use client";

import { useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { fieldLimits } from "@/lib/contact/sanitize";
// Public form routing identifier; not an account API secret.
const FORM_ACCESS_KEY = "63f508b2-ab43-4a2d-bd0a-a3f473b8fbc0";

import { useSearchParams } from "next/navigation";
const topics = {
  demo: "X40 demo",
  serving: "Serving robot demo",
  pricing: "Pricing and rentals",
  support: "Product support",
  investor: "Investor deck and briefing",
  other: "General enquiry",
};
export default function Enquiry() {
  const topic = useSearchParams().get("topic") || "other";
  const current = Object.hasOwn(topics, topic)
    ? (topic as keyof typeof topics)
    : "other";
  return <Form key={current} initial={current} />;
}
function Form({ initial }: { initial: keyof typeof topics }) {
  const [topic, setTopic] = useState(initial);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef<HCaptcha>(null);
  const submittingRef = useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    if (!captchaToken) {
      setError("Please complete the human verification before sending.");
      return;
    }
    setError(null);
    setSuccess(false);
    const form = event.currentTarget;
    const fd = new FormData(form);
    if (String(fd.get("botcheck") ?? "").trim()) {
      setError("Submission rejected.");
      return;
    }
    if (!String(fd.get("message") || "").trim()) {
      setError("Please enter a message.");
      return;
    }
    fd.set("access_key", FORM_ACCESS_KEY);
    fd.set("subject", "URC Robotics | " + topics[topic]);
    fd.set("h-captcha-response", captchaToken);
    submittingRef.current = true;
    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(fd)),
        signal: AbortSignal.timeout(25000),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });
      if (res.status === 429) {
        setError(
          "Too many attempts. Please wait a minute before trying again.",
        );
        return;
      }
      let data: {
        success?: boolean;
        message?: string;
        error?: string;
        apiVersion?: string;
      };
      try {
        data = (await res.json()) as typeof data;
      } catch {
        setError(
          "We could not send your enquiry. Please try again later or email urcrobotics@gmail.com.",
        );
        return;
      }
      if (!res.ok || data.success !== true) {
        setError(
          data.message ??
            "Could not send. Please try again or email us directly.",
        );
        return;
      }
      form.reset();
      setSuccess(true);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      submittingRef.current = false;
      setCaptchaToken("");
      captchaRef.current?.resetCaptcha();
      setSending(false);
    }
  }

  return (
    <form
      onInput={() => setSuccess(false)}
      onSubmit={handleSubmit}
      className="enquiry"
    >
      <h2>
        {topic === "investor"
          ? "Request the investor deck"
          : topic === "demo" || topic === "serving"
            ? "Book a demo"
            : "Send an enquiry"}
      </h2>
      <input
        type="text"
        hidden
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
      />
      <fieldset disabled={sending}>
        <label>
          How can we help?
          <select
            name="interest"
            value={topics[topic]}
            onChange={(e) => {
              setError(null);
              setTopic(
                (Object.keys(topics) as (keyof typeof topics)[]).find(
                  (k) => topics[k] === e.target.value,
                ) ?? "other",
              );
              setSuccess(false);
            }}
          >
            {Object.values(topics).map((label) => (
              <option key={label}>{label}</option>
            ))}
          </select>
        </label>
        <div className="fields">
          <label>
            Name
            <input
              autoComplete="name"
              name="name"
              required
              maxLength={fieldLimits.nameMax}
              pattern=".*\S.*"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              autoComplete="email"
              type="email"
              required
              maxLength={fieldLimits.emailMax}
            />
          </label>
          <label>
            Phone (optional)
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={fieldLimits.phoneMax}
            />
          </label>
          <label>
            Company (optional)
            <input
              name="company"
              autoComplete="organization"
              maxLength={fieldLimits.companyMax}
            />
          </label>
        </div>
        <label>
          Message
          <textarea
            name="message"
            required
            rows={4}
            maxLength={fieldLimits.messageMax}
            placeholder={
              topic === "investor"
                ? "What would you like to know about URC Robotics?"
                : "Tell us how we can help."
            }
          />
        </label>
        <HCaptcha
          ref={captchaRef}
          sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
          reCaptchaCompat={false}
          size="compact"
          onVerify={(token) => {
            setCaptchaToken(token);
            setError(null);
            setSuccess(false);
          }}
          onExpire={() => setCaptchaToken("")}
          onError={() => {
            setCaptchaToken("");
            setError("Verification unavailable. Please email us directly.");
          }}
        />
      </fieldset>
      {error && <p role="alert">{error}</p>}
      {success && (
        <p role="status">Thank you. Your enquiry was submitted successfully.</p>
      )}
      <button className="btn ink" disabled={sending} type="submit">
        {sending ? "Sending…" : "Send enquiry"}
      </button>
      <p>
        Web3Forms processes this enquiry. For attachments or help sending your
        message, <a href="mailto:urcrobotics@gmail.com">email us directly</a>.
      </p>
    </form>
  );
}
