import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS, type SkillItem } from '../data/portfolioData';

type SkillFilter = 'All' | SkillItem['category'];

const FILTERS: SkillFilter[] = ['All', 'Programming', 'Web Frontend', 'Database'];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const filteredSkills =
    activeFilter === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="border-b border-slate-800/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header & Interactive Filter Controls */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-blue-400">Technical Skills</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Languages, Web Stack &amp; Database
              </h2>
            </div>

            {/* Interactive Segmented Filter */}
            <div
              role="group"
              aria-label="Filter technical skills by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0E1525] p-1 self-start sm:self-auto"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => (
              <article
                key={skill.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0E1525] p-6 transition-colors duration-150 hover:border-blue-500/40"
              >
                <div>
                  <p className="text-xs font-medium text-blue-400">{skill.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{skill.summary}</p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <p className="text-xs text-slate-400">{skill.focusAreas.join(' · ')}</p>
                  <p className="mt-2 text-xs font-medium text-slate-200">
                    Applied in: <span className="text-blue-400">{skill.appliedIn}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
