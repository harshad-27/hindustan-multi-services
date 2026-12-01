"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="font-heading font-bold text-6xl text-forest/10 mb-4">500</p>
        <h1 className="font-heading font-bold text-2xl text-charcoal mb-3">
          Something went wrong
        </h1>
        <p className="text-muted mb-8 text-sm">
          An unexpected error occurred. Please try again.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center h-11 px-6 rounded-md bg-forest text-ivory text-sm font-medium hover:bg-forest-deep transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center h-11 px-6 rounded-md border border-forest text-forest text-sm font-medium hover:bg-forest hover:text-ivory transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
