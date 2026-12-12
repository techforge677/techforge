import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

const commonProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true as const,
});

export function ArrowUpRightIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M7 17L17 7M9 7H17V15" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M4.5 12H19.5M14 6.5L19.5 12L14 17.5" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M19.5 12H4.5M10 6.5L4.5 12L10 17.5" />
    </svg>
  );
}

export function CheckIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M5 12.5L9.5 17L19 7.5" />
    </svg>
  );
}

export function MailIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M4.5 7L12 12.8L19.5 7" />
    </svg>
  );
}

export function PhoneIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M6.2 4.5H9.4L10.8 8.3L8.8 9.8C9.9 12.1 11.9 14.1 14.2 15.2L15.7 13.2L19.5 14.6V17.8C19.5 18.8 18.7 19.6 17.7 19.5C10.4 18.9 5.1 13.6 4.5 6.3C4.4 5.3 5.2 4.5 6.2 4.5Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16.5M8 7.5V7.6M12 16.5V10.5M12 12.5C12 11.1 13.1 10.2 14.3 10.2C15.5 10.2 16.2 11.1 16.2 12.6V16.5" />
    </svg>
  );
}

export function FacebookIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M14.5 8H13C12 8 11.5 8.6 11.5 9.6V17M9.5 12H14.5" />
    </svg>
  );
}

export function MenuIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M4 8H20M4 16H16" />
    </svg>
  );
}

export function CloseIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}

export function DownloadIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...commonProps(size, className)}>
      <path d="M12 4.5V14.5M8 10.8L12 14.8L16 10.8M4.5 18.5H19.5" />
    </svg>
  );
}
