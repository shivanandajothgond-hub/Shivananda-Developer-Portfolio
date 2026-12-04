import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_RECORD, PROFILE } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-slate-800/70 bg-[#080D18] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-400">Education</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Academic Foundation
            </h2>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-800/80 bg-[#0E1525] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Degree Header */}
              <div className="lg:col-span-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-400">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-400">
                      {EDUCATION_RECORD.institution}
                      <span className="mx-2 text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-400 tabular-nums">Class of {EDUCATION_RECORD.graduationYear}</span>
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                      {EDUCATION_RECORD.degree}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Pursuing undergraduate engineering studies in Computer Science and Engineering at{' '}
                      {EDUCATION_RECORD.institution}, building practical competence across algorithms, relational
                      databases, and web application development.
                    </p>
                  </div>
                </div>

                {/* Key Coursework as clean unboxed list */}
                <div className="mt-8 border-t border-slate-800/80 pt-6">
                  <h4 className="text-sm font-semibold text-slate-200">Core Academic Focus</h4>
                  <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {EDUCATION_RECORD.coursework.map((course) => (
                      <li key={course} className="text-sm text-slate-300">
                        <span className="mr-2 text-blue-500" aria-hidden="true">
                          /
                        </span>
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Clean Tabular Metrics */}
              <div className="border-t border-slate-800/80 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-slate-800/80 lg:pt-0 lg:pl-8">
                <dl className="divide-y divide-slate-800/80">
                  <div className="py-4 first:pt-0">
                    <dt className="text-xs font-medium text-slate-400">Cumulative GPA</dt>
                    <dd className="mt-1 font-display text-3xl font-bold text-white tabular-nums">
                      {EDUCATION_RECORD.cgpa}{' '}
                      <span className="text-base font-normal text-slate-400">/ {PROFILE.cgpaScale}</span>
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-xs font-medium text-slate-400">Expected Graduation</dt>
                    <dd className="mt-1 font-display text-xl font-semibold text-slate-100 tabular-nums">
                      {EDUCATION_RECORD.graduationYear}
                    </dd>
                  </div>
                  <div className="py-4 last:pb-0">
                    <dt className="text-xs font-medium text-slate-400">University</dt>
                    <dd className="mt-1 text-base font-medium text-slate-100">{EDUCATION_RECORD.institution}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
