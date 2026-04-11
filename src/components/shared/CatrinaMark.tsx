import type { SVGProps } from 'react'

export function CatrinaMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="cmGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a6bff" />
          <stop offset="1" stopColor="#d4a843" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="58" stroke="url(#cmGrad)" strokeWidth="1.5" />
      <path
        d="M60 22c-14 0-24 10-24 24 0 9 4 15 10 19v6h-3v6h4v5h6v4h14v-4h6v-5h4v-6h-3v-6c6-4 10-10 10-19 0-14-10-24-24-24Z"
        stroke="#d4a843"
        strokeWidth="1.4"
        fill="#0a0a0a"
      />
      <circle cx="50" cy="50" r="6" fill="#1a6bff" />
      <circle cx="70" cy="50" r="6" fill="#1a6bff" />
      <circle cx="50" cy="50" r="2.5" fill="#f5f0e8" />
      <circle cx="70" cy="50" r="2.5" fill="#f5f0e8" />
      <path
        d="M52 66c2 2 6 3 8 3s6-1 8-3"
        stroke="#d4a843"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M55 70v4M60 70v4M65 70v4"
        stroke="#d4a843"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M44 40c3-4 8-6 16-6s13 2 16 6"
        stroke="#d4a843"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* marigolds */}
      <g fill="#ff8a0a" opacity="0.9">
        <circle cx="34" cy="34" r="2.5" />
        <circle cx="86" cy="34" r="2.5" />
        <circle cx="30" cy="60" r="2" />
        <circle cx="90" cy="60" r="2" />
      </g>
    </svg>
  )
}
