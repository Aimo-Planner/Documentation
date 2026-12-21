import Link from 'next/link';
import {
  IconArrowRight,
  IconBook,
  IconDocument,
  IconHelp,
  IconLock,
  IconShield,
  IconTask,
} from '@/components/icons';
import { LogoMark } from '@/components/logo';
import { docsRoute, mainSiteUrl } from '@/lib/shared';

const sections = [
  {
    title: 'Getting Started',
    description: 'What Aimo is, and how to create an account and sign in.',
    href: `${docsRoute}/getting-started`,
    icon: <IconBook className="text-[#4f8eea]" />,
  },
  {
    title: 'Using Aimo',
    description: 'Tasks, reminders, calendar, voice input, Aimo Cloud and Aimo AI.',
    href: `${docsRoute}/using-aimo/tasks`,
    icon: <IconTask className="text-[#1fa6f7]" />,
  },
  {
    title: 'Privacy & Permissions',
    description: 'Every data-sharing choice, what it does, and how to change it.',
    href: `${docsRoute}/privacy-and-permissions`,
    icon: <IconLock className="text-[#7c5cff]" />,
  },
  {
    title: 'Security & Data Handling',
    description: 'How the server stores, encrypts and protects your data.',
    href: `${docsRoute}/security`,
    icon: <IconShield className="text-[#2f9a49]" />,
  },
  {
    title: 'Help',
    description: 'FAQ, troubleshooting, contact and the changelog.',
    href: `${docsRoute}/help/faq`,
    icon: <IconHelp className="text-[#d99b00]" />,
  },
  {
    title: 'Legal',
    description: 'Privacy Policy, Terms of Service, third-party services and the DPA.',
    href: `${docsRoute}/legal/privacy-policy`,
    icon: <IconDocument className="text-fd-foreground/75" />,
  },
];

const glance = [
  { label: 'Anonymous analytics', note: 'Opt out anytime', on: true },
  { label: 'Aimo Cloud', note: 'On when signed in', on: true },
  { label: 'Calendar access', note: 'Off until you allow', on: false },
  { label: 'Microphone & voice', note: 'Off until you allow', on: false },
  { label: 'Notifications', note: 'Off until you allow', on: false },
];

const facts = [
  { value: 'AES-256-GCM', label: 'Synced content is encrypted before it is stored.' },
  { value: '3 regions', label: 'Europe (GDPR), United States or Global. Your choice at sign-up.' },
  { value: '7 days', label: 'After you delete your account, backups expire within a week.' },
  { value: 'Never sold', label: 'Your personal data is not sold or used for advertising.' },
];

function Switch({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-[1.35rem] w-9 shrink-0 items-center rounded-full transition-colors ${
        on ? 'bg-fd-primary' : 'bg-fd-border'
      }`}
    >
      <span
        className={`absolute size-4 rounded-full bg-white shadow-xs ${on ? 'left-[1.15rem]' : 'left-[0.18rem]'}`}
      />
    </span>
  );
}

export default function HomePage() {
  return (
    <div className="relative flex-1 overflow-x-clip bg-fd-card">
      {/* Main floating panel echoing the Spacious docs shell */}
      <div className="mx-auto my-3 max-w-[1280px] px-3 sm:my-4 sm:px-4">
        <div className="overflow-hidden rounded-2xl border border-fd-border bg-fd-background shadow-xs">
          {/* Hero */}
          <section className="relative isolate border-b border-fd-border">
            <div aria-hidden="true" className="aimo-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-80" />

            <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-16 md:py-20 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col items-start">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3 py-1 text-xs font-medium text-fd-muted-foreground">
                  <span className="size-1.5 rounded-full bg-[#4f8eea]" aria-hidden="true" />
                  Aimo Documentation
                </span>
                <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
                  Your tasks. Your data.{' '}
                  <span className="text-fd-primary">Your control.</span>
                </h1>
                <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-fd-muted-foreground sm:text-[1.0625rem]">
                  Aimo is a task manager for Android. Read how to use every feature, and see exactly how your data,
                  encryption, and permissions are handled.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={docsRoute}
                    className="group inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground shadow-xs transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
                  >
                    Read the docs
                    <IconArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={`${docsRoute}/privacy-and-permissions`}
                    className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-4 py-2.5 text-sm font-medium transition hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
                  >
                    Privacy & Permissions
                  </Link>
                </div>
              </div>

              {/* Glance preview card */}
              <div className="w-full rounded-2xl border border-fd-border bg-fd-card p-2">
                <div className="flex items-center justify-between px-3 pb-2.5 pt-2">
                  <div className="flex items-center gap-2">
                    <LogoMark className="size-5" />
                    <p className="text-xs font-semibold tracking-tight">Your data at a glance</p>
                  </div>
                  <Link
                    href={`${docsRoute}/privacy-and-permissions`}
                    className="text-xs font-medium text-fd-primary hover:underline"
                  >
                    All choices
                  </Link>
                </div>
                <ul className="divide-y divide-fd-border overflow-hidden rounded-xl border border-fd-border bg-fd-background">
                  {glance.map((row) => (
                    <li key={row.label} className="flex items-center justify-between gap-4 px-3.5 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{row.label}</p>
                        <p className="text-xs text-fd-muted-foreground">{row.note}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-fd-muted-foreground">{row.on ? 'On' : 'Off'}</span>
                        <Switch on={row.on} />
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="px-3 pb-1.5 pt-2.5 text-xs text-fd-muted-foreground">
                  Every choice is optional and can be changed at any time.
                </p>
              </div>
            </div>
          </section>

          {/* Sections grid */}
          <section className="mx-auto max-w-5xl px-6 py-14">
            <div className="mb-7">
              <h2 className="text-xl font-semibold tracking-[-0.02em]">Explore the documentation</h2>
              <p className="mt-1 text-sm text-fd-muted-foreground">
                Jump straight to a guide, data-sharing controls, security architecture, or legal terms.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => (
                <Link
                  key={section.title}
                  href={section.href}
                  className="group flex flex-col gap-3 rounded-xl border border-fd-border bg-fd-card/70 p-4 transition-colors hover:border-fd-foreground/20 hover:bg-fd-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg border border-fd-border bg-fd-background text-base shadow-2xs">
                    {section.icon}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium">{section.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">{section.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Facts band */}
          <section className="border-t border-fd-border bg-fd-card/50">
            <div className="mx-auto max-w-5xl px-6 py-12">
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.02em]">Privacy you can actually read</h2>
                  <p className="mt-1 max-w-xl text-sm text-fd-muted-foreground">
                    Every page answers the same five questions: what it is, why it is needed, what is collected, what
                    happens if you turn it off, and how to change it.
                  </p>
                </div>
                <Link
                  href={`${docsRoute}/security`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
                >
                  Security overview
                  <IconArrowRight className="size-3.5" />
                </Link>
              </div>
              <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map((fact) => (
                  <div
                    key={fact.value}
                    className="rounded-xl border border-fd-border bg-fd-background p-4"
                  >
                    <dt className="text-lg font-semibold tracking-[-0.02em]">{fact.value}</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-fd-muted-foreground">{fact.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-fd-border px-6 py-6">
            <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 text-xs text-fd-muted-foreground sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <LogoMark className="size-4" />
                <span>&copy; {new Date().getFullYear()} Aimo</span>
              </div>
              <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
                <Link href={`${docsRoute}/legal/privacy-policy`} className="hover:text-fd-foreground">
                  Privacy Policy
                </Link>
                <Link href={`${docsRoute}/legal/terms`} className="hover:text-fd-foreground">
                  Terms of Service
                </Link>
                <Link href={`${docsRoute}/legal/subprocessors`} className="hover:text-fd-foreground">
                  Third-party services
                </Link>
                <a href={mainSiteUrl} className="hover:text-fd-foreground">
                  getaimo.app
                </a>
              </nav>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
