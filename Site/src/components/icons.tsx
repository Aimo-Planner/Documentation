import type { ComponentType, SVGProps } from 'react';

/**
 * Icon set drawn on a consistent 32px grid with rounded strokes.
 * Calendar, Bell, Document, Account and Complete Task come directly from the Aimo app assets.
 */
type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      width="1em"
      height="1em"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconBook(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H14a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6.5A2.5 2.5 0 0 1 27 6.5V25a2 2 0 0 1-2 2h-7a3 3 0 0 0-2 1 3 3 0 0 0-2-1H7a2 2 0 0 1-2-2V6.5Z" />
      <path d="M16 5v23" />
    </Svg>
  );
}

export function IconGlobe(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="16" cy="16" r="12" />
      <path d="M4.5 16h23" />
      <path d="M16 4c3.5 3.4 5.2 7.5 5.2 12S19.5 24.6 16 28c-3.5-3.4-5.2-7.5-5.2-12S12.5 7.4 16 4Z" />
    </Svg>
  );
}

export function IconFlag(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 29V4" />
      <path d="M7 5h17l-3.5 6.5L24 18H7" />
    </Svg>
  );
}

export function IconTask(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M11 15.125 15.6364 20 28 7" strokeWidth={2.75} />
      <path d="M28 16v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h13.5" />
    </Svg>
  );
}

export function IconLock(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 14h18v12a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V14Z" />
      <path d="M11 14V9.5a5 5 0 0 1 10 0V14" />
      <path d="M16 20v3" />
    </Svg>
  );
}

export function IconShield(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m16 3 11 4v8c0 7-4.5 11.5-11 14C9.5 26.5 5 22 5 15V7l11-4Z" />
      <path d="m11.5 15.5 3.5 3.5 6-7" />
    </Svg>
  );
}

export function IconHelp(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="16" cy="16" r="12.5" />
      <path d="M12.5 12.5a3.5 3.5 0 1 1 5 3.2c-1 .6-1.5 1.2-1.5 2.3" />
      <path d="M16 22.75v.25" strokeWidth={3} />
    </Svg>
  );
}

export function IconDocument(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M26 13.8281V26a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h6.1719a3 3 0 0 1 1.4137.5856l8.8288 8.8288A3 3 0 0 1 26 13.8281Z" />
      <path d="M16 3.5V11a2 2 0 0 0 2 2h7.5" />
    </Svg>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 5h20a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" />
      <path d="M8 3v2M24 3v2M29 10H3" />
      <path d="M9 19h.1M16 19h.1M23 19h.1M9 24h.1M16 24h.1" strokeWidth={3.5} />
    </Svg>
  );
}

export function IconBell(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 28.5h8" />
      <path d="M6.5 23.5a1 1 0 0 1-.8-1.6C6.7 20.6 8 18.1 8 14a8 8 0 0 1 16 0c0 4.1 1.3 6.6 2.3 7.9a1 1 0 0 1-.8 1.6h-19Z" />
    </Svg>
  );
}

export function IconKey(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20.4211 19.1579C24.6068 19.1579 28 15.7647 28 11.5789 28 7.3932 24.6068 4 20.4211 4c-4.1858 0-7.579 3.3932-7.579 7.5789 0 1.1121.2395 2.1682.6699 3.1196L4 24.2105V28h3.7895v-2.5263h2.5263v-2.5264h2.5263l4.4593-4.4593c.9514.4304 2.0076.6699 3.1197.6699Z" />
      <path d="M23.3333 8.6667 22 10" strokeWidth={2} />
    </Svg>
  );
}

export function IconCloud(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 26a6.5 6.5 0 0 1-1-12.9A8.5 8.5 0 0 1 24 11.8 7.1 7.1 0 0 1 23 26H9Z" />
    </Svg>
  );
}

export function IconSparkle(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m14 4 2.6 7.4L24 14l-7.4 2.6L14 24l-2.6-7.4L4 14l7.4-2.6L14 4Z" />
      <path d="M25 19v7M21.5 22.5h7" />
    </Svg>
  );
}

export function IconMic(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 3a4 4 0 0 1 4 4v8a4 4 0 0 1-8 0V7a4 4 0 0 1 4-4Z" />
      <path d="M8 14a8 8 0 0 0 16 0M16 22v6M11 28h10" />
    </Svg>
  );
}

export function IconChart(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 27V16M14 27V6M22 27V12M29 27H3" />
    </Svg>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 4v16M9.5 14 16 20.5 22.5 14M5 26h22" />
    </Svg>
  );
}

export function IconTrash(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 8h22M12 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M8 8l1.2 18a3 3 0 0 0 3 2.8h7.6a3 3 0 0 0 3-2.8L24 8M13 13v10M19 13v10" />
    </Svg>
  );
}

export function IconDatabase(props: IconProps) {
  return (
    <Svg {...props}>
      <ellipse cx="16" cy="8" rx="11" ry="4" />
      <path d="M5 8v16c0 2.2 4.9 4 11 4s11-1.8 11-4V8M5 16c0 2.2 4.9 4 11 4s11-1.8 11-4" />
    </Svg>
  );
}

export function IconEye(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2 16s5-9 14-9 14 9 14 9-5 9-14 9S2 16 2 16Z" />
      <circle cx="16" cy="16" r="4" />
    </Svg>
  );
}

export function IconServer(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="5" width="24" height="9" rx="2.5" />
      <rect x="4" y="18" width="24" height="9" rx="2.5" />
      <path d="M9 9.5h.1M9 22.5h.1" strokeWidth={3.5} />
    </Svg>
  );
}

export function IconAlert(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 4 29 27H3L16 4Z" />
      <path d="M16 13v6" />
      <path d="M16 23.25v.25" strokeWidth={3} />
    </Svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="16" cy="16" r="12.5" />
      <path d="M16 8.5V16l5 3" />
    </Svg>
  );
}

export function IconSliders(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 9h14M23 9h4M5 16h6M15 16h12M5 23h16M25 23h2" />
      <circle cx="21" cy="9" r="2.2" />
      <circle cx="13" cy="16" r="2.2" />
      <circle cx="23" cy="23" r="2.2" />
    </Svg>
  );
}

export function IconScale(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 5v22M9 27h14M6 10h20" />
      <path d="m7 10-3 8a4 4 0 0 0 6 0l-3-8ZM25 10l-3 8a4 4 0 0 0 6 0l-3-8Z" />
    </Svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <Svg {...props} strokeWidth={2.75}>
      <path d="M5 16h22M19 8l8 8-8 8" />
    </Svg>
  );
}

/** Icons referenced by name in `meta.json` and frontmatter (`icon: "Book"`). Inherit `currentColor` for crisp sidebar styling. */
export const icons = {
  Book: IconBook,
  Flag: IconFlag,
  Task: IconTask,
  Lock: IconLock,
  Shield: IconShield,
  Help: IconHelp,
  Document: IconDocument,
  Calendar: IconCalendar,
  Bell: IconBell,
  Key: IconKey,
  Cloud: IconCloud,
  Sparkle: IconSparkle,
  Mic: IconMic,
  Chart: IconChart,
  Download: IconDownload,
  Trash: IconTrash,
  Database: IconDatabase,
  Eye: IconEye,
  Server: IconServer,
  Alert: IconAlert,
  Clock: IconClock,
  Sliders: IconSliders,
  Scale: IconScale,
} satisfies Record<string, ComponentType<IconProps>>;

/** Icon components made available to MDX. */
export const mdxIcons = {
  IconBook,
  IconFlag,
  IconTask,
  IconLock,
  IconShield,
  IconHelp,
  IconDocument,
  IconCalendar,
  IconBell,
  IconKey,
  IconCloud,
  IconSparkle,
  IconMic,
  IconChart,
  IconDownload,
  IconTrash,
  IconDatabase,
  IconEye,
  IconServer,
  IconAlert,
  IconClock,
  IconSliders,
  IconScale,
};
