export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-busy="true" aria-live="polite">
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-48 rounded bg-slate-200" />
        <div className="h-10 w-2/3 rounded bg-slate-200" />
        <div className="h-5 w-1/2 rounded bg-slate-100" />
        <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-3">
          <div className="h-56 rounded-card bg-slate-100" />
          <div className="h-56 rounded-card bg-slate-100" />
          <div className="h-56 rounded-card bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
