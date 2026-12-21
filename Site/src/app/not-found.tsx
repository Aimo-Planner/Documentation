import { HomeLayout } from 'fumadocs-ui/layouts/home';
import Link from 'next/link';
import { baseOptions } from '@/lib/layout.shared';

export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-fd-primary">404</p>
        <h1 className="text-4xl font-bold tracking-[-0.03em]">Page not found</h1>
        <p className="max-w-md text-fd-muted-foreground">
          This page doesn&apos;t exist, or it has moved. Try the search, or head back to the docs.
        </p>
        <div className="mt-3 flex gap-3">
          <Link
            href="/docs"
            className="rounded-full bg-fd-primary px-5 py-2.5 text-sm font-semibold text-fd-primary-foreground transition hover:brightness-110"
          >
            Go to the docs
          </Link>
          <Link
            href="/"
            className="rounded-full border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-semibold transition hover:bg-fd-accent"
          >
            Home
          </Link>
        </div>
      </div>
    </HomeLayout>
  );
}
