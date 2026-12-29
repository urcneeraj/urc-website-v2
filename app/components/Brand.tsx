import Image from "next/image";
import Link from "next/link";
export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="URC Robotics home">
      <Image
        src="/urc-logo.png"
        width={121}
        height={53}
        loading="eager"
        alt="URC Robotics"
      />
    </Link>
  );
}
export function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      style={{ transform: "rotate(" + angle + "deg)" }}
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
export function Action({
  href,
  children,
  variant = "primary",
  angle = 0,
}: {
  href: string;
  children: React.ReactNode;
  variant?: string;
  angle?: number;
}) {
  return (
    <Link className={"btn " + variant} href={href}>
      {children}
      <Arrow angle={angle} />
    </Link>
  );
}
