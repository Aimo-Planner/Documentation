import type { SVGProps } from 'react';

/** The Aimo app icon: a white checkmark on a blue tile (same path and color as the Android launcher icon). */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  // Flat fill on purpose: no gradient `id`, so the logo can render several times per page
  // (sidebar + mobile header) without duplicate-id clashes.
  return (
    <svg viewBox="0 0 108 108" width="1em" height="1em" aria-hidden="true" {...props}>
      <rect width="108" height="108" rx="30" fill="#4f8eea" />
      <path
        d="M36 55.5 48.5 68 73 40"
        fill="none"
        stroke="#fff"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark className="size-6 shrink-0" />
      <span className="text-[0.95rem] font-semibold tracking-tight">Aimo</span>
    </span>
  );
}
