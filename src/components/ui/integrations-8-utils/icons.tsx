import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const Icons = {
  Figma: (props: IconProps) => (
    <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
      <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  ),

  Photoshop: (props: IconProps) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="14" fill="#001E36" />
      <path
        d="M17 44V20h9.4c3.4 0 5.9.7 7.5 2.1 1.6 1.4 2.4 3.4 2.4 6 0 2.7-.8 4.8-2.5 6.3-1.7 1.5-4.2 2.2-7.6 2.2h-4.1V44H17Zm5.1-11.4h3.9c1.8 0 3.1-.4 3.9-1.1.8-.7 1.2-1.8 1.2-3.2 0-1.4-.4-2.5-1.2-3.2-.8-.7-2.1-1-3.8-1h-4v8.5Zm23.1 11.9c-2 0-3.8-.3-5.3-1-1.5-.6-2.7-1.6-3.5-2.8l3.2-2.7c.7.9 1.5 1.6 2.4 2 .9.4 2 .6 3.1.6 1.2 0 2-.2 2.6-.6.6-.4.9-.9.9-1.6 0-.6-.2-1-.6-1.4-.4-.3-1.1-.6-2.2-.9l-2.3-.5c-1.9-.4-3.4-1.1-4.3-2-.9-.9-1.4-2.1-1.4-3.6 0-1.2.3-2.2 1-3.1.6-.9 1.5-1.6 2.7-2.1 1.2-.5 2.5-.7 4.1-.7 1.8 0 3.4.3 4.7.9 1.3.6 2.3 1.4 3 2.5l-3.1 2.6c-.5-.7-1.2-1.3-2-1.7-.8-.4-1.7-.6-2.6-.6-1 0-1.8.2-2.3.6-.5.4-.8.9-.8 1.5 0 .6.2 1 .6 1.3.4.3 1.1.6 2.1.8l2.4.5c2 .4 3.5 1.1 4.4 2.1.9.9 1.4 2.1 1.4 3.6 0 1.3-.3 2.4-1 3.3-.7.9-1.6 1.7-2.9 2.2-1.3.5-2.8.8-4.6.8Z"
        fill="#31A8FF"
      />
    </svg>
  ),

  Cursor: (props: IconProps) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M32 6L56 19.8v24.4L32 58 8 44.2V19.8L32 6Z" fill="#111827" />
      <path d="M32 6L56 19.8 32 32 8 19.8 32 6Z" fill="#2270C9" fillOpacity="0.88" />
      <path d="M32 32v26L8 44.2V19.8L32 32Z" fill="#1E293B" />
      <path d="M56 19.8v24.4L32 58V32l24-12.2Z" fill="#0F172A" />
      <path d="M32 16l15 8.6L32 33.2 17 24.6 32 16Z" fill="#F7F9FC" />
    </svg>
  ),

  Claude: (props: IconProps) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="64" height="64" rx="16" fill="#111827" />
      <g stroke="#2270C9" strokeWidth="4.2" strokeLinecap="round">
        <line x1="32" y1="12" x2="32" y2="52" />
        <line x1="12" y1="32" x2="52" y2="32" />
        <line x1="17.8" y1="17.8" x2="46.2" y2="46.2" />
        <line x1="46.2" y1="17.8" x2="17.8" y2="46.2" />
      </g>
      <circle cx="32" cy="32" r="6" fill="#F7F9FC" />
    </svg>
  ),

  Gemini: (props: IconProps) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="gemini-sky" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2270C9" />
          <stop offset="100%" stopColor="#18559C" />
        </linearGradient>
      </defs>
      <path
        d="M32 4C33.8 19.6 44.4 30.2 60 32C44.4 33.8 33.8 44.4 32 60C30.2 44.4 19.6 33.8 4 32C19.6 30.2 30.2 19.6 32 4Z"
        fill="url(#gemini-sky)"
      />
    </svg>
  ),
};
