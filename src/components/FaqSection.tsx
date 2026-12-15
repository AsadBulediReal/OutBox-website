import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/mockData';

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Accounts, transfers and verification
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Got questions about file verification, Dropbox limits, or security? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <details
              name="faq"
              open={idx === 0}
              key={faq.q}
              className="group rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 transition overflow-hidden shadow-sm dark:shadow-lg"
            >
              <summary
                className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60 transition"
              >
                <span className="font-bold text-slate-900 dark:text-white text-base sm:text-lg">
                  {faq.q}
                </span>
                <div
                  className="w-8 h-8 flex items-center justify-center transition-transform group-open:rotate-180 text-blue-600 dark:text-blue-400"
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </summary>

              <div className="px-6 pb-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800/80 pt-4">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
