import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found – CardTara',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundRoute() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center dark:bg-zinc-950">
      <p className="font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-zinc-950 dark:text-white">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
        The page or tool you requested does not exist on CardTara.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-xl bg-indigo-600 px-5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
