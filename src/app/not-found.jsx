import Button from '@/components/ui/Button';

export const metadata = {
  title: 'Page Not Found',
  description: 'The requested page on SPH Bangladesh could not be found.',
};

export default function NotFound() {
  return (
    <section className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-navy-900">
          404 · Page Not Found
        </span>
        <h1 className="mt-5 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
          This page has moved or does not exist
        </h1>
        <p className="mt-3.5 text-base leading-relaxed text-slate-600">
          Use the links below to explore MBBS abroad destinations from Bangladesh, check partner
          universities, or request a written fee sheet from our Dhaka desk.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/">Back to Home</Button>
          <Button href="/countries" variant="secondary">
            Explore Countries
          </Button>
          <Button href="/universities" variant="secondary">
            Partner Universities
          </Button>
        </div>
      </div>
    </section>
  );
}
