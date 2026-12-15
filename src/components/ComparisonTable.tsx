import { COMPARISONS } from '../data/mockData';

export function ComparisonTable() {
  return (
    <section id="comparison" className="py-16 scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6">
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center">
        Which download method fits your project?
      </h2>
      <dl className="mt-10 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
        {COMPARISONS.map(row => (
          <div key={row.task} className="grid sm:grid-cols-3 gap-3 p-6">
            <dt className="font-bold">{row.task}</dt>
            <dd className="sm:col-span-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <strong className="block mb-1 text-blue-700 dark:text-blue-300">{row.method}</strong>
              {row.reason}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
