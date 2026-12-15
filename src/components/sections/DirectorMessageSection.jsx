import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function DirectorMessageSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[3/2] max-w-lg overflow-hidden rounded-panel border border-slate-200 bg-navy-900 shadow-card">
            <Image
              src="/images/about/director-portrait.jpg"
              alt="Dr. Shubham, Managing Director of Study Palace Hub"
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-green">
            <span className="inline-block h-0.5 w-6 bg-brand-gradient" aria-hidden="true" />
            <span>Message From the Managing Director</span>
          </div>

          <h2 className="font-heading text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
            Sending a Son or Daughter Abroad Requires Straight Answers, Not Sales Scripts
          </h2>

          <blockquote className="mt-5 border-l-4 border-brand-green pl-5 text-base leading-relaxed text-slate-700">
            “Over more than ten years at Study Palace Hub, I have sat with hundreds of fathers and
            mothers worried about two things: whether the university degree will stand up back home,
            and who will look after their child during a harsh first winter. That is why we opened
            our own support office in Samara and why SPH Bangladesh puts every BDT and USD fee on
            paper before a single form is signed.”
          </blockquote>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <div>
              <p className="font-heading text-base font-bold text-navy-900">Dr. Shubham</p>
              <p className="text-xs font-medium text-slate-600">
                Managing Director, Study Palace Hub · Parent Group Leadership
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/about" variant="secondary" size="sm">
                <span>About Our Leadership</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Link
                href="/contact"
                className="inline-flex items-center text-sm font-semibold text-brand-blue hover:underline"
              >
                Visit Dhaka Desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
