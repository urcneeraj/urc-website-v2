"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { SocialLinks } from "./SocialLinks";
import { nav, demo, brochure } from "../lib/catalog";
import { Action, Logo, Arrow } from "./Brand";
export default function Navbar() {
  const path = usePathname();
  const firstPath = useRef(path);
  function goBack(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
      return;
    const navigation = (
      window as Window & { navigation?: { canGoBack: boolean } }
    ).navigation;
    const internal =
      firstPath.current !== path ||
      document.referrer.startsWith(location.origin + "/");
    if (navigation?.canGoBack ?? (internal && history.length > 1)) {
      event.preventDefault();
      history.back();
    }
  }
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    function dismiss(e: PointerEvent) {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <header
      ref={bar}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
          if (!open) (e.target as HTMLElement).blur();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="shell bar">
        <div className="brandGroup">
          {path !== "/" && (
            <Link
              href={path.startsWith("/solutions/") ? "/#industries" : "/"}
              aria-label="Back"
              className="backLink"
              onClick={goBack}
            >
              <Arrow angle={180} />
              <span>Back</span>
            </Link>
          )}
          <Logo />
        </div>
        <nav aria-label="Main" id="navigation" className={open ? "opened" : ""}>
          <SocialLinks placement="menu" />
          {nav.map((n) => (
            <div className="navgroup" key={n.label}>
              <Link href={n.href}>
                {n.label}
                {n.items && (
                  <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                    <path
                      d="m2 5 5 5 5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                )}
              </Link>
              {n.items && (
                <div className="flyout">
                  {n.items.map(([label, to]) =>
                    to === brochure ? (
                      <a href={to} download key={label}>
                        {label}
                        <Arrow angle={90} />
                      </a>
                    ) : (
                      <Link key={label} href={to}>
                        {label}
                        <Arrow angle={-45} />
                      </Link>
                    ),
                  )}
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" className="mobileContact">
            Contact us
          </Link>
        </nav>
        <div className="barRight">
          <Link href="/contact" className="contactLink">
            Contact us
          </Link>
          <Action href={demo} variant="ink" angle={-45}>
            Book a demo
          </Action>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            className="toggle"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
            ref={menu}
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden
            >
              <path d={open ? "M4 4L20 20M20 4L4 20" : "M1 8H23M1 16H23"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
