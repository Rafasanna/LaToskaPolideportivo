type IconName = "racket" | "ball" | "dumbbell" | "phone" | "pin" | "arrow" | "menu";

export function Icon({ name }: { name: IconName }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "racket") {
    return (
      <svg {...common}>
        <ellipse cx="9" cy="8" rx="5" ry="6.5" />
        <path d="m12.5 13.5 7 7" />
        <path d="m17.5 18.5 2-2" />
        <path d="M6.5 4.5 11.5 12" opacity=".55" />
        <path d="M11.8 4.8 6.2 11" opacity=".55" />
      </svg>
    );
  }

  if (name === "ball") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m12 7 4 3-1.5 5h-5L8 10l4-3Z" />
        <path d="m8 10-3.5.8" />
        <path d="m16 10 3.5.8" />
        <path d="m9.5 15-2 3" />
        <path d="m14.5 15 2 3" />
      </svg>
    );
  }

  if (name === "dumbbell") {
    return (
      <svg {...common}>
        <path d="M5 8v8" />
        <path d="M9 7v10" />
        <path d="M15 7v10" />
        <path d="M19 8v8" />
        <path d="M9 12h6" />
        <path d="M3 10v4" />
        <path d="M21 10v4" />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg {...common}>
        <path d="M7.5 4.5 10 7l-1.7 2.1a11.2 11.2 0 0 0 6.6 6.6L17 14l2.5 2.5-1 3a2 2 0 0 1-2.1 1.3C8.8 19.8 4.2 15.2 3.2 7.6A2 2 0 0 1 4.5 5.5l3-1Z" />
      </svg>
    );
  }

  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M19 10c0 5.2-7 10.5-7 10.5S5 15.2 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.4" />
      </svg>
    );
  }

  if (name === "menu") {
    return (
      <svg {...common}>
        <path d="M7 4h10" />
        <path d="M7 9h10" />
        <path d="M7 14h7" />
        <path d="M7 19h8" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
