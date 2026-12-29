import { Arrow } from "./Brand";
export type SocialPlatform = "linkedin" | "youtube" | "instagram";

export const SOCIAL_PROFILES = [
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/urc-robotics",
  },
  {
    platform: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@urcrobotics",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/urcrobotics/",
  },
] as const;

export function SocialIcon({
  platform,
  className = "h-4 w-4",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {platform === "instagram" ? (
        <g>
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle
            cx="12"
            cy="12"
            r="4.4"
            stroke="currentColor"
            strokeWidth="2.1"
            fill="none"
          />
          <circle cx="17.75" cy="6.3" r="1.3" />
        </g>
      ) : platform === "youtube" ? (
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
      ) : (
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.96V9.2h2.97v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85h-2.97V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.47V9.2h2.85v1.3h.04c.4-.76 1.37-1.55 2.82-1.55 3.01 0 3.57 1.98 3.57 4.56v5.24Z" />
      )}
    </svg>
  );
}

export function SocialLinks({
  placement,
}: {
  placement: "home" | "footer" | "menu";
}) {
  return (
    <div
      className={"channels channels-" + placement}
      role="group"
      aria-label="Follow URC Robotics"
    >
      {SOCIAL_PROFILES.map(({ platform, label, href }) => (
        <a
          key={platform}
          href={href}
          className={"channel " + platform}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"URC Robotics on " + label + " (opens in a new tab)"}
        >
          <SocialIcon platform={platform} className="networkIcon" />
          <span>{label}</span>
          <Arrow angle={-45} />
        </a>
      ))}
    </div>
  );
}
