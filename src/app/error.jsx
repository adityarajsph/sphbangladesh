'use client';

import Button from '@/components/ui/Button';

export default function Error({ error, reset }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
        Something went wrong
      </p>
      <h1 className="mt-3 font-heading text-3xl font-bold text-slate-900">
        We could not load this page cleanly
      </h1>
      <p className="mt-3 text-base text-slate-600">
        {error?.message || 'An unexpected error occurred while rendering this section.'}
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => reset()}>Try Again</Button>
        <Button href="/" variant="secondary">
          Return Home
        </Button>
      </div>
    </section>
  );
}
