import { motion } from 'motion/react';
import { EDUCATION_RECORD, PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const facts = [
    { label: 'Full Name', value: PROFILE.name },
    { label: 'Location', value: PROFILE.location },
    { label: 'University', value: EDUCATION_RECORD.institution },
    { label: 'Discipline', value: 'Computer Science and Engineering' },
    { label: 'Graduation Year', value: PROFILE.graduationYear },
    { label: 'Current CGPA', value: `${PROFILE.cgpa} / ${PROFILE.cgpaScale}` },
  ];

  return (
    <section id="about" className="border-b border-slate-800/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-blue-400">About Me</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Grounded in computer science fundamentals, focused on real-world software.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
              <p>
                I am <span className="font-medium text-white">{PROFILE.name}</span>, a final-year Computer Science
                and Engineering student at <span className="font-medium text-white">{PROFILE.university}</span>,
                originally from <span className="font-medium text-white">{PROFILE.location}</span>.
              </p>
              <p>
                My academic path has given me a solid foundation in structured programming with{' '}
                <span className="text-slate-100">C</span> and <span className="text-slate-100">Python</span>,
                relational database modeling with <span className="text-slate-100">MySQL</span>, and responsive web
                interface engineering using <span className="text-slate-100">HTML, CSS, and JavaScript</span>.
              </p>
              <p>
                As a fresher software developer graduating in{' '}
                <span className="tabular-nums text-slate-100">{PROFILE.graduationYear}</span>, I enjoy taking practical
                ideas—from daily expense tracking to classroom attendance and food ordering—and turning them into clean,
                maintainable codebases.
              </p>
            </div>
          </div>

          {/* Right Profile Specification List */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/80 bg-[#0E1525] p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-white">Developer Profile</h3>
              <p className="mt-1 text-sm text-slate-400">Academic &amp; location summary</p>

              <dl className="mt-6 divide-y divide-slate-800/80">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                    <dt className="shrink-0 text-sm text-slate-400">{fact.label}</dt>
                    <dd className="text-right text-sm font-medium text-slate-100 tabular-nums">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
