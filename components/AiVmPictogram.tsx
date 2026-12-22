import React, { useId } from "react";

interface AiVmPictogramProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}

export function AiVmPictogram({
  size = 44,
  className,
  style,
  label,
}: AiVmPictogramProps) {
  const uid = useId().replace(/:/g, "");
  const strokeGradId = `ai-vm-stroke-${uid}`;
  const fillGradId = `ai-vm-fill-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={{ display: "block", flexShrink: 0, ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent-teal, #7dd3c0)" />
          <stop offset="100%" stopColor="var(--accent-blue, #5b9bd5)" />
        </linearGradient>
        <linearGradient id={fillGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7dd3c0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#5b9bd5" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <path
        d="M32 4L54 12.5V30.5C54 44.5 44.6 55.2 32 60C19.4 55.2 10 44.5 10 30.5V12.5L32 4Z"
        fill={`url(#${fillGradId})`}
        stroke={`url(#${strokeGradId})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect
        x="19"
        y="18"
        width="26"
        height="19"
        rx="3.5"
        stroke="var(--text-primary, #e8f1f5)"
        strokeWidth="2"
        fill="var(--bg-color, #0a0f1a)"
        fillOpacity="0.72"
      />
      <path
        d="M32 21.5L34.1 25.9L38.5 27.5L34.1 29.1L32 33.5L29.9 29.1L25.5 27.5L29.9 25.9L32 21.5Z"
        fill={`url(#${strokeGradId})`}
      />
      <circle cx="23.5" cy="27.5" r="1.4" fill="var(--accent-teal, #7dd3c0)" />
      <circle cx="40.5" cy="27.5" r="1.4" fill="var(--accent-blue, #5b9bd5)" />
      <line
        x1="32"
        y1="37"
        x2="32"
        y2="42.5"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="21"
        y="42.5"
        width="22"
        height="6"
        rx="2.5"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="1.8"
        fill="var(--bg-color, #0a0f1a)"
        fillOpacity="0.75"
      />
      <circle cx="25.5" cy="45.5" r="1.2" fill="var(--accent-teal, #7dd3c0)" />
      <line
        x1="29.5"
        y1="45.5"
        x2="39"
        y2="45.5"
        stroke="var(--text-secondary, #8899a6)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
